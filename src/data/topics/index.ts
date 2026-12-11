import { TOPICS_PART_1 } from './part1';
import { TOPICS_PART_2 } from './part2';
import { TOPICS_PART_3 } from './part3';
import { TOPICS_PART_4 } from './part4';
import { TOPICS_PART_5 } from './part5';
import type { TopicPageData } from '../../layouts/TopicLayout.astro';

export const ALL_TOPICS: TopicPageData[] = [
  ...TOPICS_PART_1,
  ...TOPICS_PART_2,
  ...TOPICS_PART_3,
  ...TOPICS_PART_4,
  ...TOPICS_PART_5,
];

export function getTopicBySlug(slug: string): TopicPageData {
  const found = ALL_TOPICS.find((t) => t.slug === slug);
  if (!found) {
    throw new Error(`Topic "${slug}" not found`);
  }
  return found;
}

export function getRelatedTopics(slugs: string[]) {
  return slugs
    .map((s) => ALL_TOPICS.find((t) => t.slug === s))
    .filter((t): t is TopicPageData => Boolean(t))
    .map((t) => ({
      slug: t.slug,
      title: t.title,
      metaDescription: t.metaDescription,
    }));
}
