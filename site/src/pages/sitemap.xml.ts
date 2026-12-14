import { DECKS } from '../lib/content/decks';
import { CLASSES, classSlug } from '../lib/ncert/catalog';
import { absoluteUrl } from '../lib/seo';
import { LEARNING_TOOLS } from '../lib/tools';

export const SITEMAP_PATHS: readonly string[] = [
  '/',
  ...LEARNING_TOOLS.map((t) => t.href),
  ...CLASSES.map((n) => `/ncert/${classSlug(n)}/`),
  ...DECKS.map((d) => `/explainers/${d.slug}/`),
  '/privacy/',
];

export function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${SITEMAP_PATHS.map((p) => `  <url><loc>${absoluteUrl(p)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
