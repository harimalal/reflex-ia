// Catalogue des systèmes vendus (maquette).
// Les faits viennent du dépôt Reflex IA (relevés le 2026-10-29). Les PRIX et les VIDÉOS sont provisoires :
// `prix` est à décider, `video` reste vide tant que la vidéo n'est pas enregistrée.

export interface Etape {
  titre: string;
  texte: string;
  livre: string;
}

export type CategorieId = 'produire' | 'diffuser' | 'faire-tourner' | 'pack';
export type Motif = 'article' | 'tableau' | 'post' | 'carrousel' | 'video' | 'agent' | 'horloge' | 'pack';

export interface Lancer {
  titre: string;
  texte: string;
  cmd?: string;
}

export interface Systeme {
  slug: string;
  categorie: CategorieId;
  motif: Motif;
  statut?: 'bientot';
  lancer: Lancer[];
  titreVente: string;
  douleurs: string[];
  bonus: { nom: string; detail: string }[];
  nom: string;
  tag: string;
  accroche: string;
  promesse: string;
  couleur: string;
  prix: number;
  entree: string;
  sortie: string;
  points: string[];
  etapes: Etape[];
  livrables: { nom: string; detail: string }[];
  preuves: { valeur: string; label: string }[];
  prerequis: string[];
  pourQui: string[];
  pasPourQui: string[];
  limites: string[];
  faq: { q: string; r: string }[];
  video?: string;
  inclus?: string[];
}

export const systemes: Systeme[] = [
  {
    slug: 'blog-factory',
    titreVente: "Des articles de 5 000 mots, sourcés et audités, sans partir d'une page blanche.",
    douleurs: ["Tu passes des heures à chercher quoi écrire, puis où trouver des chiffres fiables.", "Tes textes sonnent IA et tu n'oses pas les publier tels quels.", "Tu publies, puis tu découvres un lien mort ou une donnée approximative."],
    bonus: [
      { nom: "Le CSV de sujets (modèle)", detail: "Le tableau qui alimente le cron : sujets, statuts, ordre de passage." },
      { nom: "Les 4 schémas de synthèse", detail: "Architecture, pipeline, avant/après, valeur : les SVG utilisés dans les articles." },
      { nom: "L'audit SEO complet", detail: "Le rapport de référence du site, avec ses constats et ses corrections." },
    ],
    categorie: 'produire',
    motif: 'article',
    nom: 'Blog Factory',
    tag: 'Articles SEO',
    accroche: 'Un article de blog de 5 000 mots et plus, sourcé, contrôlé et publié, sans que tu interviennes.',
    promesse:
      "Le système qui écrit les articles de reflex-ia.com. Tu donnes un sujet, Claude Code cherche les vraies questions, enquête sur le web, rédige, s'auditionne lui-même et publie.",
    couleur: 'var(--accent)',
    prix: 197,
    lancer: [
      { titre: "Copie le kit dans ton dépôt", texte: "Dépose SKILL_BLOG_FACTORY.md, le dossier des skills compagnons et le script de garde-fous à la racine de ton projet." },
      { titre: "Ouvre Claude Code dans ce dépôt", texte: "Cloud ou en ligne de commande, peu importe. Il lit le skill tout seul." },
      { titre: "Donne un sujet", texte: "Claude Code exécute les phases 0 à 4 sans te demander de validation, et s'arrête sur un build vert.", cmd: "Crée un article sur [ton sujet]" },
    ],
    entree: 'Un sujet',
    sortie: 'Article publié',
    points: ['5 phases, du sujet à la publication', 'Chaque donnée vient d\'une recherche web', 'Audit noté sur 100, seuil à 80'],
    etapes: [
      {
        titre: 'Questions mining',
        texte: 'Le système cherche les 10 à 15 vraies questions de ton audience : Questions fréquentes de Google, posts Reddit dont le titre est une question, angles que les articles existants ratent.',
        livre: 'Fichier de questions classées',
      },
      {
        titre: 'Recherche web réelle',
        texte: 'Pour chaque outil ou sujet : notes G2 et Capterra, prix officiels, retours Reddit. Rien ne passe dans l\'article sans source.',
        livre: 'Fichier de recherche sourcé',
      },
      {
        titre: 'Rédaction complète',
        texte: 'L\'article de 5 000 mots et plus, avec la liste de composants obligatoires de la charte, les liens vers tes autres articles et un schéma de synthèse quand le sujet s\'y prête.',
        livre: 'Article au format Markdown',
      },
      {
        titre: 'Audit qualité',
        texte: 'Une grille de scoring sur 100, une chasse aux tournures qui sentent l\'IA, une vérification des données. Sous 80, il corrige avant de continuer.',
        livre: 'Rapport d\'audit',
      },
      {
        titre: 'Publication',
        texte: 'Commit, build du site, contrôle des liens internes. Un lien mort ou un champ manquant fait échouer le build : rien n\'est publié cassé.',
        livre: 'Article en ligne',
      },
    ],
    livrables: [
      { nom: 'SKILL_BLOG_FACTORY', detail: 'Le skill complet : 5 phases, objectifs non négociables, erreurs à ne pas faire.' },
      { nom: 'Les 6 skills compagnons', detail: 'Recherche, rédaction humaine, SEO et GEO, audit de contenu, mise en page d\'article, cerveau de la méthode.' },
      { nom: 'BLOG_FACTORY_PROCESSUS', detail: 'Le déroulé du processus, étape par étape.' },
      { nom: 'Le script de garde-fous', detail: 'check-internal-links : liens morts, routes inventées, titres trop longs, doublons d\'outils.' },
      { nom: 'Le prompt de cron', detail: 'Pour lancer la production tout seul, à heure fixe.' },
    ],
    preuves: [
      { valeur: '132', label: 'articles et comparatifs en ligne sur reflex-ia.com' },
      { valeur: '99', label: 'articles blog produits avec ce système' },
      { valeur: '2 / jour', label: 'cadence du cron de production' },
    ],
    prerequis: ['Claude Code (cloud ou CLI)', 'Un site statique avec des articles en Markdown (Astro dans notre cas)', 'Un dépôt Git'],
    pourQui: ['Tu veux publier régulièrement sans écrire chaque article', 'Tu acceptes de relire et de garder la main sur les sujets', 'Ton site est en Markdown ou tu es prêt à adapter la sortie'],
    pasPourQui: ['Tu cherches un bouton qui ranke sur Google tout seul', 'Tu veux publier sans jamais relire'],
    limites: [
      'Le système est écrit pour la structure d\'Astro et la charte de Reflex IA : il faut l\'adapter à ton site (composants, champs de frontmatter).',
      'Il ne garantit aucun classement Google. Il garantit un process : sources, audit, build.',
      'Les chiffres cités sont compilés depuis des sources web. Il ne teste pas les outils à ta place.',
    ],
    faq: [
      { q: 'Il faut savoir coder ?', r: 'Pas pour le lancer : tu donnes un sujet à Claude Code. Pour l\'adapter à ton site, il faut être à l\'aise avec des fichiers et Git, ou me demander le service d\'installation.' },
      { q: 'Ça marche hors d\'Astro ?', r: 'Le process (questions, recherche, rédaction, audit) oui. La phase de publication et la charte de composants sont à réécrire pour ton générateur de site.' },
      { q: 'Combien ça coûte à faire tourner ?', r: 'Le système consomme ton abonnement Claude Code. Le coût dépend de ton forfait, je n\'ai pas de chiffre par article à te promettre.' },
    ],
  },
  {
    slug: 'comparatif-factory',
    titreVente: "Des comparatifs notés critère par critère, que personne d'autre n'a copiés.",
    douleurs: ["Tes comparatifs recopient les mêmes listes que tous les autres.", "Tu n'as pas de méthode pour noter honnêtement, sans te laisser guider par l'affiliation.", "Tu republies deux fois le même sujet et tes pages se cannibalisent."],
    bonus: [
      { nom: "3 comparatifs HTML complets", detail: "Des exemples prêts à ouvrir, pour voir le résultat final avant ton premier run." },
      { nom: "Le programme de catégories", detail: "La liste des catégories à traiter, avec leur statut." },
      { nom: "La liste d'exclusions et sa logique", detail: "Les sujets qu'on écarte, et pourquoi." },
    ],
    categorie: 'produire',
    motif: 'tableau',
    nom: 'Comparatif Factory',
    tag: 'Comparatifs',
    accroche: 'Un comparatif d\'outils chiffré, avec scores par critère, red flags et pépite, publié chaque jour.',
    promesse:
      'Le système qui produit les comparatifs de reflex-ia.com : recherche de marché, tableau noté, contrôle qualité, puis reformatage et publication, avec des garde-fous contre les doublons.',
    couleur: 'var(--purple)',
    prix: 197,
    lancer: [
      { titre: "Copie le kit dans ton dépôt", texte: "Le skill de publication, le cerveau des comparatifs, la checklist de contrôle et la file de publication." },
      { titre: "Donne une catégorie d'outils", texte: "Il fait la recherche, produit le HTML noté, puis le reformate.", cmd: "Lance un comparatif [catégorie d'outils]" },
      { titre: "Publie, ou laisse le cron le faire", texte: "Le build refuse si le jeu d'outils recoupe un comparatif déjà en ligne.", cmd: "Publie ce comparatif sur le site" },
    ],
    entree: 'Une catégorie',
    sortie: 'Comparatif publié',
    points: ['Recherche, tableau noté, QA, publication', 'Garde-fou anti-doublon dans le build', 'Un comparatif par jour en cron'],
    etapes: [
      {
        titre: 'Recherche de marché',
        texte: 'Plusieurs recherches par outil : notes des plateformes d\'avis, prix officiel, retours Reddit, points faibles. La liste d\'outils vient de la recherche, pas d\'une liste toute faite.',
        livre: 'Dossier de recherche',
      },
      {
        titre: 'Le tableau noté',
        texte: 'Quatre critères adaptés à la catégorie, un score sur 5 honnête par critère, un tri décroissant, une pépite et les red flags. Un outil sans note vérifiable affiche « n.c. ».',
        livre: 'Comparatif HTML autonome',
      },
      {
        titre: 'Contrôle qualité',
        texte: 'Une checklist avant livraison : structure complète, aucun chiffre sans source, aucun placeholder. Le plan est validé avant d\'écrire, l\'output après.',
        livre: 'Checklist passée',
      },
      {
        titre: 'Reformatage pour le site',
        texte: 'Le HTML devient une page Markdown à la charte du site, avec titre, description, outils, usage et maillage vers tes autres comparatifs.',
        livre: 'Page comparatif',
      },
      {
        titre: 'Publication sans doublon',
        texte: 'Avant de publier, le système compare le jeu d\'outils aux articles existants. Si 80 % ou plus des outils se recoupent, le build refuse.',
        livre: 'Comparatif en ligne',
      },
    ],
    livrables: [
      { nom: 'SKILL_COMPARATIF_FACTORY', detail: 'Reformatage et publication, avec la règle de titre et de métadonnées.' },
      { nom: 'CERVEAU_v2 + SKILL_COMPARATIF', detail: 'Le système de génération de comparatifs HTML autonomes et son design system.' },
      { nom: 'SKILL_RESEARCH + SKILL_QA', detail: 'Le protocole de recherche et la checklist de contrôle.' },
      { nom: 'File de publication', detail: 'Le tableau qui ordonne les comparatifs à publier et le programme des catégories.' },
      { nom: 'Le prompt de cron', detail: 'Publication quotidienne, avec génération à la demande quand la file est vide.' },
    ],
    preuves: [
      { valeur: '43', label: 'comparatifs HTML sources produits' },
      { valeur: '28', label: 'comparatifs publiés sur le site' },
      { valeur: '1 / jour', label: 'cadence du cron de publication' },
    ],
    prerequis: ['Claude Code (cloud ou CLI)', 'Un accès à la recherche web', 'Un site avec une rubrique comparatifs'],
    pourQui: ['Tu veux un contenu à fort potentiel de recherche d\'achat', 'Tu veux des scores honnêtes plutôt que des listes d\'affiliés', 'Tu publies sur un site que tu maîtrises'],
    pasPourQui: ['Tu veux des tests faits à la main : ces comparatifs sont des synthèses de sources', 'Tu cherches un outil de monétisation clé en main'],
    limites: [
      'Les comparatifs sont compilés depuis des sources web, pas testés un à un. Le système le dit dans ses notes de méthode.',
      'La qualité des scores dépend de la qualité des sources trouvées ce jour-là.',
      'Le reformatage cible la charte de Reflex IA : à adapter à ton design.',
    ],
    faq: [
      { q: 'C\'est du contenu d\'affiliation ?', r: 'Le système n\'impose rien. Chez nous, les liens d\'affiliation sont déclarés et ne dictent pas les scores. Tu règles ça toi-même.' },
      { q: 'Je peux m\'en servir sans le site ?', r: 'Oui : l\'étape 2 produit un comparatif HTML autonome que tu peux envoyer ou héberger où tu veux.' },
    ],
  },
  {
    slug: 'content-factory',
    titreVente: "Des posts tirés d'un vrai test, avec un contrôle qui refuse les chiffres inventés.",
    douleurs: ["Tu publies un lien et personne ne clique.", "Tes posts gonflent un chiffre pour accrocher, et tu le regrettes après.", "Ta voix change d'un post à l'autre."],
    bonus: [
      { nom: "La bibliothèque d'accroches", detail: "Les accroches, appels à l'action et formulations signature, classés." },
      { nom: "Le protocole d'analyse des posts qui marchent", detail: "La méthode pour étudier un créateur et en tirer des règles." },
      { nom: "8 dossiers de posts réels", detail: "Les posts LinkedIn et X de huit contenus, pour voir ce que le système sort." },
    ],
    categorie: 'diffuser',
    motif: 'post',
    nom: 'Content Factory',
    tag: 'Posts réseaux',
    accroche: 'Des posts LinkedIn, X et carrousels tirés d\'un test réel, avec un contrôle qui refuse les chiffres inventés.',
    promesse:
      'Le système qui transforme une démo ou un article en posts. Il ne remplit rien à ta place : chaque chiffre doit se retrouver dans ta fiche de test, sinon le contrôle passe au rouge.',
    couleur: 'var(--green)',
    prix: 197,
    lancer: [
      { titre: "Copie le kit et remplis ta fiche de test", texte: "Le modèle de fiche est fourni. Tu notes ce que tu as testé, rien d'autre." },
      { titre: "Demande les posts", texte: "Claude Code charge la voix de marque, puis la fabrique du format demandé (LinkedIn, X, carrousel).", cmd: "Écris le post LinkedIn depuis ma fiche de test" },
      { titre: "Passe le contrôle", texte: "Le script vérifie les chiffres, la longueur et les mots interdits. Rouge, rien ne sort.", cmd: "node scripts/content-qa.mjs CONTENT/[dossier]" },
    ],
    entree: 'Ta fiche de test',
    sortie: 'Posts prêts',
    points: ['Part d\'une démo réelle, pas d\'un chiffre', 'Voix de marque et style d\'écriture inclus', 'Contrôle qualité automatique'],
    etapes: [
      {
        titre: 'La fiche de test',
        texte: 'Tu notes ce que tu as testé, en vrac ou en vocal transcrit. Le système la structure sans rien ajouter et liste les questions qui manquent.',
        livre: 'fiche-test.md',
      },
      {
        titre: 'La fiche d\'atomes',
        texte: 'Si la source est un article : 5 à 10 faits chiffrés, avec leur statut (testé, compilé, supposé). Un chiffre absent de cette fiche n\'apparaîtra dans aucun post.',
        livre: 'atomes.md',
      },
      {
        titre: 'Les fabriques de format',
        texte: 'Un skill par format : LinkedIn, X, carrousel. Chacun connaît sa longueur, sa structure, ses règles d\'accroche et son appel à l\'action.',
        livre: 'Posts par plateforme',
      },
      {
        titre: 'La couche voix',
        texte: 'Une charte de voix (le bâtisseur qui prouve), un style d\'écriture et des mots bannis, appliqués à tout ce qui sort.',
        livre: 'Texte relu à la voix',
      },
      {
        titre: 'Le contrôle',
        texte: 'Un script vérifie chaque chiffre, la longueur, les mots interdits et le marquage testé ou compilé. Rouge, rien ne sort.',
        livre: 'Contrôle au vert',
      },
    ],
    livrables: [
      { nom: 'SKILL_CONTENT_FACTORY', detail: 'L\'orchestration : entrées, phases, règles absolues.' },
      { nom: 'Fabriques LinkedIn, X et carrousel', detail: 'Un skill par format.' },
      { nom: 'Voix et style', detail: 'SKILL_VOIX, SKILL_STYLE_ECRITURE et le protocole d\'analyse des posts qui marchent.' },
      { nom: 'content-qa.mjs', detail: 'Le script de contrôle qui doit être vert.' },
      { nom: 'Modèle de fiche de test', detail: 'Pour que ta matière de départ soit toujours au bon format.' },
    ],
    preuves: [
      { valeur: '17', label: 'dossiers de contenu produits avec ce système' },
      { valeur: '3', label: 'formats couverts : LinkedIn, X, carrousel' },
    ],
    prerequis: ['Claude Code (cloud ou CLI)', 'Node.js pour le script de contrôle', 'Des démos ou des tests à raconter'],
    pourQui: ['Tu testes des outils et tu veux en tirer des posts sans inventer', 'Tu veux garder une voix cohérente d\'un post à l\'autre'],
    pasPourQui: ['Tu veux des posts génériques sans matière de départ', 'Tu veux programmer la publication : le système prépare, il ne poste pas'],
    limites: [
      'Le système refuse de fabriquer un résultat ou un ressenti : sans fiche de test, il te pose des questions.',
      'La charte de voix est celle de Reflex IA : tu devras écrire la tienne, le kit te montre comment.',
      'Pas de vidéo TikTok ou Reels dans ce kit pour l\'instant.',
    ],
    faq: [
      { q: 'Pourquoi partir d\'une démo ?', r: 'Parce que c\'est ce qui rend un post crédible : ce que tu as fait, ce que tu as vu, ce que ça a coûté. Un chiffre compilé seul n\'accroche pas.' },
      { q: 'Il écrit à ma place ?', r: 'Il met en forme ce que tu as vécu. Il ne rajoute ni résultat ni verdict.' },
    ],
  },
  {
    slug: 'carousel-factory',
    titreVente: "Des carrousels qui ressemblent à du design, pour environ 0,56 € les 11 slides.",
    douleurs: ["Les carrousels en gabarit se ressemblent tous.", "Les images IA écrivent des mots faux dans tes slides.", "Les logos sortent déformés ou génériques."],
    bonus: [
      { nom: "21 visuels de référence", detail: "Les rendus que le processus vise, à donner au modèle comme cible." },
      { nom: "L'étude des modèles d'image", detail: "Ce qui a été comparé avant de choisir le modèle, avec les coûts." },
      { nom: "Le journal des 6 carrousels", detail: "Prompts, crédits dépensés et corrections, carrousel par carrousel." },
    ],
    categorie: 'diffuser',
    motif: 'carrousel',
    nom: 'Carousel Factory',
    tag: 'Carrousels IA',
    accroche: 'Un carrousel de 11 slides illustrées par IA pour environ 0,56 €, contrôlé slide par slide.',
    promesse:
      'Le processus de carrousels de Reflex IA : chaque slide est générée en entier par un modèle d\'image, vérifiée à l\'œil, puis les vrais logos sont collés. Format 4:5, PDF pour LinkedIn.',
    couleur: 'var(--orange)',
    prix: 197,
    lancer: [
      { titre: "Prépare l'environnement", texte: "Copie le kit, installe Pillow, NumPy et OpenCV, connecte ElevenLabs à Claude Code." },
      { titre: "Donne l'article source", texte: "Il écrit la position et le storyboard avant la première image, puis génère une slide par nœud.", cmd: "Fais un carrousel depuis [article] avec SKILL_CAROUSEL_FACTORY_V3" },
      { titre: "Relis chaque slide, exporte", texte: "Une faute de texte ou un logo déformé : tu régénères. Puis les logos réels sont collés et le PDF est créé." },
    ],
    entree: 'Un article',
    sortie: 'Carrousel + PDF',
    points: ['Slides entières générées par l\'IA', 'Environ 0,051 € la slide', 'Vrais logos collés par chroma-key'],
    etapes: [
      {
        titre: 'Position et storyboard',
        texte: 'Avant toute image : la thèse, les verdicts, la pépite. Puis 8 à 11 slides, le texte exact, 25 mots maximum par slide, un message par slide.',
        livre: 'positions.md + storyboard',
      },
      {
        titre: 'Direction artistique',
        texte: 'Un archétype, une dominante de couleur, un format d\'illustration par message. Un registre garde la trace des suites déjà utilisées pour ne pas se répéter.',
        livre: 'registre.json mis à jour',
      },
      {
        titre: 'Génération',
        texte: 'Un flow, un nœud par slide, le modèle gpt-image-2.5-sunburst via ElevenLabs, en 4:5. Une génération par slide.',
        livre: 'Slides brutes',
      },
      {
        titre: 'Contrôle visuel',
        texte: 'Chaque slide est relue : une faute de texte, un chiffre faux ou un logo déformé et elle est régénérée ou corrigée localement.',
        livre: 'Slides validées',
      },
      {
        titre: 'Logos et export',
        texte: 'Les vrais logos sont collés sur des carrés repères par un script, puis export PNG pour Instagram et PDF pour LinkedIn.',
        livre: 'PNG + PDF',
      },
    ],
    livrables: [
      { nom: 'SKILL_CAROUSEL_FACTORY_V3', detail: 'Le processus complet, avec bible de style et formats d\'illustration par message.' },
      { nom: 'SKILL_DIRECTION_ARTISTIQUE', detail: 'Le brief créatif à écrire avant les slides.' },
      { nom: 'Les scripts', detail: 'carousel-compose (logos, PNG, PDF), carousel-fixtext, carousel-upscale.' },
      { nom: 'L\'étude des modèles d\'image', detail: 'Ce qu\'on a comparé avant de choisir, et le journal des 6 carrousels.' },
      { nom: 'Visuels de référence', detail: 'Les modèles de rendu visés.' },
    ],
    preuves: [
      { valeur: '6', label: 'carrousels produits avec ce processus' },
      { valeur: '62', label: 'slides générées et contrôlées' },
      { valeur: '4,94 €', label: 'dépensés en images sur octobre 2026' },
    ],
    prerequis: ['Claude Code', 'Un compte ElevenLabs (forfait de crédits)', 'Python avec Pillow, NumPy et OpenCV'],
    pourQui: ['Tu publies des carrousels et tu veux des visuels qui ressemblent à du design, pas à un gabarit', 'Tu acceptes de relire chaque slide'],
    pasPourQui: ['Tu veux un export sans contrôle : le texte généré par image peut contenir des fautes', 'Tu veux 100 carrousels par jour : le contrôle est manuel'],
    limites: [
      'Le texte est produit par le modèle d\'image : il est vérifié slide par slide, et parfois régénéré. Le texte juste du premier coup n\'est pas garanti.',
      'Les logos sont collés après coup, parce que le modèle les déforme.',
      'Le coût est en crédits ElevenLabs : 25 000 crédits pour 5 €, soit environ 0,0002 € le crédit. Vérifie ton tarif en vigueur.',
    ],
    faq: [
      { q: 'Pourquoi pas du HTML ?', r: 'On l\'a fait (version 2 du skill, gardée dans le kit). Le rendu restait plat. Les slides entières d\'un modèle d\'image ont la lumière et les ombres des modèles qu\'on visait.' },
      { q: '0,56 €, c\'est garanti ?', r: 'C\'est le coût de nos 11 slides générées en une fois : 2 814 crédits. Chaque régénération ajoute des crédits.' },
    ],
  },
  {
    slug: 'video-factory',
    titreVente: "Chaque test, aussi en vidéo courte, voix off et sous-titres compris.",
    douleurs: ["Faire une vidéo prend plus de temps que le contenu qu'elle illustre.", "Tu as des démos à raconter et pas de temps pour les monter.", "Tes posts sont écrits, tes vidéos n'existent pas."],
    bonus: [
      { nom: "Ta mise à jour à la sortie", detail: "Tu reçois le kit final sans repayer." },
      { nom: "Le tarif de précommande, garanti", detail: "Le prix reste celui d'aujourd'hui, même s'il monte à la sortie." },
      { nom: "Les premières vidéos produites", detail: "Dès qu'elles existent, tu les vois avant tout le monde." },
    ],
    categorie: 'diffuser',
    motif: 'video',
    statut: 'bientot',
    nom: 'Vidéo Factory',
    tag: 'Vidéos courtes',
    accroche: 'Une vidéo courte avec voix off et sous-titres, tirée d\'un article ou d\'un test.',
    promesse:
      'Le prochain maillon de la chaîne : le même contenu, en vidéo verticale ou horizontale. Script depuis ta fiche, voix off générée, animation composée, sous-titres, export aux formats des réseaux.',
    couleur: 'var(--yellow)',
    prix: 197,
    lancer: [
      { titre: 'Pars de ta fiche', texte: 'La fiche de test ou la fiche d\'atomes de la Content Factory sert de scénario. Rien n\'est ajouté à ce qu\'elle contient.' },
      { titre: 'Écris le script et génère la voix', texte: 'Un message par vidéo, la voix off générée avec ElevenLabs, le résultat dans les deux premières secondes.' },
      { titre: 'Compose, sous-titre, exporte', texte: 'Animation en HTML, sous-titres, puis export en 9:16 et 16:9.' },
    ],
    entree: 'Une fiche de test',
    sortie: 'Vidéo courte',
    points: ['Voix off ElevenLabs, sous-titres inclus', 'Formats vertical et horizontal', 'Branché sur la Content Factory'],
    etapes: [
      { titre: 'Le script', texte: 'Depuis la fiche de test ou la fiche d\'atomes : une démo, son « mais », un verdict. 25 à 45 secondes, un seul message.', livre: 'script.md' },
      { titre: 'La voix off', texte: 'La voix est générée avec le connecteur ElevenLabs déjà utilisé pour les carrousels, puis relue à l\'oreille.', livre: 'voix.mp3' },
      { titre: 'L\'animation', texte: 'Les écrans, les chiffres et les captures sont composés en animation HTML, plan par plan, au rythme de la voix.', livre: 'Composition animée' },
      { titre: 'Les sous-titres', texte: 'Sous-titres calés sur la voix, lisibles sans le son.', livre: 'Sous-titres incrustés' },
      { titre: 'L\'export', texte: 'Un même montage en 9:16 pour TikTok, Reels et Shorts, et en 16:9 pour YouTube et LinkedIn.', livre: 'MP4 par format' },
    ],
    livrables: [
      { nom: 'SKILL_VIDEO_FACTORY', detail: 'Le processus : script, voix, animation, sous-titres, export.' },
      { nom: 'Modèles de script', detail: 'Un squelette hook, preuve, mais, règle, adapté à la vidéo courte.' },
      { nom: 'Gabarits d\'animation', detail: 'Des compositions HTML prêtes à remplir : écran, chiffre clé, verdict.' },
      { nom: 'Le branchement Content Factory', detail: 'La fiche de test alimente aussi les vidéos, pas seulement les posts.' },
    ],
    preuves: [],
    prerequis: ['Claude Code', 'Un compte ElevenLabs', 'La Content Factory (la fiche de test est le point de départ)'],
    pourQui: ['Tu veux décliner chaque test en vidéo courte sans monter à la main', 'Tu as déjà des démos à raconter'],
    pasPourQui: ['Tu cherches un avatar qui parle à l\'écran : ce système fait de la voix off sur écran'],
    limites: [
      'En préparation. Le plan de la Content Factory prévoit la vidéo comme prochaine étape, et ce kit n\'a pas encore produit de vidéo publiée de bout en bout.',
      'Je daterai la sortie quand les premières vidéos auront tourné. Précommander ne te donne aucun fichier avant.',
      'Les voix générées se relisent : un nom propre mal prononcé se corrige à la main.',
    ],
    faq: [
      { q: 'Pourquoi le vendre avant qu\'il soit prêt ?', r: 'Pour que la maquette montre la chaîne complète. Dans la version finale, il ne sera vendu qu\'une fois testé de bout en bout.' },
      { q: 'Il remplace un monteur ?', r: 'Il remplace le montage de vidéos courtes sur écran avec voix off. Pas un tournage ni un montage créatif.' },
    ],
  },
  {
    slug: 'agent-reflexia',
    titreVente: "Un agent de contenu avec une identité et une méthode, pas une page blanche.",
    douleurs: ["Ton agent répond bien, mais n'a ni identité ni méthode.", "Tu repars de zéro à chaque session.", "Tu ne sais pas quels skills écrire en premier."],
    bonus: [
      { nom: "La fiche de position (modèle)", detail: "Pour écrire ta thèse avant de produire quoi que ce soit." },
      { nom: "Le plan de la Content Factory", detail: "Les décisions de cible, de voix et de positionnement, avec leur raisonnement." },
      { nom: "L'analyse de voix", detail: "Ce qui fait la voix de Reflex IA, trait par trait." },
    ],
    categorie: 'faire-tourner',
    motif: 'agent',
    nom: 'Agent REFLEX\'IA',
    tag: 'Agent complet',
    accroche: 'Un agent de contenu clé en main : identité, 6 skills, 5 templates et sa bibliothèque d\'accroches.',
    promesse:
      'Le fichier maître qui donne une identité et une méthode à ton agent : valeurs, posture, skills de veille à analyse, templates, bibliothèques réutilisables et guides pratiques.',
    couleur: 'var(--blue)',
    prix: 97,
    lancer: [
      { titre: "Copie le dossier AGENT", texte: "Le fichier maître, les skills, les templates, les bibliothèques et les guides." },
      { titre: "Remplace l'identité", texte: "Écris ta raison d'être, tes valeurs et ta posture dans le fichier maître. Le guide de démarrage rapide t'y aide." },
      { titre: "Lance l'agent", texte: "Le fichier maître le dit lui-même : lire, charger les skills, exécuter.", cmd: "Lis AGENT_REFLEXIA_MASTER.md, charge les skills et exécute le planning de la semaine" },
    ],
    entree: 'Ton positionnement',
    sortie: 'Agent configuré',
    points: ['6 skills de la veille à l\'analyse', '5 templates prêts à remplir', '5 bibliothèques réutilisables'],
    etapes: [
      {
        titre: 'Identité de l\'agent',
        texte: 'Un fichier maître définit qui parle : raison d\'être, six valeurs, posture. L\'agent sait ce qu\'il défend avant d\'écrire.',
        livre: 'AGENT_MASTER',
      },
      {
        titre: 'Veille et planification',
        texte: 'Deux skills pour trouver les sujets et les planifier : recherche, puis calendrier et priorités.',
        livre: 'Skills 01 et 02',
      },
      {
        titre: 'Production et SEO',
        texte: 'Deux skills pour produire le contenu à partir de templates, puis l\'optimiser pour la recherche.',
        livre: 'Skills 03 et 04',
      },
      {
        titre: 'Publication et analyse',
        texte: 'Deux skills pour publier, puis mesurer et ajuster avec un rapport hebdomadaire.',
        livre: 'Skills 05 et 06',
      },
      {
        titre: 'Bibliothèques et guides',
        texte: 'Accroches, appels à l\'action, analogies, hashtags, formulations signature, plus un guide de démarrage rapide, un planning hebdo, des procédures et un glossaire.',
        livre: 'Knowledge-base + opérations',
      },
    ],
    livrables: [
      { nom: 'AGENT_REFLEXIA_MASTER', detail: 'Le fichier maître : identité, valeurs, vue d\'ensemble.' },
      { nom: '6 skills opérationnels', detail: 'Veille, planification, production, SEO, publication, analyse.' },
      { nom: '5 templates', detail: 'Article, thread X, post LinkedIn, rapport hebdo, brief visuel.' },
      { nom: '5 bibliothèques', detail: 'Accroches, appels à l\'action, analogies, hashtags, formulations.' },
      { nom: '4 guides d\'opérations', detail: 'Démarrage rapide, planning hebdo, procédures, glossaire.' },
    ],
    preuves: [
      { valeur: '6', label: 'skills opérationnels' },
      { valeur: '5', label: 'templates' },
      { valeur: '5', label: 'bibliothèques réutilisables' },
    ],
    prerequis: ['Claude Code ou un autre agent qui lit des fichiers Markdown', 'Un positionnement à écrire (le kit t\'aide à le formuler)'],
    pourQui: ['Tu démarres un agent de contenu et tu veux une structure plutôt qu\'une page blanche', 'Tu veux comprendre comment s\'organisent des skills entre eux'],
    pasPourQui: ['Tu veux un agent qui tourne sans que tu aies à définir ton positionnement', 'Tu cherches l\'usine complète de production : voir le pack complet'],
    limites: [
      'C\'est un framework de fichiers, pas un logiciel. Il donne une méthode à ton agent, il ne le branche pas à tes comptes.',
      'L\'identité fournie est celle de Reflex IA : à remplacer par la tienne.',
    ],
    faq: [
      { q: 'Ça remplace la Blog Factory ?', r: 'Non. L\'agent est le cadre (identité, planning, templates). Les factories sont des chaînes de production précises qui s\'y branchent.' },
      { q: 'Il faut Claude Code ?', r: 'C\'est fait pour, mais les fichiers sont du Markdown : un autre agent capable de les lire peut les utiliser.' },
    ],
  },
  {
    slug: 'pilote-automatique',
    titreVente: "Un site qui publie tout seul, et un build qui refuse ce qui est cassé.",
    douleurs: ["Tu dois penser à publier chaque jour.", "Un cron qui plante publie un site cassé.", "Tu ne sais plus ce qui a été produit hier."],
    bonus: [
      { nom: "Retour d'expérience : indexation SEO", detail: "L'incident d'indexation, ce qui l'a causé et la règle ajoutée." },
      { nom: "Retour d'expérience : titres et navigation", detail: "L'audit des titres et de la navigation, avec les corrections." },
      { nom: "Le flux de publication réseaux", detail: "Statuts, base de suivi et scan des contenus validés." },
    ],
    categorie: 'faire-tourner',
    motif: 'horloge',
    nom: 'Pilote automatique',
    tag: 'Automatisation',
    accroche: 'Les crons et les garde-fous de build qui font publier un site sans toi, sans qu\'il casse.',
    promesse:
      'Ce qui fait tourner Reflex IA au quotidien : des tâches planifiées qui produisent, un journal de production, et des contrôles de build qui bloquent un push défectueux.',
    couleur: 'var(--brown)',
    prix: 97,
    lancer: [
      { titre: "Copie les crons et les scripts", texte: "Les prompts de cron, le journal de production, les scripts de build et le modèle de CLAUDE.md." },
      { titre: "Branche les garde-fous sur le build", texte: "Un lien mort, un champ manquant ou un doublon bloque le push.", cmd: "npm run build" },
      { titre: "Planifie, ou lance à la main", texte: "Pour un lancement manuel : lis le fichier de cron et exécute les phases décrites." },
    ],
    entree: 'Une file de sujets',
    sortie: 'Site à jour',
    points: ['Prompts de cron autonomes', 'Build qui refuse les liens morts et les doublons', 'Journal de production et mémoire de session'],
    etapes: [
      {
        titre: 'La file de sujets',
        texte: 'Un tableau de sujets à faire, des exclusions permanentes, et une file de comparatifs à publier dans l\'ordre.',
        livre: 'CSV de sujets + file',
      },
      {
        titre: 'Le cron',
        texte: 'Un prompt autonome, sans supervision et sans mémoire des sessions précédentes : tout ce dont il a besoin est dans des fichiers qu\'il lit en premier.',
        livre: 'Prompts de cron',
      },
      {
        titre: 'Les garde-fous',
        texte: 'Le build vérifie les liens internes, les routes inventées, les champs obligatoires, la longueur des titres et les doublons d\'outils. Une erreur bloque le push.',
        livre: 'Scripts de build',
      },
      {
        titre: 'Le journal',
        texte: 'Chaque run écrit ce qu\'il a produit dans un journal de production et dans un fichier de session. La prochaine session sait où reprendre.',
        livre: 'production_log + SESSIONS',
      },
      {
        titre: 'Le fichier de contexte',
        texte: 'Un CLAUDE.md qui porte les règles absolues, avec la date et la cause de chaque règle. Chaque erreur coûteuse devient une règle écrite.',
        livre: 'CLAUDE.md',
      },
    ],
    livrables: [
      { nom: 'Prompts de cron', detail: 'Blog (2 par jour) et comparatif (1 par jour), avec leurs étapes de publication.' },
      { nom: 'Scripts de build', detail: 'check-internal-links, index de recherche, correctif de sitemap.' },
      { nom: 'Journal et sessions', detail: 'Le modèle de production_log et la convention SESSIONS/.' },
      { nom: 'Modèle de CLAUDE.md', detail: 'Un fichier de contexte avec la structure des règles absolues.' },
    ],
    preuves: [
      { valeur: '3', label: 'publications par jour en cron (2 articles + 1 comparatif)' },
      { valeur: '16', label: 'sessions journalisées dans SESSIONS/' },
    ],
    prerequis: ['Claude Code avec accès aux tâches planifiées', 'Un dépôt Git et un hébergement qui déploie au push', 'Node.js'],
    pourQui: ['Tu as déjà un système de production et tu veux le faire tourner seul', 'Tu veux des garde-fous plutôt que des relectures'],
    pasPourQui: ['Tu n\'as pas encore de production à automatiser : commence par une factory', 'Tu veux laisser tourner sans jamais regarder le journal'],
    limites: [
      'Un cron autonome se trompe : c\'est pour ça que le build bloque. Les garde-fous attrapent les erreurs de structure, pas les erreurs de jugement.',
      'Les règles livrées sont celles de Reflex IA. Les tiennes naîtront de tes propres erreurs, le kit te donne le mécanisme.',
    ],
    faq: [
      { q: 'Où ça tourne ?', r: 'Dans Claude Code (sessions cloud planifiées) ou en local. Le déploiement dépend de ton hébergeur : chez nous, Cloudflare Pages au push.' },
      { q: 'Que se passe-t-il si le cron plante ?', r: 'Le build échoue et rien n\'est publié. Le journal garde la trace de ce qui s\'est passé.' },
    ],
  },
];

export const pack: Systeme = {
  slug: 'usine-complete',
    titreVente: "Toute l'usine de Reflex IA, dans l'ordre où je la monterais.",
    douleurs: [],
    bonus: [
      { nom: "Les bonus de chaque système", detail: "Tous les bonus des pages individuelles, inclus." },
      { nom: "L'ordre de montage commenté", detail: "Quoi installer d'abord, quoi attendre, quoi ne pas toucher." },
      { nom: "Les mises à jour", detail: "Chaque évolution des systèmes, sans repayer." },
    ],
  categorie: 'pack',
  motif: 'pack',
  nom: 'L\'usine complète',
  tag: 'Pack complet',
  accroche: 'Toutes les factories et leur ordre de montage, en un seul achat.',
  promesse:
    'Tout ce qui fait tourner Reflex IA : des articles, des comparatifs, des posts, des carrousels, des vidéos, un agent et le pilote automatique qui les enchaîne.',
  couleur: 'var(--ink)',
  prix: 497,
  lancer: [
    { titre: 'Pose le cadre', texte: 'Copie le dossier de l\'agent et écris ton identité. Tout le reste s\'y appuie.' },
    { titre: 'Monte les factories une à une', texte: 'Blog et comparatifs d\'abord, puis posts et carrousels, la vidéo à sa sortie. Un premier run à chaque étape avant de passer à la suivante.' },
    { titre: 'Branche le pilote automatique', texte: 'Quand chaque factory tourne à la main, planifie les crons et laisse les garde-fous du build faire le tri.' },
  ],
  entree: 'Ton positionnement',
  sortie: 'Ton usine',
  points: ['Tous les systèmes, vidéo comprise à sa sortie', 'Un ordre de montage conseillé', 'Moins cher que chaque système séparé'],
  etapes: [],
  livrables: [],
  preuves: [],
  prerequis: [],
  pourQui: ['Tu veux monter toute la chaîne, pas un seul maillon'],
  pasPourQui: [],
  limites: [],
  faq: [],
  inclus: systemes.map((s) => s.slug),
};

export const categories: { id: CategorieId; titre: string; sous: string }[] = [
  { id: 'produire', titre: 'Produire', sous: 'Les contenus longs, ceux qui ramènent du trafic.' },
  { id: 'diffuser', titre: 'Diffuser', sous: 'Chaque contenu devient posts, carrousels et vidéos.' },
  { id: 'faire-tourner', titre: 'Faire tourner', sous: 'Le cadre et l\'automatisation qui les enchaînent.' },
];

export const tous: Systeme[] = [...systemes, pack];

export const parSlug = (slug: string): Systeme | undefined => tous.find((s) => s.slug === slug);

export const euro = (n: number): string => `${n} €`;

export const totalSepare = systemes.reduce((t, s) => t + s.prix, 0);

export const garantie = {
  titre: 'Garantie 14 jours',
  texte: 'Si le kit ne démarre pas chez toi après avoir suivi le tutoriel, tu m\'écris et je te rembourse.',
};

export const reassurance = ['Paiement unique', 'Garantie 14 jours', 'Mises à jour incluses', 'Prêt à l\'emploi'];

export const faqCommune = [
  { q: 'Quel niveau technique faut-il ?', r: 'Savoir copier des fichiers dans un dossier et ouvrir Claude Code. Le tutoriel te donne les phrases exactes à lui dire.' },
  { q: 'Je reçois quoi, et comment ?', r: 'Après le paiement, un e-mail avec le lien de téléchargement : les fichiers, la vidéo et les slides. Rien à installer en plus que Claude Code.' },
  { q: 'Et si ça ne marche pas chez moi ?', r: 'Tu es couvert par la garantie 14 jours : tu m\'écris, je te rembourse.' },
  { q: 'Les mises à jour sont incluses ?', r: 'Oui. Quand un système change, tu reçois la nouvelle version sans repayer.' },
];
