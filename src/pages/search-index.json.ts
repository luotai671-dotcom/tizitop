import { getCollection } from 'astro:content';
import navigation from '../data/navigation.json';
import { ALL_TOPICS } from '../data/topics';
import { getAllServices } from '../lib/services';
import { PLATFORM_CHANNELS, CLIENTS, AI_TOOLS } from '../data/tutorialsCenter';

export async function GET() {
  const [articles, reviews, guides] = await Promise.all([
    getCollection('articles', ({ data }) => !data.draft),
    getCollection('reviews', ({ data }) => !data.draft),
    getCollection('guides', ({ data }) => !data.draft),
  ]);

  const services = getAllServices();

  const index = [
    ...services.map((s) => ({
      title: `#${s.rank} ${s.name}（${s.startingPrice} · ${s.lineType}）`,
      description: s.description,
      href: s.profileUrl,
      type: s.isFeatured ? '主推品牌档案' : '品牌档案',
    })),
    ...ALL_TOPICS.map((topic) => ({
      title: topic.title,
      description: topic.metaDescription,
      href: `/${topic.slug}/`,
      type: `专题 · ${topic.categoryLabel}`,
    })),
    ...reviews.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      href: `/reviews/${item.id}/`,
      type: '品牌评测',
    })),
    ...articles.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      href: `/articles/${item.id}/`,
      type: item.data.category,
    })),
    ...guides.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      href: `/guides/${item.id}/`,
      type: '选购指南',
    })),
    ...PLATFORM_CHANNELS.map((ch) => ({
      title: ch.title,
      description: ch.seoDescription,
      href: `/tutorials/${ch.slug}/`,
      type: '教程频道',
    })),
    ...CLIENTS.map((c) => ({
      title: `${c.name}（${c.platformLabel} 客户端）`,
      description: c.summary,
      href: `/tutorials/clients/${c.slug}/`,
      type: '客户端教程',
    })),
    {
      title: 'AI 工具网络配置与使用教程专区',
      description: '12 款主流 AI 工具官方入口、多端使用方法与合规网络诊断。',
      href: '/tutorials/ai-tools/',
      type: 'AI 工具专区',
    },
    ...AI_TOOLS.map((t) => ({
      title: `${t.name}（${t.vendor}）使用与网络配置`,
      description: t.summary,
      href: `/tutorials/ai-tools/${t.slug}/`,
      type: 'AI 工具教程',
    })),
    ...navigation.primaryNav
      .filter((nav) => nav.href !== '/' && nav.href !== '/airport-recommendation/' && nav.href !== '/rankings/')
      .map((nav) => ({
        title: nav.label,
        description: `访问梯子TOP ${nav.label}频道`,
        href: nav.href,
        type: '频道',
      })),
  ];

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
