import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  security: {
    csp: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
