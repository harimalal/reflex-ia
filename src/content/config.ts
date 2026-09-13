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
    // "guide" = panorama d'une catégorie entière issu d'un comparatif HTML (rubrique Guides)
    // "article" = tout le reste (rubrique Comparatifs)
    format: z.string().default('article'),
    categorie: z.string().optional(),
    // Famille d'usage lecteur — alimente les boutons de filtre des 3 rubriques.
    // Obligatoire : aligné sur scripts/check-internal-links.mjs qui bloque déjà
    // le build si absent — avant ce changement, seul le script le garantissait,
    // pas le schéma (audit fondations du 13/09/2026).
    usage: z.enum([
      'Rédaction & SEO',
      'Automatisation & agents',
      'Prospection & CRM',
      'Productivité & organisation',
      'Assistants IA',
      'Image & vidéo',
      'Code & sites web',
      'Voix & audio',
    ]),
    // Outils réellement évalués. 1 ou 2 => l'article entre dans la rubrique Outils IA.
    // Obligatoire (tableau vide autorisé pour l'exception "article conceptuel sans
    // outil payant" — voir CLAUDE.md) : même raison que ci-dessus.
    outils: z.array(z.string()),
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
