import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { contentSecurityPolicy } from './vite.csp.mjs';

/** The web demo: the same interface, with the fake provider. */
export default defineConfig({
  root: 'src/renderer',
  // Relative paths, so it works under a project path on GitHub Pages.
  base: './',
  plugins: [react(), contentSecurityPolicy()],
  build: { outDir: '../../dist-web', emptyOutDir: true, modulePreload: { polyfill: false } },
});
