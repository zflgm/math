import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { units } from '../data/units';
import { homeworkSets } from '../data/homework';

export const GET: APIRoute = async () => {
  const site = 'https://edu.654519996.xyz';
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
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${site}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};