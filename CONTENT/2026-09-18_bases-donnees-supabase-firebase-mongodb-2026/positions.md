# Fiche de position — Bases de données
Statut : position proposée par Claude, lecture de sources compilées (atomes.md), **à valider ou renverser par Hari**.

## Thèse
Pour une première app, commencez par Supabase en gratuit. Ne choisissez pas une base sur sa puissance : choisissez sur la façon dont elle facture.

## Ça vaut la peine ?
| Outil | Verdict | Raison |
|---|---|---|
| Supabase | **Oui, par défaut** | Postgres, authentification, stockage et temps réel dans un seul outil ; choix par défaut des builders IA (A3). |
| Firebase | **Oui pour mobile et temps réel**, facture surveillée | Facturation à l'opération, pics de coûts signalés (A8). |
| MongoDB Atlas | **Sous condition** : données sans structure fixe ou très volumineuses | Stockage et calcul liés, un témoignage à 3 000 $ par mois (A5, A9). |
| Baserow | **Oui, pour sortir d'un tableur no-code** | Dès 5 $ par mois contre environ 20 $ chez Airtable, open source (A6, A7). |
| Neon | **Pas comme seule brique** | Jeune, coupures documentées, pas d'authentification native (A10). |
| Xano | **Prudence** | Grille tarifaire changée plusieurs fois (A10). |

## Vrais cas d'usage
| Profil | Outil | Gain |
|---|---|---|
| Dev indé, vibe coder | Supabase | Productivité : base et API prêtes, branchées aux builders IA. |
| Startup mobile-first | Firebase | Temps : SDK mobiles matures, synchro temps réel. |
| Créateur solo, petit budget | Baserow | Coût et contrôle : open source, auto-hébergeable. |

## Vrais red flags
- Une base qui lie stockage et calcul (MongoDB Atlas).
- La facturation à l'opération qui échappe à toute prévision (Firebase).
- Une plateforme jeune sans authentification, avec des coupures (Neon).

## Pépites
- **Baserow** : peu citée, migration depuis Airtable en moins de 30 minutes selon des utilisateurs Capterra.

## Règle à retenir
Lire comment la base facture avant de lire ce qu'elle sait faire.
