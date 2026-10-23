# X — Combien coûte OpenClaw ?

### X-FIL-1 · labo
```post
OpenClaw est gratuit. Pourtant, selon les guides, faire tourner un agent OpenClaw coûte de 0 $ à plus de 500 $ par mois.

Ce qui fait l'écart n'est pas le serveur.
```
```post
2/ Le serveur : 4 à 25 $ par mois. 0 $ sur une machine que vous avez déjà.

C'est le poste le moins important.
```
```post
3/ Le modèle : plus de 90 % du total, selon un guide de coût.

Gemini 2.5 Flash Lite : 1 à 3 $ par mois.
Claude Opus ou GPT-5.4 avec les réglages par défaut : 200 à 260 $ (une source).
```
```post
4/ Le poste caché : le heartbeat. L'agent se réveille seul pour vérifier s'il a du travail.

Toutes les 10 minutes, c'est 144 réveils par jour. Chacun renvoie le contexte au modèle.
```
```post
5/ Le réglage qui pèse le plus : isolatedSession + lightContext.

Chaque réveil passe de l'ordre de 100 000 tokens à quelques milliers (guide de mai 2026).
```
```post
6/ La règle : avant de changer de modèle, réduisez le contexte.

Et posez une limite de dépense chez votre fournisseur d'API avant de brancher l'agent.
```
```post
7/ Chiffres compilés de guides publiés, pas mesurés chez nous.

Le détail et les sources : https://reflexi-ai.com/blog/combien-coute-openclaw-prix-reel-alternatives-2026/
```

### X-1 · labo
```post
Un agent qui se réveille toutes les 10 minutes : 144 réveils par jour.

À 100 000 tokens par réveil : 14,4 millions de tokens par jour.
Avec un contexte allégé (hypothèse : 3 000 tokens) : 432 000.

Facteur 33. Arithmétique sur des ordres de grandeur compilés, pas une mesure.
```

### X-2 · atelier
```post
La règle que j'applique avant de brancher un agent IA : une limite de dépense chez le fournisseur d'API.

Le modèle, le serveur, le heartbeat : tout se corrige après coup. Une boucle de 900 appels, non.

(Cas compilé du tracker d'OpenClaw, issue #159329.)
```
