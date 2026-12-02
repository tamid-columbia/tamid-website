import { defineConfig } from 'astro/config';

// Static site. Deploys as plain HTML to Vercel or Netlify.
export default defineConfig({
  site: 'https://tamidcolumbia.org', // TODO: replace with the real domain once bought
  build: {
    inlineStylesheets: 'always',
  },
});
