import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The GitHub repository for this project should be named `love-melika`.
  base: '/love-melika/',
});
