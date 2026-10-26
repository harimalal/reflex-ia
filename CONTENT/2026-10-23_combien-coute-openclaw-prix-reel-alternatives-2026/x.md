# X — Combien coûte OpenClaw ?
Visuels : `visuels/reveil-x-16x9.png` sur le premier post du fil ; `visuels/trois-reglages-x-16x9.png` sur le post seul ou le dernier post du fil. Ce sont des schémas qui portent la preuve, pas des illustrations décoratives.

### X-FIL-1 · position
```post
OpenClaw est gratuit. Avant de changer de modèle pour baisser la facture, réduisez le contexte que l'agent renvoie à chaque réveil.
```
```post
2/ Le coupable : le heartbeat. Toutes les 10 minutes, l'agent se réveille seul, même la nuit, et renvoie son contexte au modèle. 144 réveils par jour.
```
```post
3/ Avec les réglages par défaut, un réveil pèse de l'ordre de 100 000 tokens. isolatedSession et lightContext le ramènent à quelques milliers. C'est ma pépite.
```
```post
4/ Red flag : modèle premium et réglages par défaut, 200 à 260 $ par mois selon une source. Et aucun plafond de dépense chez le fournisseur d'API : une boucle de 900 appels a été signalée.
```
```post
5/ Pour qui : OpenClaw si vous êtes à l'aise avec un terminal (budget visé : 6 à 13 $ par mois). Manus si vous ne voulez aucun serveur. Hermes à tester après avoir réglé le heartbeat.
```
```post
6/ La règle : fixez la limite de dépense chez le fournisseur d'API avant de brancher une messagerie. Position construite sur des sources compilées. Le comparatif : https://reflexi-ai.com/blog/combien-coute-openclaw-prix-reel-alternatives-2026/
```
### X-1 · red flag
```post
Red flag OpenClaw : 341 skills malveillantes sur 2 857 auditées sur ClawHub, selon Koi Security.

Je n'installerais aucune skill sans l'avoir lue. (Position, sources compilées.)
```
