import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { units } from '../data/units';
import { homeworkSets } from '../data/homework';
import { enUnits } from '../data/en/units';

export const GET: APIRoute = async () => {
  const site = 'https://edu.654519996.xyz';
  const enLiveUnits = enUnits.filter((u) => u.status === 'live' && u.href);
  const enMainPages = enLiveUnits.flatMap((u) => [
    `${u.href as string}writing/`,
    `${u.href as string}homework/`,
  ]);
  const enOptionalPages = [
    '/en/g6a/unit-01/grammar/',
    '/en/g6a/unit-01/passages/',
  ];
  const all = await getCollection('questions');
  const paths = [
    '/',
    '/g6a/',
    '/g6a/homework/',
    ...homeworkSets.map((s) => `/g6a/homework/${s.id}/`),
    '/g6b/basic/',
    '/g6b/basic/unit-01/',
    '/g6b/basic/unit-02/',
    '/g6b/basic/unit-03/',
    '/search/',
    '/archive/',
    '/g6a/conclusions/',
    ...units.map((u) => `/g6a/unit-${u.id}/`),
    ...units.flatMap((u) => [
      `/g6a/unit-${u.id}/homework/`,
      `/g6a/unit-${u.id}/conclusions/`,
    ]),
    ...all.map((q) => `/g6a/q/${q.data.id.toLowerCase()}/`),
    '/en/',
    '/en/g6a/',
    ...enLiveUnits.map((u) => u.href as string),
    ...enMainPages,
    ...enOptionalPages,
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${site}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};