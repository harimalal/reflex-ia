# Fiche de position — Combien coûte OpenClaw ?
Statut : position proposée par Claude, lecture de sources compilées (atomes.md), **à valider ou renverser par Hari**. Règle de décision : prêt-à-l'emploi d'abord, automatisation ensuite, sur-mesure seulement si la preuve le justifie.

## Thèse
OpenClaw est gratuit, la facture ne l'est pas : elle dépend d'un réglage que presque personne ne touche. Avant de changer de modèle, réduisez le contexte ; avant de brancher quoi que ce soit, plafonnez la dépense.

## Ça vaut la peine ?
| Outil | Verdict | Raison (fait qui étaye) |
|---|---|---|
| OpenClaw | **Oui, avec un modèle économique et les bons réglages** | Budget visé 6 à 13 $ par mois (A6) ; 200 à 260 $ avec modèle premium et réglages par défaut (A2). |
| Manus | **Oui si zéro serveur à gérer** | Alternative prête à l'emploi (verdict de l'article). |
| Hermes Agent | **À tester après avoir réglé le heartbeat**, en --dry-run | Environ 256 500 étoiles, MIT (A13). |

## Vrais cas d'usage
| Profil | Outil | Gain |
|---|---|---|
| Indépendant à l'aise avec un terminal | OpenClaw + VPS + modèle économique | Coût maîtrisé. |
| Entrepreneur sans serveur | Manus | Temps : rien à installer. |
| Déjà sur OpenClaw, facture qui monte | Heartbeat réglé, puis Hermes | Qualité de la dépense : contexte allégé. |

## Vrais red flags
- Modèle premium + réglages par défaut (A2).
- Aucun plafond de dépense chez le fournisseur d'API ; une boucle de 900 appels signalée (A14).
- Skills malveillantes : 341 sur 2 857 auditées sur ClawHub (A12).
- Hébergement à 4 $ qui passe à 10-12 $ au renouvellement.
- Des guides de coût écrits par des hébergeurs ou des vendeurs d'API (A11).

## Pépites
- **isolatedSession + lightContext** : un réveil passe d'environ 100 000 tokens à quelques milliers (A7). Le contexte envoyé à chaque réveil pèse plus que le choix du modèle.

## Règle à retenir
Fixer la limite de dépense chez le fournisseur d'API avant de brancher quoi que ce soit sur ses messageries.
