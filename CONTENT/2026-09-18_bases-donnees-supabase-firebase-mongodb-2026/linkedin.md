# LinkedIn — Bases de données

### LI-1 · position
```post
Pour une première app, commencez par Supabase en gratuit. Ne choisissez pas une base sur sa puissance.

Ma position, après avoir compilé 8 bases de données : la puissance est rarement le problème d'un projet qui démarre. La facture, si. Choisissez sur la façon dont l'outil compte, pas sur ce qu'il sait faire.

Mon verdict :
– Supabase : oui. Postgres, authentification, stockage et temps réel dans un seul outil. C'est le choix par défaut des builders IA.
– Firebase : oui pour le mobile et le temps réel, en surveillant la facturation à l'opération.
– MongoDB Atlas : seulement si vos données sont sans structure fixe, ou très volumineuses.
– Baserow : ma pépite si vous sortez d'un tableur no-code. Open source, auto-hébergeable.

Le vrai red flag : une base qui lie stockage et calcul. Un utilisateur G2 rapporte 3 000 $ par mois sur MongoDB Atlas pour un usage qu'un petit cluster aurait dû couvrir. Neon, jeune et sans authentification, ne se prend pas comme seule brique.

La règle : lire comment la base facture avant de lire ce qu'elle sait faire.

Position construite sur des sources compilées (G2, Capterra, pages officielles). Les 3 000 $ viennent d'un seul témoignage. Pas testée par moi sur un projet.

#Supabase #NoCode
```
```comment
Les 8 bases comparées, avec la pépite et les red flags : https://reflexi-ai.com/blog/bases-donnees-supabase-firebase-mongodb-2026/
```
