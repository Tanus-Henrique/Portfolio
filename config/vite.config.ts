import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// O __dirname aponta para config/, por isso usamos '..' para chegar à raiz.
const raizProjeto = path.resolve(__dirname, '..');

export default defineConfig({
  root: raizProjeto,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(raizProjeto, 'app')
    }
  },
  css: {
    postcss: path.resolve(__dirname, 'postcss.config.js')
  }
});