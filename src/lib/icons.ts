import fs from 'node:fs';
import path from 'node:path';

const iconCache = new Map<string, string>();

/**
 * Reads an SVG icon from lucide-static at build time and returns its inner paths/elements.
 */
export function getLucideIconInner(name: string): string {
  if (iconCache.has(name)) {
    return iconCache.get(name)!;
  }

  const iconPath = path.resolve(process.cwd(), 'node_modules/lucide-static/icons', `${name}.svg`);
  if (!fs.existsSync(iconPath)) {
    throw new Error(`Lucide icon "${name}" not found at ${iconPath}`);
  }

  const raw = fs.readFileSync(iconPath, 'utf-8');
  const inner = raw
    .replace(/^<svg[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '')
    .trim();

  iconCache.set(name, inner);
  return inner;
}
