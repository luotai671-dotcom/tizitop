import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const baseArticleSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(10).max(200),
  primaryKeyword: z.string().optional(),
  secondaryKeywords: z.array(z.string()).default([]),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  author: z.string().default('梯子TOP编辑部'),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  coverImage: z.string().optional(),
  coverAlt: z.string().optional(),
  canonicalPath: z.string().optional(),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .optional(),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: baseArticleSchema,
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
  schema: baseArticleSchema.extend({
    brandName: z.string(),
    rating: z.number().min(1).max(5).optional(),
    priceRange: z.string(),
    protocols: z.array(z.string()).default([]),
    lineTypes: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    officialStatus: z.enum(['active', 'observing', 'archived']).default('active'),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: baseArticleSchema.extend({
    difficulty: z.enum(['入门', '进阶', '专业']).default('入门'),
    estimatedMinutes: z.number().int().positive().default(5),
  }),
});

export const collections = {
  articles,
  reviews,
  guides,
};
