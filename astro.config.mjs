import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yusiscoringstudio.com',
  // Build about.astro as about.html (not about/index.html) so the existing
  // page addresses keep working.
  build: { format: 'file' },
});
