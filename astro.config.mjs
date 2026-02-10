// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// GitHub Pages:
// - site must match https://<user>.github.io
// - base must match /<repo>/
// Update these if you rename the repo.
export default defineConfig({
  site: 'https://mrconfucious.github.io',
  base: '/plumex_test/',
  vite: {
    plugins: [tailwindcss()]
  }
});