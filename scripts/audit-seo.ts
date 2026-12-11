import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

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

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

const requiredArtifacts = ['robots.txt', 'rss.xml', 'sitemap.xml', 'search-index.json'];
for (const artifact of requiredArtifacts) {
  if (!fs.existsSync(path.join(distDir, artifact))) {
    console.error(`ERROR: Missing required SEO artifact dist/${artifact}`);
    process.exit(1);
  }
}

const htmlFiles = walkHtmlFiles(distDir);
const titles = new Map<string, string>();
const errors: string[] = [];

for (const file of htmlFiles) {
  const relFile = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf-8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const ogTitleMatch = html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i);
  const twitterCardMatch = html.match(/<meta\s+name="twitter:card"\s+content="([^"]+)"/i);
  const jsonLdMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${relFile}: Missing <title>`);
  } else if (relFile !== '404.html') {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`${relFile}: Duplicate <title> "${t}" (also in ${titles.get(t)})`);
    } else {
      titles.set(t, relFile);
    }
  }

  if (!descMatch || descMatch[1].trim().length < 10) {
    errors.push(`${relFile}: Missing or too short meta description`);
  }

  if (!canonicalMatch || !canonicalMatch[1].startsWith('https://2027tizitop.blog/')) {
    errors.push(`${relFile}: Invalid canonical URL (${canonicalMatch?.[1] ?? 'none'})`);
  }

  if (!ogTitleMatch) {
    errors.push(`${relFile}: Missing og:title`);
  }

  if (!twitterCardMatch) {
    errors.push(`${relFile}: Missing twitter:card`);
  }

  if (jsonLdMatches.length === 0) {
    errors.push(`${relFile}: Missing JSON-LD structured data`);
  } else {
    for (const m of jsonLdMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        errors.push(`${relFile}: Invalid JSON-LD syntax`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('SEO Audit Failed:');
  for (const err of errors) {
    console.error(' -', err);
  }
  process.exit(1);
}

console.log(`PASS: Audited ${htmlFiles.length} HTML pages. All titles unique, HTTPS canonicals, OG/Twitter, and JSON-LD valid.`);
