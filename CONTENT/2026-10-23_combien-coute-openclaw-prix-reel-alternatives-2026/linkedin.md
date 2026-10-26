# LinkedIn — Combien coûte OpenClaw ?
Visuel : le carrousel PDF `carrousel/linkedin/carrousel-linkedin.pdf` (7 pages), ou à défaut l'image `visuels/reveil-linkedin-4x5.png`.

### LI-1 · position
```post
OpenClaw est gratuit. Avant de changer de modèle pour baisser la facture, réduisez le contexte.

Ma position, après avoir compilé les guides de coût : le logiciel ne coûte rien, le serveur presque rien. Ce qui fait la facture, c'est ce que l'agent renvoie au modèle à chaque réveil.

Le coupable : le heartbeat. Toutes les 10 minutes, l'agent se réveille seul, même la nuit, et renvoie son contexte. Cela fait 144 réveils par jour, et de l'ordre de 100 000 tokens par réveil avec les réglages par défaut.

La pépite : isolatedSession et lightContext. Un réveil passe à quelques milliers de tokens. C'est le réglage que je ferais avant de changer de modèle.

Pour qui ça vaut la peine :
– À l'aise avec un terminal : OpenClaw avec un modèle économique. Budget visé : 6 à 13 $ par mois.
– Zéro serveur à gérer : Manus.
– Déjà sur OpenClaw, facture qui monte : régler le heartbeat, puis tester Hermes.

Les vrais red flags :
– Modèle premium et réglages par défaut : 200 à 260 $ par mois, selon une source.
– Aucun plafond de dépense chez le fournisseur d'API. Une boucle de 900 appels a été signalée.
– Des skills malveillantes : 341 sur 2 857 auditées sur ClawHub.

La règle : fixez le plafond de dépense chez le fournisseur d'API avant de brancher quoi que ce soit sur vos messageries.

Position construite sur des sources compilées, pas mesurée sur ma propre installation.

#IA #Agents
```
```comment
Le coût réel d'OpenClaw, avec le verdict par profil : https://reflexi-ai.com/blog/combien-coute-openclaw-prix-reel-alternatives-2026/
```
