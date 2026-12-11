import { getCollection } from 'astro:content';
import { estimateReadingMinutes } from './site';
import type { ArticleLinkItem } from '../layouts/ArticleLayout.astro';

export interface UnifiedPost {
  collection: 'articles' | 'reviews' | 'guides';
  id: string;
  href: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  pubDate: Date;
  updatedDate?: Date;
  readingMinutes: number;
}

export async function getAllUnifiedPosts(): Promise<UnifiedPost[]> {
  const [articles, reviews, guides] = await Promise.all([
    getCollection('articles', ({ data }) => !data.draft),
    getCollection('reviews', ({ data }) => !data.draft),
    getCollection('guides', ({ data }) => !data.draft),
  ]);

  const combined: UnifiedPost[] = [
    ...articles.map((p) => ({
      collection: 'articles' as const,
      id: p.id,
      href: `/articles/${p.id}/`,
      title: p.data.title,
      description: p.data.description,
      category: p.data.category,
      tags: p.data.tags,
      pubDate: p.data.pubDate,
      updatedDate: p.data.updatedDate,
      readingMinutes: estimateReadingMinutes(p.body ?? p.data.description),
    })),
    ...reviews.map((p) => ({
      collection: 'reviews' as const,
      id: p.id,
      href: `/reviews/${p.id}/`,
      title: p.data.title,
      description: p.data.description,
      category: p.data.category,
      tags: p.data.tags,
      pubDate: p.data.pubDate,
      updatedDate: p.data.updatedDate,
      readingMinutes: estimateReadingMinutes(p.body ?? p.data.description),
    })),
    ...guides.map((p) => ({
      collection: 'guides' as const,
      id: p.id,
      href: `/guides/${p.id}/`,
      title: p.data.title,
      description: p.data.description,
      category: p.data.category,
      tags: p.data.tags,
      pubDate: p.data.pubDate,
      updatedDate: p.data.updatedDate,
      readingMinutes: estimateReadingMinutes(p.body ?? p.data.description),
    })),
  ];

  return combined.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
}

export function getAdjacentAndRelated(
  allPosts: UnifiedPost[],
  currentHref: string,
  category: string,
  tags: string[]
): {
  prevPost: ArticleLinkItem | null;
  nextPost: ArticleLinkItem | null;
  relatedPosts: ArticleLinkItem[];
} {
  const idx = allPosts.findIndex((p) => p.href === currentHref);
  const prev = idx > 0 ? allPosts[idx - 1] : null;
  const next = idx >= 0 && idx < allPosts.length - 1 ? allPosts[idx + 1] : null;

  const related = allPosts
    .filter((p) => p.href !== currentHref)
    .map((p) => {
      let score = p.category === category ? 2 : 0;
      for (const t of p.tags) {
        if (tags.includes(t)) score += 1;
      }
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ post }) => ({
      title: post.title,
      description: post.description,
      href: post.href,
      category: post.category,
    }));

  return {
    prevPost: prev
      ? { title: prev.title, description: prev.description, href: prev.href, category: prev.category }
      : null,
    nextPost: next
      ? { title: next.title, description: next.description, href: next.href, category: next.category }
      : null,
    relatedPosts: related,
  };
}
