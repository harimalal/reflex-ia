const STOPWORDS = new Set([
  'le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'mais', 'donc',
  'car', 'à', 'pour', 'par', 'avec', 'sans', 'sous', 'sur', 'dans', 'en', 'est',
  'son', 'ses', 'ce', 'cette', 'ces', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes',
  'notre', 'nos', 'votre', 'vos', 'leur', 'leurs', 'qui', 'que', 'quoi', 'où',
  'comment', 'pourquoi', 'quand', 'combien', 'quel', 'quelle', 'quels', 'quelles',
  'je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles', 'moi', 'toi', 'lui',
  'nous', 'vous', 'eux', 'elles', 'ai', 'as', 'avons', 'avez', 'ont', 'été',
  'être', 'avoir', 'faire', 'aller', 'venir', 'pouvoir', 'devoir', 'vouloir',
  'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
  'plus', 'moins', 'fois', 'jour', 'semaine', 'mois', 'année', '2025', '2026', '2024',
  'automatiser', 'automatisations', 'créer', 'création', 'construire', 'poster', 'générer',
  'rédiger', 'rédaction', 'comparer', 'comparatif', 'utiliser', 'mettre', 'mises',
  'libérer', 'gagner', 'gérer', 'prendre', 'donner', 'devenir', 'recevoir',
  'automatiquement', 'manuellement'
]);

export function extractKeywords(title: string): string {
  const words = title
    .toLowerCase()
    .replace(/[:"»«,;?!()]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOPWORDS.has(w))
    .slice(0, 2);

  return words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
