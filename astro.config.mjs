import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lunaric.dev',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
