import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://eftimas.github.io',
  base: '/casino-affiliates',
  vite: {
    plugins: [tailwindcss()],
  },
});
