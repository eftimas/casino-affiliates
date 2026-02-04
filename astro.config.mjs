import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// PLACEHOLDER: Replace 'github-username' with your actual GitHub username before first deploy.
// Also update 'base' if your repository name differs from 'casino-affiliates'.
export default defineConfig({
  site: 'https://github-username.github.io',
  base: '/casino-affiliates',
  vite: {
    plugins: [tailwindcss()],
  },
});
