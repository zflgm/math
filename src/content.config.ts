import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const questions = defineCollection({
  loader: file('src/data/questions.json'),
  schema: z.object({
    id: z.string().regex(/^(6A-\d{2}-\d{2}|S\d{2}-\d{2})$/),
    title: z.string(),
    unit: z.enum(['01', '02', '03', '04', '05', '06', '07']),
    source: z.string(),
    level: z.enum(['🔴', '🟡', '🟢']),
    tags: z.array(z.string()).default([]),
    answer: z.string().default(''),
    clue: z.string().default(''),
    stem: z.string().default(''),
    solution: z.string().default(''),
    stemImage: z.string().default(''),
    diagram: z.string().default(''),
    steps: z.array(z.object({ title: z.string(), body: z.string() })).default([]),
    status: z.enum(['published', 'catalog']).default('catalog'),
    animModel: z.string().default(''),
    variantOf: z.string().default(''),
    order: z.number(),
  }),
});

export const collections = { questions };