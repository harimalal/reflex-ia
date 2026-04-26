import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string().optional(),
    date: z.coerce.date(),
    charte: z.enum(['editorial', 'visual']).default('editorial'),
    format: z.string().default('blog'),
    categorie: z.string().optional(),
    tags: z.array(z.string()).default([]),
    canonical: z.string().optional().transform(v => v || undefined),
    author: z.string().default('Reflex IA'),
    sujet: z.string().optional(),
    readingTime: z.string().optional(),
    score: z.number().optional(),
    verdict: z.string().optional(),
    verdictBox: z.object({
      pourQui: z.string(),
      fort: z.string(),
      faible: z.string(),
    }).optional(),
  }),
});

export const collections = { blog };
