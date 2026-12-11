import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://2027tizitop.blog';
const MAX_URLS = 50_000;
const MAX_BYTES = 50 * 1024 * 1024;

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

function walkHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(fullPath));
    } else if (entry.name.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function htmlFileToUrlPath(distDir: string, filePath: string): string {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return `/${rel.slice(0, -'index.html'.length)}`;
  }
  return `/${rel}`;
}

function extractRealLastmod(html: string): string | undefined {
  const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  let latestMs = -1;
  let latestIso: string | undefined;

  for (const match of jsonLdMatches) {
    try {
      const data = JSON.parse(match[1]) as Record<string, unknown>;
      const rawDate =
        typeof data.dateModified === 'string'
          ? data.dateModified
          : typeof data.datePublished === 'string'
            ? data.datePublished
            : undefined;
      if (rawDate) {
        const parsed = Date.parse(rawDate);
        if (!Number.isNaN(parsed) && parsed > latestMs) {
          latestMs = parsed;
          latestIso = new Date(parsed).toISOString().slice(0, 10);
        }
      }
    } catch {
      // Ignore malformed JSON-LD here; audit-seo validates JSON-LD separately.
    }
  }

  return latestIso;
}

function isExcludedHtml(urlPath: string, html: string): boolean {
  if (urlPath === '/404.html' || urlPath === '/404/' || urlPath.startsWith('/404/')) {
    return true;
  }
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  if (robotsMatch && robotsMatch[1].toLowerCase().includes('noindex')) {
    return true;
  }
  if (/<meta\s+http-equiv=["']refresh["']/i.test(html)) {
    return true;
  }
  return false;
}

export function generateSingleSitemap(distDir: string): { urlCount: number; byteSize: number; outputPath: string } {
  if (!fs.existsSync(distDir)) {
    throw new Error(`dist directory not found: ${distDir}`);
  }

  // Remove any legacy multi-sitemap or index files if present
  for (const entry of fs.readdirSync(distDir, { withFileTypes: true })) {
    if (entry.isFile() && /^sitemap.*\.xml$/i.test(entry.name) && entry.name !== 'sitemap.xml') {
      fs.unlinkSync(path.join(distDir, entry.name));
    }
  }

  const htmlFiles = walkHtmlFiles(distDir);
  const urlMap = new Map<string, SitemapEntry>();

  for (const file of htmlFiles) {
    const urlPath = htmlFileToUrlPath(distDir, file);
    const html = fs.readFileSync(file, 'utf-8');

    if (isExcludedHtml(urlPath, html)) {
      continue;
    }

    const expectedUrl = new URL(urlPath, SITE_URL).toString();
    const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    const loc = canonicalMatch?.[1]?.startsWith(`${SITE_URL}/`) ? canonicalMatch[1] : expectedUrl;

    // Only include self-referencing canonical pages (compare decoded paths so %2B and + match)
    if (decodeURIComponent(new URL(loc).pathname) !== decodeURIComponent(new URL(expectedUrl).pathname)) {
      continue;
    }

    if (!urlMap.has(loc)) {
      const lastmod = extractRealLastmod(html);
      urlMap.set(loc, { loc, lastmod });
    }
  }

  const entries = [...urlMap.values()].sort((a, b) => {
    if (a.loc === `${SITE_URL}/`) return -1;
    if (b.loc === `${SITE_URL}/`) return 1;
    return a.loc.localeCompare(b.loc);
  });

  if (entries.length > MAX_URLS) {
    throw new Error(`Sitemap URL count (${entries.length}) exceeds single-file limit (${MAX_URLS}).`);
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((entry) => {
      if (entry.lastmod) {
        return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`;
      }
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n  </url>`;
    }),
    '</urlset>',
    '',
  ];

  const xmlContent = lines.join('\n');
  const byteSize = Buffer.byteLength(xmlContent, 'utf-8');
  if (byteSize > MAX_BYTES) {
    throw new Error(`Sitemap size (${byteSize} bytes) exceeds 50MB limit (${MAX_BYTES} bytes).`);
  }

  const outputPath = path.join(distDir, 'sitemap.xml');
  fs.writeFileSync(outputPath, xmlContent, 'utf-8');
  return { urlCount: entries.length, byteSize, outputPath };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const distDir = path.resolve(process.cwd(), 'dist');
  const result = generateSingleSitemap(distDir);
  console.log(`PASS: Generated single sitemap.xml with ${result.urlCount} URLs (${result.byteSize} bytes).`);
}
