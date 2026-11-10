/**
 * Maillage interne ciblé (audit Search Console du 10/11/2026).
 *
 * 9 articles sont « explorés, actuellement non indexés ». Pour chacun, 3 articles
 * thématiquement proches (déjà publiés, présents dans le sitemap) affichent un bloc
 * « À lire aussi » dans la sidebar avec un lien à ancre descriptive vers la cible.
 * Aucun contenu d'article n'est modifié : tout passe par cette table.
 *
 * Clés et `source` = permalink de l'article (pas le nom du fichier .md).
 * À retirer d'ici quand la cible est indexée.
 */
export interface LienMaillage {
  /** permalink de l'article qui affiche le lien */
  source: string;
  /** texte du lien : descriptif, jamais « cliquez ici » */
  ancre: string;
}

export const maillageIndexation: Record<string, LienMaillage[]> = {
  'gamma-app-avis-outil-presentation-ia-2026': [
    { source: 'productivite-collaboration-ia-2026', ancre: 'Gamma ou Canva : avis, prix et test pour créer des présentations avec l\'IA' },
    { source: 'agents-creatifs-ia-canva-luma-kling-2026', ancre: 'Gamma App contre Canva : lequel choisir pour des présentations IA' },
    { source: 'automatiser-visuels-reseaux-sociaux-make-2026', ancre: 'Avis Gamma App : prix et alternative à Canva pour présenter vos idées' },
  ],
  'notion-ai-vs-coda-ai-vs-craft-comparatif-2026': [
    { source: 'notion-ai-vs-memai-obsidian-pkm-2026', ancre: 'Notion AI, Coda AI ou Craft : le comparatif des outils de productivité IA' },
    { source: 'taskade-vs-notion-workspace-ia-2026', ancre: 'Notion AI contre Coda AI et Craft : quel workspace IA choisir' },
    { source: 'claude-projects-vs-notion-ai-vs-gpts-equipe', ancre: 'Comparatif Notion AI, Coda AI et Craft pour organiser le travail d\'une équipe' },
  ],
  'generer-un-ebook-complet-avec-l-ia-de-a-a-z': [
    { source: 'redaction-copywriting-ia-2026', ancre: 'Créer un ebook complet avec l\'IA, de l\'écriture à la mise en page' },
    { source: 'copywriting-ia-jasper-copyai-writesonic-comparatif-2026', ancre: 'Écrire un ebook avec Jasper ou ChatGPT : la méthode complète de A à Z' },
    { source: 'jasper-prix-2026-plans', ancre: 'Jasper + Designrr ou ChatGPT + Canva : générer un ebook avec l\'IA' },
  ],
  'n8n-vs-zapier-vs-make-guide-complet-2026': [
    { source: '5-automatisations-ia-liberer-5h-par-semaine-workflows', ancre: 'n8n, Zapier ou Make : le guide complet pour choisir son outil d\'automatisation' },
    { source: 'make-vs-n8n-automatisation-2026', ancre: 'n8n contre Zapier et Make : comparatif complet des trois outils' },
    { source: '7-zaps-zapier-freelances-2026', ancre: 'Zapier, Make ou n8n : quel outil d\'automatisation choisir en 2026' },
  ],
  'writesonic-ia-redaction-seo-prix': [
    { source: 'copywriting-ia-jasper-copyai-writesonic-comparatif-2026', ancre: 'Writesonic : mon test complet, prix des plans et limites en rédaction SEO' },
    { source: 'automatiser-meta-descriptions-writesonic-make', ancre: 'Avis Writesonic 2026 : prix, limites et résultats en rédaction SEO' },
    { source: 'redaction-copywriting-ia-2026', ancre: 'Test de Writesonic pour la rédaction SEO : prix et plans détaillés' },
  ],
  'automatiser-transcription-appels-zapier-2026': [
    { source: '7-zaps-zapier-freelances-2026', ancre: 'Automatiser la transcription de vos appels avec Zapier et Otter.ai' },
    { source: 'notes-reunion-transcription-ia-2026', ancre: 'Transcrire automatiquement ses appels avec Zapier : le workflow pas à pas' },
    { source: 'relance-commerciale-ia-make-claude-2026', ancre: 'Brancher la transcription d\'appels sur Zapier pour alimenter vos relances' },
  ],
  'systeme-ia-article-seo-5-minutes-automatique-gratuit-claude-code': [
    { source: 'maillage-interne-seo-guide-methode-cas-reel', ancre: 'Publier un article SEO en 5 minutes avec Claude Code, sans rien payer' },
    { source: 'systeme-de-content-marketing-automatise-avec-ia', ancre: 'Le système IA qui publie un article SEO automatiquement avec Claude Code' },
    { source: 'agents-code-ia-autonomes-claude-code-codex-devin-2026', ancre: 'Un article SEO publié en 5 minutes avec Claude Code : le pipeline gratuit' },
  ],
  'gemini-claude-gpt5-llm-2026': [
    { source: 'comparatif-llm-2026-benchmarks-cout-contexte-usage', ancre: 'Gemini, Claude ou GPT-5 : le classement des 21 meilleurs LLM en 2026' },
    { source: 'chatgpt-vs-claude-vs-gemini-redaction-contenu', ancre: 'Quel LLM choisir en 2026 : Gemini, Claude, GPT-5 et les autres comparés' },
    { source: 'article-alternatives-claude-2026', ancre: 'Top des LLM 2026 : Gemini, Claude et GPT-5 face aux alternatives' },
  ],
  'manychat-vs-chatfuel-chatbot-2026': [
    { source: 'chatbot-agents-ia-conversationnels-2026', ancre: 'ManyChat ou Chatfuel : quel chatbot pour automatiser Instagram et les DM' },
    { source: 'voiceflow-vs-botpress-agent-conversationnel', ancre: 'ManyChat contre Chatfuel : comparatif des chatbots Instagram et Messenger' },
    { source: 'chatbot-ia-service-client-make-chatbase-dante-ai-2026', ancre: 'ManyChat vs Chatfuel en 2026 : le chatbot DM le plus adapté à votre boutique' },
  ],
};

/** Liens « À lire aussi » à afficher sur la page de l'article `permalink`. */
export function liensAlireAussi(permalink: string): { cible: string; ancre: string }[] {
  return Object.entries(maillageIndexation).flatMap(([cible, sources]) =>
    sources.filter((s) => s.source === permalink).map((s) => ({ cible, ancre: s.ancre })),
  );
}

/** Les 9 articles ciblés, pour le bloc « À lire aussi » de /tous-les-articles/. */
export const ciblesIndexation = Object.keys(maillageIndexation);
