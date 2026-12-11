import fs from 'node:fs';
import path from 'node:path';

const REVIEW_SLUGS = [
  'shandianshu', 'dalaoyun', 'huanqiuti', 'liulianyun', 'shenxing', 'yunjiexian',
  'jilianyun', 'guangnianti', 'ermaoyun', 'muguang', 'sujie', 'guangsuyun',
  'shanyue', 'yinxingren', 'kunpeng', 'feiv', 'shunyun', 'langwang',
  'tiziyun', 'lingdongyun', 'bianyuanjiedian', 'xingdaomeng', 'yuntu',
];

const ARTICLE_SLUGS = [
  'shandianshu-cost-analysis', 'dalaoyun-low-price-iepl-check', 'huanqiuti-intranet-iepl-verify',
  'liulianyun-entry-longterm-cost', 'shenxing-15rmb-iepl-eval', 'yunjiexian-iepl-pricing-multiplier',
  'jilianyun-mid-budget-selection', 'guangnianti-10rmb-value-eval', 'ermaoyun-25rmb-longterm-budget',
  'muguang-iplc-guide', 'sujie-15rmb-traffic-budget', 'guangsuyun-iplc-vless-knowledge',
  'shanyue-multi-device-check', 'yinxingren-coupon-renewal-guide', 'kunpeng-iplc-param-verify',
  'feiv-25rmb-suitability', 'shunyun-register-client-guide', 'langwang-high-budget-fit',
  'tiziyun-iplc-longterm-notes', 'lingdongyun-20rmb-budget-ideas', 'bianyuanjiedian-vless-line-verify',
  'xingdaomeng-prebuy-brand-verify', 'yuntu-20rmb-iplc-cost',
];

function extractZhChars(text: string): number {
  return (text.match(/[\u4e00-\u9fff]/g) || []).length;
}

function stripFrontmatterAndMd(raw: string): string {
  return raw
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*|`>\-]/g, ' ');
}

function getZhNgrams(text: string, n = 6): Set<string> {
  const clean = (text.match(/[\u4e00-\u9fff]/g) || []).join('');
  const set = new Set<string>();
  for (let i = 0; i <= clean.length - n; i++) {
    set.add(clean.slice(i, i + n));
  }
  return set;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const item of a) {
    if (b.has(item)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

const distDir = path.resolve(process.cwd(), 'dist');

const reviewStats = REVIEW_SLUGS.map((slug) => {
  const mdxPath = path.resolve(process.cwd(), 'src/content/reviews', `${slug}.mdx`);
  const htmlPath = path.join(distDir, 'reviews', slug, 'index.html');
  const mdxRaw = fs.readFileSync(mdxPath, 'utf-8');
  const htmlRaw = fs.readFileSync(htmlPath, 'utf-8');
  const mainHtml = (htmlRaw.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || ['', htmlRaw])[1];
  const mainText = mainHtml.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
  return {
    slug,
    mdxZh: extractZhChars(stripFrontmatterAndMd(mdxRaw)),
    htmlZh: extractZhChars(mainText),
    ngrams: getZhNgrams(stripFrontmatterAndMd(mdxRaw), 6),
  };
});

const articleStats = ARTICLE_SLUGS.map((slug) => {
  const mdxPath = path.resolve(process.cwd(), 'src/content/articles', `${slug}.mdx`);
  const htmlPath = path.join(distDir, 'articles', slug, 'index.html');
  const mdxRaw = fs.readFileSync(mdxPath, 'utf-8');
  const htmlRaw = fs.readFileSync(htmlPath, 'utf-8');
  const mainHtml = (htmlRaw.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || ['', htmlRaw])[1];
  const mainText = mainHtml.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
  return {
    slug,
    mdxZh: extractZhChars(stripFrontmatterAndMd(mdxRaw)),
    htmlZh: extractZhChars(mainText),
    ngrams: getZhNgrams(stripFrontmatterAndMd(mdxRaw), 6),
  };
});

let maxReviewSim = 0;
let maxArticleSim = 0;
let maxCrossSim = 0;

for (let i = 0; i < reviewStats.length; i++) {
  for (let j = i + 1; j < reviewStats.length; j++) {
    maxReviewSim = Math.max(maxReviewSim, jaccard(reviewStats[i].ngrams, reviewStats[j].ngrams));
  }
}

for (let i = 0; i < articleStats.length; i++) {
  for (let j = i + 1; j < articleStats.length; j++) {
    maxArticleSim = Math.max(maxArticleSim, jaccard(articleStats[i].ngrams, articleStats[j].ngrams));
  }
}

for (let i = 0; i < reviewStats.length; i++) {
  maxCrossSim = Math.max(maxCrossSim, jaccard(reviewStats[i].ngrams, articleStats[i].ngrams));
}

console.log(
  JSON.stringify(
    {
      reviewCount: reviewStats.length,
      reviewMinHtmlZh: Math.min(...reviewStats.map((r) => r.htmlZh)),
      reviewMaxHtmlZh: Math.max(...reviewStats.map((r) => r.htmlZh)),
      reviewMinMdxZh: Math.min(...reviewStats.map((r) => r.mdxZh)),
      articleCount: articleStats.length,
      articleMinHtmlZh: Math.min(...articleStats.map((a) => a.htmlZh)),
      articleMaxHtmlZh: Math.max(...articleStats.map((a) => a.htmlZh)),
      articleMinMdxZh: Math.min(...articleStats.map((a) => a.mdxZh)),
      maxReviewPairSimilarityPct: Number((maxReviewSim * 100).toFixed(2)),
      maxArticlePairSimilarityPct: Number((maxArticleSim * 100).toFixed(2)),
      maxBrandReviewVsArticleSimilarityPct: Number((maxCrossSim * 100).toFixed(2)),
      reviews: reviewStats.map(({ slug, mdxZh, htmlZh }) => ({ slug, mdxZh, htmlZh })),
      articles: articleStats.map(({ slug, mdxZh, htmlZh }) => ({ slug, mdxZh, htmlZh })),
    },
    null,
    2
  )
);
