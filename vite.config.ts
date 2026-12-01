import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react()],
  server: { allowedHosts: ['terminal.local'] },
  resolve:
    process.env.TECHSAVY_LOCAL_PREVIEW === '1'
      ? {
          alias: {
            '@appdeploy/client': fileURLToPath(new URL('./scripts/local-client.ts', import.meta.url)),
          },
        }
      : undefined,
  base: './',
  build: {
    outDir: process.env.APPDEPLOY_VITE_OUT_DIR || 'dist',
    sourcemap:
      process.env.APPDEPLOY_VITE_SOURCEMAP === 'hidden' ? 'hidden' : false,
    rollupOptions: {
      maxParallelFileOps: 128,
    },
  },
});
