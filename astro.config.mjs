import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pedrolib.dev',
  output: 'static',
  // /talk is the SURAIERA interview deck: unlisted, so it stays out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/talk') })],
  // Serve original image files at full quality, no resizing or recompression.
  image: { service: passthroughImageService() },
});
