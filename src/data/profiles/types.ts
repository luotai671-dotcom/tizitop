import type { FaqItem } from '../../components/FAQ.astro';

export interface BrandScenarioItem {
  title: string;
  icon: string;
  desc: string;
}

export interface BrandProfileExtra {
  companionArticleHref: string;
  companionArticleTitle: string;
  budgetRange: string;
  positioning: string;
  completenessLabel: string;
  // 4-state verification items
  providedItems: string[];
  verifiedItems: string[];
  pendingItems: string[];
  testRecordNote: string;
  // Brand-unique narrative sections
  introParagraphs: string[];
  priceAnalysisParagraphs: string[];
  billingMathExample: string;
  trafficMultiplierNote: string;
  lineAnalysisParagraphs: string[];
  lineVerifyPoints: string[];
  protocolAnalysisParagraphs: string[];
  compatibilityNote: string;
  usageScenarios: BrandScenarioItem[];
  verificationMethods: Array<{ title: string; detail: string }>;
  strengths: string[];
  cautions: string[];
  summaryParagraphs: string[];
  faqs: FaqItem[];
}
