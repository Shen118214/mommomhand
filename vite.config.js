import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base './' so assets work identically on:
// - https://<user>.github.io/<repo>/
// - https://<user>.github.io/
// - custom domains & local previews
export default defineConfig({
  base: './',
  plugins: [react()],
});
