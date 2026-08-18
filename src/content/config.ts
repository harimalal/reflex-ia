import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string().optional(),
    date: z.coerce.date(),
    charte: z.literal('rich').default('rich'),
    accent: z.string().optional(),
    format: z.string().default('blog'),
    categorie: z.string().optional(),
    tags: z.array(z.string()).default([]),
    canonical: z.string().optional().transform(v => v || undefined),
    author: z.string().default('Hari Malala'),
    // Accepte string CSV (anciens articles) ou array
    keywords: z.preprocess(
      v => typeof v === 'string' ? v.split(',').map((s: string) => s.trim()).filter(Boolean) : v,
      z.array(z.string()).default([])
    ),
    kicker: z.string().optional(),
    standfirst: z.string().optional(),
    readingTime: z.string().optional(),
  }),
});

export const collections = { blog };
