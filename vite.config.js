/*jslint indent2, single, unordered*/
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const config = defineConfig({
  base: './',
  esbuild: {jsxDev: false},
  plugins: [react()],
  build: {
    sourcemap: true,
    minify: false
  }
});

export default Object.freeze(config);
