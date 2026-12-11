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

function resolveDistTarget(href: string): boolean {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('mailto:')) {
    return true;
  }
  const decoded = decodeURIComponent(clean);
  const rel = decoded.startsWith('/') ? decoded.slice(1) : decoded;
  const direct = path.join(distDir, rel);
  const indexHtml = path.join(distDir, rel, 'index.html');
  return fs.existsSync(direct) || fs.existsSync(indexHtml);
}

if (!fs.existsSync(distDir)) {
  console.error('ERROR: dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

const htmlFiles = walkHtmlFiles(distDir);
const brokenRefs: Array<{ file: string; ref: string }> = [];
const insecureSiteLinks: Array<{ file: string; ref: string }> = [];

const attrRegex = /(?:href|src)=["']([^"']+)["']/gi;

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  const relFile = path.relative(distDir, file);
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(content)) !== null) {
    const ref = match[1];
    if (ref.startsWith('http://2027tizitop.blog')) {
      insecureSiteLinks.push({ file: relFile, ref });
    }
    if (ref.startsWith('/') && !resolveDistTarget(ref)) {
      brokenRefs.push({ file: relFile, ref });
    }
  }
}

console.log(`Scanned ${htmlFiles.length} HTML files in dist/`);

if (insecureSiteLinks.length > 0) {
  console.error('Insecure HTTP links to 2027tizitop.blog found:', insecureSiteLinks);
  process.exit(1);
}

if (brokenRefs.length > 0) {
  console.error('Broken internal references found:', brokenRefs);
  process.exit(1);
}

console.log('PASS: 0 broken internal references, 0 insecure HTTP links.');
