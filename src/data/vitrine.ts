// Ce que chaque système produit, montré sur les cartes : vrais articles du site (frontmatter),
// vraies slides de carrousels (public/systemes/), vraies accroches de posts (CONTENT/*/linkedin.md).
import { getCollection } from 'astro:content';

export interface CarteArticle {
  titre: string;
  accent: string;
  kicker: string;
  lecture: string;
}

export const carrousels: Record<string, string[]> = {
  pubs: [1, 2, 3, 4, 5, 6].map((i) => `/systemes/car-pubs-${String(i).padStart(2, '0')}.jpg`),
  code: [1, 2, 3, 4, 5, 6].map((i) => `/systemes/car-code-${String(i).padStart(2, '0')}.jpg`),
  auto: [1, 2, 3, 4, 5, 6].map((i) => `/systemes/car-auto-${String(i).padStart(2, '0')}.jpg`),
  shorts: [1, 2, 3, 4].map((i) => `/systemes/car-shorts-${String(i).padStart(2, '0')}.jpg`),
};

export const couvertures = [carrousels.pubs[0], carrousels.code[0], carrousels.auto[0], carrousels.shorts[0]];

export const accroches = [
  "Commencez par Make. Passez à n8n le jour où quelqu'un peut le maintenir.",
  'Ne payez pas pour qu\'on transcrive vos réunions. Payez pour ce qui arrive après.',
  'Gumloop : 100 contacts enrichis, plus de 6 000 crédits. Tout le plan gratuit en un seul run.',
];

export async function chargerVitrine() {
  const entries = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const carte = (e: (typeof entries)[number]): CarteArticle => ({
    titre: e.data.title,
    accent: e.data.accent || '#E84393',
    kicker: (e.data.kicker || '').split('·')[0].trim(),
    lecture: e.data.readingTime || '',
  });
  return {
    blog: entries.filter((e) => e.id.startsWith('blog_')).slice(0, 4).map(carte),
    compare: entries.filter((e) => e.id.startsWith('compare_')).slice(0, 4).map(carte),
  };
}
