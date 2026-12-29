import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Se um dia o site tiver domínio próprio, troque o endereço aqui.
export default defineConfig({
  site: 'https://ypgyan.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: 'vitesse-dark' } },
});
