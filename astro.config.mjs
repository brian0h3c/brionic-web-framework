// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Update this to the production URL of the site that consumes the framework.
  site: 'https://brionicsecurity.com',
  // Fully static output — no server, no database, minimal attack surface.
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
