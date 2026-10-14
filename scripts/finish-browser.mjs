import { readFile, writeFile } from 'node:fs/promises';
const path = new URL('../packages/host-browser/dist/index.js', import.meta.url);
const source = await readFile(path, 'utf8');
await writeFile(path, `'use client';\nimport './browser.css';\n${source}`);
