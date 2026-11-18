# Prompt à coller dans Claude Code : Système IA tri des candidats (3 parties)

## Partie 1/3

```
Tu es mon chef d’orchestre. Mets en place mon système IA de tri de candidatures : il traite toute la pile de CV d’un coup, avec le même processus du premier au dernier, et rend un dashboard Notion ; de la pile de CV reçus à une shortlist argumentée, avec un entonnoir (filtre éliminatoire, notation, contrôle des biais), des sous-agents, des décisions et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun e-mail ne part sans moi et aucun candidat n’est écarté sans moi : tu proposes, je décide.


ÉTAPE 1 · OUTILS GRATUITS
Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance claude mcp add --transport http notion https://mcp.notion.com/mcp puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Explique-moi comment créer le label Gmail « candidatures » où arrivent les CV en pièces jointes. Teste chaque connexion : lis 3 mails du label, lis une page Notion et mes événements de la semaine.


ÉTAPE 2 · NOTION
Crée 2 bases :
• Candidats : référence anonyme, poste, faits du CV, critères obligatoires (remplis ou non), note par critère avec la phrase du CV qui la justifie, décision (écarté, retenu), statut (reçu, noté, shortlist, entretien, refus envoyé)
• Postes : intitulé, critères obligatoires, critères souhaités et leur poids, date limite
Crée aussi une page « Dashboard » : les chiffres de l’entonnoir (CV reçus, écartés par motif, retenus, shortlist), la vue des candidats classée par score, et une liste « À traiter par moi » avec cases à cocher.


ÉTAPE 3 · HARNAIS ET GARDE-FOUS
Pose-moi 7 questions : l’intitulé du poste, les critères obligatoires, les critères souhaités et leur poids, ce qui est interdit de prendre en compte (âge, genre, origine, santé, situation familiale, photo, adresse), la taille de la shortlist, le ton de mes messages, mes modèles d’invitation et de refus. Puis écris CLAUDE.md (grille, règles : jamais d’envoi, jamais de décision seul, notes toujours justifiées par une phrase du CV, rien d’inventé) et learnings.md vide. Rappelle-moi que les données de candidats relèvent du RGPD : information des candidats et durée de conservation sont à cadrer par moi. Montre-moi les deux fichiers avant de les enregistrer.
```

## Partie 2/3

```
ÉTAPE 4 · SOUS-AGENTS (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)

• lecteur (haiku) : lit chaque CV du label, extrait les faits (expérience, formations, compétences), retire nom, photo, âge, adresse, crée la fiche anonyme dans Candidats. Outils : Gmail (lecture), Notion.

• filtre-eliminatoire (haiku) : vérifie un à un les critères obligatoires de la fiche de poste ; écarte seulement en proposant, avec le motif. Outils : Notion.

• evaluateur (sonnet) : note chaque critère souhaité et cite la phrase du CV qui justifie la note ; si rien ne la justifie, note « non démontré ». Outils : Notion.

• controleur-biais (sonnet) : relit chaque note et signale tout critère interdit qui aurait pesé ; renvoie à l’évaluateur (2 tours max). Lecture seule.

• synthetiseur (sonnet) : écrit une fiche d’une page par profil retenu (points forts, points à vérifier, questions d’entretien) et met à jour la page Dashboard : chiffres, liste classée, liste « À traiter par moi ». Outils : Notion.

• redacteur (haiku) : rédige, en brouillons Gmail, les invitations pour les profils que je choisis et les refus pour les écartés, après ma validation de la liste ; propose 3 créneaux d’entretien. Outils : Gmail (brouillons), Agenda, Notion.

• analyste (opus) : chaque mois, lit les retours d’entretien, repère les critères qui ont réellement compté, propose 3 ajustements de la grille. Outils : Notion.

Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un e-mail.
```

## Partie 3/3

```
ÉTAPE 5 · ORCHESTRATION
1. Tu traites TOUTE la pile du label d’un coup, avec exactement le même processus du premier au dernier CV : lecteur crée la fiche anonyme.
2. filtre-eliminatoire vérifie les critères obligatoires. Non rempli : proposé écarté, avec le motif.
3. evaluateur note, controleur-biais contrôle. Note insuffisante : proposé écarté, avec le motif.
4. Je relis la liste des écartés et leurs motifs : JE VALIDE OU JE RÉINTÈGRE. Aucun refus ne part sans cette validation.
5. synthetiseur écrit les fiches des profils retenus et met à jour le Dashboard (chiffres, liste classée, liste à traiter pour moi) ; JE CHOISIS qui inviter ; redacteur prépare invitations (avec créneaux) et refus en brouillons ; J’ENVOIE moi-même.


ÉTAPE 6 · BOUCLE
Chaque mois, analyste lit les retours d’entretien, propose 3 ajustements de la grille ; après mon accord, ils vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le traitement (à la demande ou /loop). Aucun envoi automatique.


ÉTAPE 7 · TEST
Fais un premier tour à blanc avec 5 faux CV : un qui remplit tout, un qui manque un critère obligatoire, un très bon mais atypique, un avec une photo et un âge, un incomplet. Montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un e-mail et qu’aucune note ne s’appuie sur un critère interdit. Termine par la liste de ce qui reste à régler.
```

Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).
Prompt non testé dans Claude Code.
