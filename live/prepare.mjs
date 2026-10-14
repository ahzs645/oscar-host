import { readFile, writeFile, mkdir, cp, chmod, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';

export const SOURCE_REVISION = '381a938e0aa04fc71b7bbecb1669d8736b8c63dc';
export const RELEASE = '2026.08.0-alpha19';
export const WAR_SHA256 = '3b0656f9967e8a5eef0902fb3fffdeec7336b814913c5eec8f98ea86220026b0';
const source = resolve(process.argv[2] ?? '/workspace/scratch/carlos-source');
const runtime = resolve(process.argv[3] ?? '/workspace/scratch/carlos-live');
if (execFileSync('git', ['-C', source, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim() !== SOURCE_REVISION) {
  throw new Error(`Use the pinned CARLOS source ${SOURCE_REVISION}; runtime and schema must match.`);
}
await mkdir(runtime, { recursive: true });
let databasePassword;
try { databasePassword = /^OSCAR_DB_PASSWORD=(.+)$/m.exec(await readFile(resolve(runtime, '.env'), 'utf8'))?.[1]; } catch { /* First setup. */ }
databasePassword ??= randomBytes(24).toString('hex');
let properties;
try { properties = await readFile(resolve(runtime, 'carlos.properties'), 'utf8'); }
catch { properties = await readFile(resolve(source, '.devcontainer/development/config/shared/volumes/carlos.properties'), 'utf8'); }
await writeFile(resolve(runtime, 'carlos.properties'), properties.replace(/^db_password=.*$/gm, `db_password=${databasePassword}`), { mode: 0o600 });
await writeFile(resolve(runtime, '.env'), `OSCAR_SOURCE_DIR=${source}\nOSCAR_LIVE_DIR=${runtime}\nOSCAR_DB_PASSWORD=${databasePassword}\nOSCAR_HTTP_PORT=8080\n`, { mode: 0o600 });
await writeFile(resolve(runtime, 'release.json'), JSON.stringify({ release: RELEASE, sourceRevision: SOURCE_REVISION, warSha256: WAR_SHA256 }, null, 2) + '\n');


// The MariaDB entrypoint runs as mysql, so public SQL fixtures must be readable
// even when the checkout was created with a private workspace umask.
async function makeReadable(path) {
  await chmod(path, 0o755);
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const child = resolve(path, entry.name);
    if (entry.isDirectory()) await makeReadable(child);
    else await chmod(child, 0o644);
  }
}
for (const [from, to] of [['database', 'database'], ['.devcontainer/db/scripts', 'db-scripts']]) {
  const destination = resolve(runtime, to);
  await cp(resolve(source, from), destination, { recursive: true });
  await makeReadable(destination);
}
await cp(resolve(source, '.devcontainer/development/config/shared/my.cnf'), resolve(runtime, 'my.cnf'));
await chmod(resolve(runtime, 'my.cnf'), 0o644);

const drugrefProperties = await readFile(resolve(source, '.devcontainer/development/config/shared/volumes/drugref2.properties'), 'utf8');
await writeFile(resolve(runtime, 'drugref2.properties'), drugrefProperties.replace(/^db_password=.*$/gm, `db_password=${databasePassword}`), { mode: 0o600 });
console.log(`Prepared CARLOS ${RELEASE}; private runtime configuration is in ${runtime}.`);
