import { defineConfig } from 'vite';
export default defineConfig({ build: { emptyOutDir: false, lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'browser' }, rolldownOptions: { external: [/^react(?:\/|$)/] } } });
