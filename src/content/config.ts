import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    permalink: z.string().optional(),
    date: z.coerce.date(),
    charte: z.enum(['editorial', 'visual', 'html-native', 'rich']).default('editorial'),
    htmlContent: z.string().optional(),
    accent: z.string().optional(),
    format: z.string().default('blog'),
    categorie: z.string().optional(),
    tags: z.array(z.string()).default([]),
    canonical: z.string().optional().transform(v => v || undefined),
    author: z.string().default('Reflex IA'),
    sujet: z.string().optional(),
    // BLOG_FACTORY fields (charte: 'visual')
    // Accepte string CSV (anciens articles) ou array (BLOG_FACTORY)
    keywords: z.preprocess(
      v => typeof v === 'string' ? v.split(',').map((s: string) => s.trim()).filter(Boolean) : v,
      z.array(z.string()).default([])
    ),
    kicker: z.string().optional(),
    standfirst: z.string().optional(),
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
