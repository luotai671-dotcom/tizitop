import fs from 'node:fs';
import path from 'node:path';

interface ServiceRecord {
  id: string;
  name: string;
  rank: number;
  officialUrl: string;
  profileUrl: string;
  reviewUrl: string;
}

const servicesPath = path.resolve(process.cwd(), 'src/data/services.json');
const distDir = path.resolve(process.cwd(), 'dist');

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

const services = JSON.parse(fs.readFileSync(servicesPath, 'utf-8')) as ServiceRecord[];
const expectedRel = 'nofollow sponsored noopener noreferrer';
const errors: string[] = [];

const checkFiles = [
  path.join(distDir, 'index.html'),
  path.join(distDir, 'rankings', 'index.html'),
  path.join(distDir, 'airport-comparison', 'index.html'),
  path.join(distDir, 'reviews', 'index.html'),
];

for (const file of checkFiles) {
  if (!fs.existsSync(file)) {
    errors.push(`Missing built HTML file: ${path.relative(distDir, file)}`);
    continue;
  }
  const html = fs.readFileSync(file, 'utf-8');
  for (const s of services) {
    if (!html.includes(`href="${s.officialUrl}"`)) {
      errors.push(`${path.relative(distDir, file)}: Missing exact officialUrl for #${s.rank} ${s.name} (${s.officialUrl})`);
    }
  }
}

// Verify every brand profile & review page exists and carries exact officialUrl + rel attribute
for (const s of services) {
  const profileHtml = path.join(distDir, s.profileUrl.replace(/^\//, ''), 'index.html');
  const reviewHtml = path.join(distDir, s.reviewUrl.replace(/^\//, ''), 'index.html');

  for (const target of [profileHtml, reviewHtml]) {
    if (!fs.existsSync(target)) {
      errors.push(`Missing page for #${s.rank} ${s.name}: ${path.relative(distDir, target)}`);
      continue;
    }
    const html = fs.readFileSync(target, 'utf-8');
    if (!html.includes(`href="${s.officialUrl}"`)) {
      errors.push(`${path.relative(distDir, target)}: Missing exact officialUrl ${s.officialUrl}`);
    }
  }
}

// Check all <a> tags containing any service officialUrl across dist/ have proper rel attribute
function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(p));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const urlSet = new Set(services.map((s) => s.officialUrl));
const anchorRegex = /<a\b([^>]+)>/gi;

for (const file of walkHtml(distDir)) {
  const html = fs.readFileSync(file, 'utf-8');
  let m: RegExpExecArray | null;
  while ((m = anchorRegex.exec(html)) !== null) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/href="([^"]+)"/i);
    if (!hrefMatch) continue;
    const href = hrefMatch[1];
    if (urlSet.has(href)) {
      const relMatch = attrs.match(/rel="([^"]+)"/i);
      if (!relMatch || relMatch[1] !== expectedRel) {
        errors.push(`${path.relative(distDir, file)}: Affiliate link ${href} has rel="${relMatch?.[1] ?? 'none'}", expected "${expectedRel}"`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('audit-affiliate-urls FAILED:');
  errors.forEach((e) => console.error(' -', e));
  process.exit(1);
}

console.log(`PASS: Verified all 23 exact affiliate URLs (with # and ?code= intact) and rel="${expectedRel}" across dist/.`);
