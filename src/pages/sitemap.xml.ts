import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { units } from '../data/units';
import { homeworkSets } from '../data/homework';
import { enUnits } from '../data/en/units';

export const GET: APIRoute = async () => {
  const site = 'https://edu.654519996.xyz';
  const enUnit01Pages = [
    '/en/g6a/unit-01/words/',
    '/en/g6a/unit-01/phrases/',
    '/en/g6a/unit-01/grammar/',
    '/en/g6a/unit-01/passages/',
    '/en/g6a/unit-01/writing/',
    '/en/g6a/unit-01/checklist/',
  ];
  const all = await getCollection('questions');
  const paths = [
    '/',
    '/g6a/',
    '/g6a/homework/',
    ...homeworkSets.map((s) => `/g6a/homework/${s.id}/`),
    '/search/',
    '/archive/',
    ...units.map((u) => `/g6a/unit-${u.id}/`),
    ...all.map((q) => `/g6a/q/${q.data.id.toLowerCase()}/`),
    '/en/',
    '/en/g6a/',
    ...enUnits.filter((u) => u.status === 'live' && u.href).map((u) => u.href as string),
    ...enUnit01Pages,
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${site}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};