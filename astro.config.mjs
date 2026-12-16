// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // TODO: replace with the production domain once hosting is set up
  site: 'https://bmes-industry-night.example.org',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
