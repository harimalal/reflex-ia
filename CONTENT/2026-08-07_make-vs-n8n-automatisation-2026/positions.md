# Fiche de position — Make ou n8n
Statut : position proposée par Claude, lecture de sources compilées (atomes.md), **à valider ou renverser par Hari**. Règle de décision : prêt-à-l'emploi d'abord, automatisation ensuite, sur-mesure seulement si la preuve le justifie.

## Thèse
Commencez par Make. Passez à n8n le jour où quelqu'un peut le maintenir, ou quand vous construisez de vrais agents IA.

## Ça vaut la peine ?
| Outil | Verdict | Raison (fait qui étaye) |
|---|---|---|
| Make | **Oui pour démarrer**, si vous calculez vos crédits | Premier workflow en moins d'une heure, plan Free (A1, A3) ; piège des crédits (A2). |
| n8n self-hosted | **Oui avec une ressource technique** | Exécutions illimitées pour 5 à 7 € de serveur (A4) ; sinon des workflows qui tombent sans alerte (A9). |
| n8n Cloud | **Sous condition** : agents IA sans serveur à gérer | AI Agent avancé (A6), mais 24 € pour 2 500 exécutions (A5). |

## Vrais cas d'usage
| Profil | Outil | Gain |
|---|---|---|
| Freelance non technique | Make | Temps : en production le jour même. |
| Équipe avec un dev ou un ops | n8n self-hosted | Coût : volume illimité. |
| Données santé, RH, finance | n8n self-hosted en Europe | Qualité : données sous contrôle (A8). |
| Builder d'agents IA | n8n | Productivité : mémoire, outils, MCP dans un nœud (A6). |

## Vrais red flags
- Make sans calcul des crédits : modules × fréquence × 30 jours (A2).
- n8n self-hosted sans personne pour redémarrer un conteneur (A9).
- Croire Make « RGPD safe » pour des données sensibles (A8).

## Pépites
- **Le nœud HTTP de n8n** : n'importe quelle API, même maison (A6).

## Règle à retenir
Calculer ses crédits Make avant de payer ; ne pas auto-héberger sans quelqu'un pour maintenir.
