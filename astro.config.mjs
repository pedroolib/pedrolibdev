import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://pedrolib.dev',
  output: 'static',
  // /talk and /talk/jrl are the Tec–Japan interview decks: unlisted, so they stay out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/talk') })],
  // Serve original image files at full quality, no resizing or recompression.
  image: { service: passthroughImageService() },
});
