import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { emptyOutDir: false, lib: { entry: { index: 'src/index.ts', manifest: 'src/host/manifest.ts', engine: 'src/engine.ts', frame: 'src/frame.ts', package: 'src/package.ts' }, formats: ['es'], fileName: (_format, name) => `${name}.js`, cssFileName: 'oscar' },
    rolldownOptions: { external: [/^react(?:\/|$)/, /^react-dom(?:\/|$)/] } },
});
