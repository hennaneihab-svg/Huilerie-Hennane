import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  base: '/Huilerie-Hennane/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: isSsrBuild
    ? undefined
    : {
        modulePreload: {
          resolveDependencies(_filename, deps) {
            return deps.filter((dep) => !dep.includes('liquid-glass'));
          },
        },
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
                return 'react-vendor';
              }
              if (id.includes('node_modules/@ui-sdk') || id.includes('src/components/liquid-glass')) {
                return 'liquid-glass';
              }
              if (id.includes('node_modules/lucide-react')) {
                return 'icons';
              }
            },
          },
        },
      },
}));
