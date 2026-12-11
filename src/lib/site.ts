export const SITE_CONFIG = {
  brandName: '梯子TOP',
  englishName: 'Ladder TOP',
  siteUrl: 'https://2027tizitop.blog',
  defaultTitle: '梯子TOP（Ladder TOP）- 机场推荐、品牌评测与线路分析门户',
  defaultDescription:
    '梯子TOP（2027tizitop.blog）专注于独立客观的机场推荐、机场排行榜、品牌评测、IEPL/BGP线路分析与客户端使用教程。',
  defaultOgImage: '/images/og-default.svg',
  locale: 'zh_CN',
  twitterCard: 'summary_large_image' as const,
  // 预留搜索引擎站长验证入口：部署时填入对应验证码即可自动输出 meta 标签
  verification: {
    googleSiteVerification: '',
    bingMsValidate: '',
  },
};

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildCanonicalUrl(pathname: string): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withTrailingSlash = cleanPath.endsWith('/') || cleanPath.includes('.') ? cleanPath : `${cleanPath}/`;
  return new URL(withTrailingSlash, SITE_CONFIG.siteUrl).toString();
}

export function formatZhDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function estimateReadingMinutes(rawText: string): number {
  const zhCount = (rawText.match(/[\u4e00-\u9fff]/g) || []).length;
  const enWords = (rawText.replace(/[\u4e00-\u9fff]/g, ' ').match(/\b\w+\b/g) || []).length;
  const totalUnits = zhCount + enWords * 2;
  return Math.max(1, Math.ceil(totalUnits / 400));
}
