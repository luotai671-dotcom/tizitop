import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://2027tizitop.blog';
const FORBIDDEN_DOMAINS = [
  'pages.dev',
  '2027tizibang.click',
  '2027jichangtop.top',
  'localhost',
  '127.0.0.1',
  'www.2027tizitop.blog',
];
const MAX_URLS = 50_000;
const MAX_BYTES = 50 * 1024 * 1024;

const distDir = path.resolve(process.cwd(), 'dist');

function walkFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

function htmlFileToUrlPath(filePath: string): string {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return `/${rel.slice(0, -'index.html'.length)}`;
  }
  return `/${rel}`;
}

function urlToDistHtmlPath(urlStr: string): string | null {
  try {
    const u = new URL(urlStr);
    if (u.origin !== SITE_URL) return null;
    const p = decodeURIComponent(u.pathname);
    if (p === '/') return path.join(distDir, 'index.html');
    const rel = p.replace(/^\//, '');
    const asDir = path.join(distDir, rel, 'index.html');
    const asFile = path.join(distDir, rel);
    if (fs.existsSync(asDir)) return asDir;
    if (rel.endsWith('.html') && fs.existsSync(asFile)) return asFile;
    return null;
  } catch {
    return null;
  }
}

const errors: string[] = [];

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

const allDistFiles = walkFiles(distDir);

// 1 & 2 & 3 & 4: Check sitemap files in dist/
const sitemapFiles = allDistFiles.filter((f) => /sitemap.*\.xml$/i.test(path.basename(f)));
const sitemapPath = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  errors.push('1. dist/sitemap.xml does not exist.');
}
if (sitemapFiles.length !== 1 || path.resolve(sitemapFiles[0]) !== path.resolve(sitemapPath)) {
  errors.push(
    `2/4. Expected exactly 1 sitemap file (dist/sitemap.xml), found ${sitemapFiles.length}: ${sitemapFiles
      .map((f) => path.relative(distDir, f))
      .join(', ')}`,
  );
}

let sitemapUrls: string[] = [];
let sitemapBytes = 0;

if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf-8');
  sitemapBytes = Buffer.byteLength(xml, 'utf-8');

  // 3. No sitemapindex
  if (/<sitemapindex\b/i.test(xml)) {
    errors.push('3. sitemap.xml contains <sitemapindex>; only <urlset> is allowed.');
  }

  // 14. Basic XML structure validation
  if (!xml.startsWith('<?xml') || !/<urlset\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["']/.test(xml) || !/<\/urlset>\s*$/.test(xml)) {
    errors.push('14. sitemap.xml has invalid XML/urlset structure.');
  }
  if (/<changefreq>|<priority>/i.test(xml)) {
    errors.push('14. sitemap.xml must not contain fabricated <changefreq> or <priority> tags.');
  }

  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)];
  const seen = new Set<string>();

  for (const block of urlBlocks) {
    const locMatch = block[1].match(/<loc>([^<]+)<\/loc>/);
    if (!locMatch) {
      errors.push('14. Found <url> block without <loc>.');
      continue;
    }
    const loc = locMatch[1].trim();
    sitemapUrls.push(loc);

    // 5. Duplicate check
    if (seen.has(loc)) {
      errors.push(`5. Duplicate URL in sitemap.xml: ${loc}`);
    }
    seen.add(loc);

    // 6. Official domain check
    if (!loc.startsWith(`${SITE_URL}/`)) {
      errors.push(`6. URL does not start with ${SITE_URL}/: ${loc}`);
    }

    // 10 & 11. Forbidden domains check
    for (const forbidden of FORBIDDEN_DOMAINS) {
      if (loc.includes(forbidden)) {
        errors.push(`10/11. Forbidden domain "${forbidden}" found in URL: ${loc}`);
      }
    }

    // 8. No 404
    if (loc.includes('/404')) {
      errors.push(`8. 404 page must not be in sitemap.xml: ${loc}`);
    }

    // 7 & 9. Real page exists and is not noindex
    const targetHtml = urlToDistHtmlPath(loc);
    if (!targetHtml) {
      errors.push(`7. URL in sitemap.xml does not map to a real HTML file in dist/: ${loc}`);
    } else {
      const html = fs.readFileSync(targetHtml, 'utf-8');
      const robotsMeta = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
      if (robotsMeta && robotsMeta[1].toLowerCase().includes('noindex')) {
        errors.push(`9. noindex page included in sitemap.xml: ${loc}`);
      }
    }

    // Optional lastmod format check
    const lastmodMatch = block[1].match(/<lastmod>([^<]+)<\/lastmod>/);
    if (lastmodMatch && !/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(lastmodMatch[1].trim())) {
      errors.push(`14. Invalid <lastmod> format for ${loc}: ${lastmodMatch[1]}`);
    }
  }

  if (sitemapUrls.length > MAX_URLS) {
    errors.push(`Single-file limit exceeded: ${sitemapUrls.length} URLs > ${MAX_URLS}`);
  }
  if (sitemapBytes > MAX_BYTES) {
    errors.push(`Single-file size limit exceeded: ${sitemapBytes} bytes > ${MAX_BYTES}`);
  }
}

// 12 & 15. Check all published HTML pages in dist/
const htmlFiles = allDistFiles.filter((f) => f.endsWith('.html'));
const expectedIndexableUrls = new Set<string>();

for (const file of htmlFiles) {
  const urlPath = htmlFileToUrlPath(file);
  const html = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(distDir, file);

  const is404 = urlPath === '/404.html' || urlPath === '/404/' || urlPath.startsWith('/404/');
  const robotsMeta = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  const isNoindex = Boolean(robotsMeta && robotsMeta[1].toLowerCase().includes('noindex'));
  const isRedirect = /<meta\s+http-equiv=["']refresh["']/i.test(html);

  const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  const expectedCanonical = new URL(urlPath, SITE_URL).toString();

  if (!is404 && !isNoindex && !isRedirect) {
    const canonicalHref = canonicalMatch?.[1];
    const matchesSelf =
      canonicalHref &&
      canonicalHref.startsWith(`${SITE_URL}/`) &&
      decodeURIComponent(new URL(canonicalHref).pathname) === decodeURIComponent(new URL(expectedCanonical).pathname);
    if (!matchesSelf) {
      errors.push(`12. Canonical mismatch on ${rel}: expected "${expectedCanonical}", got "${canonicalHref ?? 'none'}"`);
    } else {
      expectedIndexableUrls.add(canonicalHref);
    }
  }
}

const sitemapSet = new Set(sitemapUrls);
for (const expectedUrl of expectedIndexableUrls) {
  if (!sitemapSet.has(expectedUrl)) {
    errors.push(`15. Published page missing from sitemap.xml: ${expectedUrl}`);
  }
}

// 13. Check robots.txt
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push('13. dist/robots.txt does not exist.');
} else {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf-8');
  const sitemapLines = robotsTxt
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /^sitemap:/i.test(l));
  if (sitemapLines.length !== 1 || sitemapLines[0] !== `Sitemap: ${SITE_URL}/sitemap.xml`) {
    errors.push(`13. dist/robots.txt must reference only "${SITE_URL}/sitemap.xml". Found: ${JSON.stringify(sitemapLines)}`);
  }
  if (/sitemap-index|sitemap_index|sitemap-0/i.test(robotsTxt)) {
    errors.push('13. dist/robots.txt references forbidden sitemap index or sub-sitemap.');
  }
}

if (errors.length > 0) {
  console.error('FAILED: Single sitemap validation failed with errors:');
  for (const err of errors) {
    console.error(' -', err);
  }
  process.exit(1);
}

console.log(
  `PASS: Single sitemap validated. files=1 (dist/sitemap.xml), urls=${sitemapUrls.length}, bytes=${sitemapBytes}, indexablePages=${expectedIndexableUrls.size}, subSitemaps=0, sitemapIndex=0.`,
);
