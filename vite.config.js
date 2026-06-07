import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    open: true,
  },
  optimizeDeps: {
    exclude: ['@contentauth/c2pa-web'],
  },
});
