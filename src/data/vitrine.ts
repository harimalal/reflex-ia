// Images réelles montrées sur les cartes, en éventail : captures des vrais articles et comparatifs du site,
// vraies slides de carrousels, vrais visuels de posts, vraies diapositives de la bande-annonce et des retours d'expérience.
// Fichiers dans public/systemes/ (miniatures générées depuis le repo).

export interface Eventail {
  forme: 'p' | 'l' | 'c' | 'm';
  images: string[];
}


const simple = (prefixe: string) => [0, 1, 2].map((i) => `/systemes/${prefixe}-${i}.jpg`);
const slides = (cle: string, n: number) => Array.from({ length: n }, (_, i) => `/systemes/car-${cle}-${String(i + 1).padStart(2, '0')}.jpg`);

export const carrousels = {
  pubs: slides('pubs', 6),
  code: slides('code', 6),
  auto: slides('auto', 6),
  shorts: slides('shorts', 4),
};

// forme : p = portrait 4:5, l = paysage 16:9, c = carré large (tableaux), m = mixte (posts)
export const eventails: Record<string, Eventail> = {
  article: { forme: 'p', images: simple('art') },
  tableau: { forme: 'c', images: simple('cmp') },
  post: { forme: 'm', images: simple('post') },
  carrousel: { forme: 'p', images: [carrousels.pubs[0], carrousels.code[0], carrousels.auto[0]] },
  video: { forme: 'l', images: simple('vid') },
  agent: { forme: 'l', images: simple('agent') },
  horloge: { forme: 'l', images: simple('pilote') },
};
