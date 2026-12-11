import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_CONFIG } from '../lib/site';

export async function GET(context: APIContext) {
  const [articles, reviews, guides] = await Promise.all([
    getCollection('articles', ({ data }) => !data.draft),
    getCollection('reviews', ({ data }) => !data.draft),
    getCollection('guides', ({ data }) => !data.draft),
  ]);

  const items = [
    ...articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/articles/${post.id}/`,
    })),
    ...reviews.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/reviews/${post.id}/`,
    })),
    ...guides.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/guides/${post.id}/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE_CONFIG.brandName} (${SITE_CONFIG.englishName})`,
    description: SITE_CONFIG.defaultDescription,
    site: context.site ?? SITE_CONFIG.siteUrl,
    items,
    customData: '<language>zh-cn</language>',
  });
}
