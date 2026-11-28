// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://elogis.cl',
  integrations: [sitemap({ filter: (page) => !page.includes('/gracias') })],
});
