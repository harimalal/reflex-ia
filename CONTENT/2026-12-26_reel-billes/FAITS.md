# FAITS — n°37 « Les billes »
Relevé du **26/12/2026**. Les sites make.com, zapier.com et n8n.io sont bloqués par le réseau de la session : les pages officielles ont été lues **à travers les résultats de recherche**, pas ouvertes. **À ouvrir une fois à la main avant publication** (3 pages, 2 minutes).

## 1. La règle
**1 bille = 1 automatisation complète payée par 1 dollar.** Même scénario partout : un formulaire est reçu (déclencheur) → la réponse est **rangée** dans un tableau → **confirmée** par mail → **annoncée** à l'équipe. Soit **1 déclencheur + 3 actions**.
Calcul : `(unités du mois ÷ unités par scénario) ÷ prix du mois`. On tronque, on n'arrondit jamais vers le haut. Aucun outil ne vend « 1 dollar » : c'est une part du forfait.

## 2. Ce que chacun compte
| Outil | Compte | Le déclencheur ? | Ce scénario coûte | Source |
|---|---|---|---|---|
| Zapier | chaque action réussie (« tâche ») | jamais compté, l'interrogation périodique non plus | **3 tâches** | help.zapier.com, art. 8496196837261 « How is task usage measured in Zapier? » ; zapier.com/pricing |
| Make | chaque module exécuté (« crédit ») | **compté** : 1 crédit à chaque lancement, même s'il ne trouve rien | **4 crédits** | help.make.com/how-features-use-credits |
| n8n Cloud | une exécution entière, quel que soit le nombre d'étapes | inclus ; une interrogation vide ne compte pas | **1 exécution** | docs.n8n.io « Understand executions » ; n8n.io/pricing |
| n8n installé chez toi | rien (édition communautaire) | – | **0** ; on paie le serveur | article du site ; docs n8n |

Hypothèse favorable à Make : formulaire à **déclenchement instantané** (webhook). Avec une vérification toutes les 15 minutes, Make dépenserait ≈ 2 880 crédits par mois rien qu'à regarder (4 × 24 × 30).

## 3. Les prix (forfait payé à l'année, plus petit palier payant)
| Offre | Prix | Quantité | Sources concordantes |
|---|---|---|---|
| Zapier Professional | **19,99 $/mois** (29,99 $ au mois) | 750 tâches | zapier.com/pricing ; zapier.com/blog/zapier-pricing ; pricingsaas.com (relevé de décembre 2026) ; article du site |
| Make Core | **12 $/mois** (16 $ au mois) | 10 000 crédits | zapier.com/blog/make-com-pricing (11/11/2026) ; pricingsaas.com, suivi de la page de Make du 21/12/2026 (11 → 12 $) ; plusieurs guides d'octobre à décembre 2026 dont un daté du 12/12/2026 |
| n8n Cloud Starter | **20 €/mois** (24 € au mois) | 2 500 exécutions | n8n.io/plans ; relevé de juillet 2026 ; article du site |
| Serveur pour n8n chez toi | ≈ 6 €/mois HT (Hetzner CX23, 5,49 € + 0,50 € d'IPv4) | pas de compteur d'exécutions | betterstack.com ; article du site (4 à 12 €) |

**Alerte : l'article du site est périmé sur Make.** Il annonce 9 $ ; le prix est monté. À 9 $, on aurait affiché 277 billes : faux aujourd'hui. L'article et ses copies sont à corriger (hors de mon dossier, non touché).
Change : **1 € = 1,0704 $**, taux de référence BCE du 18/12/2026 (Banca d'Italia). 20 € = 21,41 $.

## 4. Les nombres affichés
| Outil | Calcul | Exact | **Billes lâchées** |
|---|---|---|---|
| Zapier | 750 ÷ 3 = 250 par mois ; ÷ 19,99 | 12,51 | **12** |
| n8n Cloud | 2 500 par mois ; ÷ 21,41 | 116,78 | **116** |
| Make | 10 000 ÷ 4 = 2 500 par mois ; ÷ 12 | 208,33 | **208** |
| n8n chez toi | aucun compteur | – | on n'affiche **aucun nombre** : « SANS COMPTEUR ». 1 200 billes lâchées, pour l’image |

Le compteur à l'écran lit la simulation : il compte les billes réellement entrées dans le bocal. Vérifié : 12, 116 et 208 y finissent toutes.

## 5. Robustesse
- **Payé au mois** : Zapier 8, n8n 97, Make 156. Même ordre.
- **n8n facturé 20 $ hors zone euro** : 125 au lieu de 116. Même ordre.
- **Chaîne plus longue** : l'ordre change. À 6 actions, Make 119 et n8n 116. **À partir de 7 actions, n8n Cloud passe devant** (Make 104). À 10 actions : Zapier 3, Make 75, n8n 116. D'où, dans la ressource : Make pour les chaînes courtes, n8n pour les longues.
- **Offres gratuites**, non montrées dans le reel, dites dans la ressource et la légende : Zapier 100 tâches (Zaps à 2 étapes, donc ce scénario n'y tient pas), Make 1 000 crédits, soit 250 scénarios par mois pour 0 $.

## 6. Les phrases à défendre
- « Plus de compteur » : vrai pour l'édition communautaire installée chez soi. La limite devient la puissance du serveur.
- « Le serveur se paie » : ≈ 6 €/mois ci-dessus.
- « Quand ça déborde, c'est toi qui ramasses » : installation, mises à jour et pannes à ta charge (article du site : « maintenance à votre charge »). L'estimation « 2 à 5 h par mois » n'a que l'article pour source : **non utilisée**.
- « Pressé ? Zapier » : outil le plus rapide à prendre en main selon l'article. C'est un avis, pas une mesure.
