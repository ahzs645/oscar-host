#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import { compareInterfaces, extractInterface, renderChangeReport, renderThemeCss, SOURCE_FILES } from './upstream/extract-interface.mjs';

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const options = { mode: 'check', ref: 'main', source: null, output: path.join(root, 'src/host') };
const args = process.argv.slice(2).filter(value => value !== '--');
for (let index = 0; index < args.length; index++) {
  if (args[index] === '--write' || args[index] === '--check') options.mode = args[index].slice(2);
  else if (['--ref', '--source', '--output'].includes(args[index])) {
    const key = args[index].slice(2), value = args[++index];
    if (!value || value.startsWith('--')) throw new Error(`Missing value for --${key}`);
    options[key] = key === 'ref' ? value : path.resolve(value);
  } else if (args[index] === '--help') {
    console.log('sync-oscar-host.mjs [--check|--write] [--ref branch/tag/SHA] [--source local-git-checkout] [--output directory]');
    process.exit(0);
  } else throw new Error(`Unknown option: ${args[index]}`);
}
const snapshotFile = path.join(options.output, 'upstream.generated.json');
const cssFile = path.join(options.output, 'upstream.generated.css');
const reportFile = path.join(options.output, 'upstream-refresh.md');
const readOptional = async file => { try { return await fs.readFile(file, 'utf8'); } catch (error) { if (error.code === 'ENOENT') return null; throw error; } };
const atomicWrite = async (file, value) => { await fs.mkdir(path.dirname(file), { recursive: true }); const temporary = `${file}.tmp`; await fs.writeFile(temporary, value); await fs.rename(temporary, file); };
const curl = async url => (await run('curl', ['--fail', '--silent', '--show-error', '--location', '--retry', '2', '--max-time', '45', url], { maxBuffer: 8 * 1024 * 1024 })).stdout;

try {
  const existing = await readOptional(snapshotFile);
  const previous = existing ? JSON.parse(existing) : null;
  // Resolve once; every downloaded file uses the immutable commit, even when main moves.
  const revision = options.source
    ? (await run('git', ['-C', options.source, 'rev-parse', '--verify', `${options.ref}^{commit}`])).stdout.trim()
    : JSON.parse(await curl(`https://api.github.com/repos/carlos-emr/carlos/commits/${encodeURIComponent(options.ref)}`)).sha;
  if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('Upstream did not resolve to an immutable commit.');
  const files = {};
  for (const [key, file] of Object.entries(SOURCE_FILES)) {
    files[key] = options.source
      ? (await run('git', ['-C', options.source, 'show', `${revision}:${file}`], { maxBuffer: 8 * 1024 * 1024 })).stdout
      : await curl(`https://raw.githubusercontent.com/carlos-emr/carlos/${revision}/${file}`);
  }
  const snapshot = extractInterface(files, revision);
  const json = JSON.stringify(snapshot, null, 2) + '\n';
  const css = renderThemeCss(snapshot);
  const diff = compareInterfaces(previous, snapshot);
  const changed = existing !== json || await readOptional(cssFile) !== css;
  console.log(`CARLOS ${revision}: ${diff.changes.join(', ') || 'interface facts unchanged'}; ${diff.changedFiles.length} changed source files.`);
  if (diff.reviewRequired) console.log('Layout or workflow changes need review; see upstream-refresh.md after regeneration.');
  if (options.mode === 'check') {
    if (changed) { console.error('Source drift detected. Run sync:oscar-host to regenerate.'); process.exitCode = 1; }
    else console.log('Generated interface snapshot and theme are current.');
  } else if (changed) {
    await atomicWrite(snapshotFile, json);
    await atomicWrite(cssFile, css);
    await atomicWrite(reportFile, renderChangeReport(previous, snapshot, diff));
    console.log(`Regenerated interface data, theme and source change report in ${options.output}.`);
  } else console.log('No changes; generated files and report left untouched.');
} catch (error) {
  // Parsing/download failures leave the existing interface intact and explain the missing contract.
  console.error(`OSCAR source refresh failed: ${error.message}`);
  process.exitCode = 1;
}
