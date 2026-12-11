import fs from 'node:fs';
import path from 'node:path';

interface ServiceRecord {
  id: string;
  name: string;
  rank: number;
  officialUrl: string;
  reviewUrl: string;
  profileUrl: string;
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

const services = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'src/data/services.json'), 'utf-8')
) as ServiceRecord[];

const distDir = path.resolve(process.cwd(), 'dist');
const errors: string[] = [];
const summary: Array<{
  rank: number;
  name: string;
  id: string;
  sectionsPresent: number;
  faqCount: number;
  zhChars: number;
  ngrams: Set<string>;
}> = [];

for (const s of services) {
  const htmlPath = path.join(distDir, 'brands', s.id, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing brand profile HTML: ${htmlPath}`);
    continue;
  }

  const html = fs.readFileSync(htmlPath, 'utf-8');
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || ['', html])[1];

  let sectionsPresent = 0;
  for (let i = 1; i <= 12; i++) {
    const secId = `sec-${String(i).padStart(2, '0')}`;
    if (main.includes(`id="${secId}"`)) {
      sectionsPresent++;
    } else {
      errors.push(`${s.id}: Missing section #${secId}`);
    }
  }

  if (!main.includes('id="sec-compare"')) {
    errors.push(`${s.id}: Missing interactive compare #sec-compare`);
  }
  const diagrams = [
    '/images/diagrams/iepl-iplc-architecture.svg',
    '/images/diagrams/vless-protocol-flow.svg',
    '/images/diagrams/package-cost-formula.svg',
    '/images/diagrams/latency-packetloss-test.svg',
    '/images/diagrams/client-subscription-setup.svg',
  ];
  for (const d of diagrams) {
    if (!main.includes(`src="${d}"`)) {
      errors.push(`${s.id}: Missing diagram ${d}`);
    }
  }
  const requiredLinks = ['/rankings/', '/airport-pricing/', '/client-tutorials/', '/buying-guide/', '#sec-11'];
  for (const rl of requiredLinks) {
    if (!main.includes(`href="${rl}"`)) {
      errors.push(`${s.id}: Missing contextual link ${rl}`);
    }
  }
  if (!main.includes('id="brand-switcher"')) {
    errors.push(`${s.id}: Missing brand switcher`);
  }
  if (!main.includes('id="checklist-progress"')) {
    errors.push(`${s.id}: Missing interactive checklist`);
  }
  if (!main.includes(`href="${s.officialUrl}"`)) {
    errors.push(`${s.id}: Missing exact officialUrl ${s.officialUrl}`);
  }
  if (!main.includes(`href="${s.reviewUrl}"`)) {
    errors.push(`${s.id}: Missing reviewUrl ${s.reviewUrl}`);
  }

  const faqSecMatch = main.match(/id="sec-11"[\s\S]*?<section[\s\S]*?<\/section>/i);
  const faqCount = faqSecMatch ? (faqSecMatch[0].match(/<details\b/g) || []).length : 0;
  if (faqCount < 8) {
    errors.push(`${s.id}: Expected >=8 FAQs, found ${faqCount}`);
  }

  const text = main.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
  const zhChars = (text.match(/[\u4e00-\u9fff]/g) || []).length;

  summary.push({
    rank: s.rank,
    name: s.name,
    id: s.id,
    sectionsPresent,
    faqCount,
    zhChars,
    ngrams: getZhNgrams(text, 6),
  });
}

let maxPairSim = 0;
let minPairSim = 1;
for (let i = 0; i < summary.length; i++) {
  for (let j = i + 1; j < summary.length; j++) {
    const sim = jaccard(summary[i].ngrams, summary[j].ngrams);
    if (sim > maxPairSim) maxPairSim = sim;
    if (sim < minPairSim) minPairSim = sim;
  }
}

if (errors.length > 0) {
  console.error('audit-brand-profiles FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      profileCount: summary.length,
      minSections: Math.min(...summary.map((x) => x.sectionsPresent)),
      minFaqs: Math.min(...summary.map((x) => x.faqCount)),
      minZhChars: Math.min(...summary.map((x) => x.zhChars)),
      maxZhChars: Math.max(...summary.map((x) => x.zhChars)),
      minPairSimilarityPct: Number((minPairSim * 100).toFixed(2)),
      maxPairSimilarityPct: Number((maxPairSim * 100).toFixed(2)),
      summary: summary.map(({ rank, name, id, sectionsPresent, faqCount, zhChars }) => ({
        rank,
        name,
        id,
        sectionsPresent,
        faqCount,
        zhChars,
      })),
    },
    null,
    2
  )
);
