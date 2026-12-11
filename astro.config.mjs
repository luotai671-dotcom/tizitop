// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { generateSingleSitemap } from './scripts/build-sitemap';

/** @returns {import('astro').AstroIntegration} */
function singleSitemapIntegration() {
  return {
    name: 'single-sitemap',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const result = generateSingleSitemap(distDir);
        console.log(`[single-sitemap] Generated ${result.outputPath} (${result.urlCount} URLs, ${result.byteSize} bytes)`);
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://2027tizitop.blog',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    mdx(),
    singleSitemapIntegration(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
