import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const aliases = {
  '@': '/src',
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: aliases,
  },
});
