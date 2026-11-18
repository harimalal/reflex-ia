# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de prospection : de la demande entrante au rendez-vous, avec des sous-agents, un score chaud, tiède ou froid, des relances et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. N’utilise que des informations publiques ; aucun mail ne part sans moi.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour la recherche sur les sociétés, utilise la recherche et la lecture de pages intégrées. Explique-moi comment créer dans Gmail un label « prospects » et un filtre pour les demandes du formulaire et les e-mails entrants. Teste chaque connexion : lis 3 mails du label, une page Notion et mes disponibilités de la semaine.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Leads : société, contact, source (mail, formulaire, déposé), besoin, budget, délai, site, score (chaud, tiède, froid), justification, statut (nouveau, qualifié, réponse prête, envoyé, relancé, RDV, gagné, perdu, archivé), prochaine relance
• Récaps : semaine, leads reçus, scores, RDV obtenus, règles proposées


ÉTAPE 3 · HARNAIS
Pose-moi 6 questions : mon offre et mes tarifs indicatifs, ma cible idéale, ce qui rend un lead chaud, tiède ou froid (adéquation, budget, urgence), mon ton, mes créneaux de rendez-vous, ce que je ne promets jamais. Puis écris CLAUDE.md (offre, cible, critères de score, 3 modèles de réponse chaud, tiède, froid, garde-fous : jamais de prix ni de délai non validé, jamais d’envoi) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• qualificateur (haiku) : lit un nouveau message du label « prospects » ou un contact que je dépose, en tire société, besoin, budget et délai, crée la fiche dans Leads. Outils : Gmail (lecture), Notion.

• enrichisseur (haiku) : cherche sur le web public l’activité, la taille et le site de la société, complète la fiche en citant la source. Outils : recherche et lecture de pages, Notion.

• scoreur (sonnet) : note le lead chaud, tiède ou froid selon les critères du harnais et justifie en une phrase. Outils : Notion.

• redacteur (sonnet) : rédige la réponse selon le score (3 modèles) et la dépose en brouillon Gmail. Outils : Gmail (brouillons), Notion.

• planificateur (haiku) : chaud : propose 3 créneaux selon mon Agenda ; tiède : crée les rappels de relance à J+3 et J+7, 2 au maximum, après mon accord. Outils : Agenda, Notion.

• relecteur (sonnet) : vérifie ton, faits sourcés et absence de promesse de prix ou de délai non validée. Lecture seule.

• analyste (opus) : chaque vendredi, compare scores et résultats (RDV, gagné, perdu, sans réponse), propose 3 règles de scoring et écrit le récap. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail ni de contacter un lead.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Un message arrive (ou je dépose un contact) : qualificateur crée la fiche, enrichisseur la complète.
2. scoreur note le lead : chaud, tiède ou froid.
3. redacteur écrit la réponse du bon modèle ; planificateur propose 3 créneaux (chaud) ou prépare les relances J+3 et J+7 (tiède). Froid : réponse polie, statut archivé.
4. relecteur contrôle : non conforme, retour au rédacteur, 2 tours maximum.
5. JE VALIDE puis J’ENVOIE moi-même depuis Gmail (ou je commente et on retourne en 3).
6. Si le lead répond, il repart à l’étape 1 et la fiche est mise à jour ; sinon les relances s’arrêtent après 2 tentatives.


ÉTAPE 6 · BOUCLE
Chaque vendredi, je mets à jour les statuts (RDV, gagné, perdu) ; analyste propose 3 règles de scoring et écrit le récap ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le tri des nouveaux messages (à la demande ou /loop) et l’analyse du vendredi. Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec 3 faux leads (un chaud, un tiède, un froid), montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un mail. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.
