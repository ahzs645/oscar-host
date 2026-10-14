import { rm } from 'node:fs/promises';
await rm(new URL('../packages/host-browser/dist', import.meta.url), { recursive: true, force: true });
