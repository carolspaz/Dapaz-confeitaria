import { defineConfig } from 'vite';

export default defineConfig({
  root: 'static',
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    port: 3001,
    fs: {
      allow: ['..', '.'],
    },
  },
});
