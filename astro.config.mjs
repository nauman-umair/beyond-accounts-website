// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { redirects } from './src/data/redirects.ts';

// Old-site URLs exist only as redirect stubs (meta refresh + canonical +
// noindex); keep them out of the sitemap so crawlers only index real pages.
const stubPaths = new Set(Object.keys(redirects).map((p) => `/${p}`));
const isRedirectStub = (page) => {
  const path = new URL(page).pathname.replace(/\/$/, '');
  return stubPaths.has(path);
};

// https://astro.build/config
export default defineConfig({
  site: 'https://beyondaccounts.co.uk',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap({ filter: (page) => !isRedirectStub(page) })]
});
