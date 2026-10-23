# LinkedIn — Combien coûte OpenClaw ?

### LI-1 · atelier
```post
Même agent IA : 1 à 3 $ par mois, ou 200 à 260 $. Selon le modèle, et un réglage.

Cette semaine, mon système de contenu (Claude Code) a enquêté sur le coût réel d'OpenClaw, l'agent open source aux 392 900 étoiles sur GitHub.

Le logiciel est gratuit. La facture, non.

Ce qu'il a trouvé en compilant les guides de coût :
– Le serveur pèse peu : 4 à 25 $ par mois, 0 $ sur une machine qu'on a déjà.
– Le modèle fait plus de 90 % de la facture.
– Le poste que personne ne regarde, c'est le heartbeat : l'agent se réveille seul, même la nuit, et renvoie son contexte au modèle à chaque fois.
– Deux options, isolatedSession et lightContext, font passer chaque réveil de l'ordre de 100 000 tokens à quelques milliers.

La leçon vaut au-delà d'OpenClaw. Avant de changer d'outil ou de modèle, on regarde ce qu'on envoie au modèle, et à quelle fréquence. C'est le réglage le plus simple, et c'est lui qui délivre.

Une règle passe avant tout le reste : fixer une limite de dépense chez le fournisseur d'API avant de brancher un agent sur ses messageries.

Chiffres compilés de guides publiés, souvent par des hébergeurs. Pas encore mesurés sur notre installation.

Vous avez déjà regardé ce que vos agents consomment quand vous ne leur parlez pas ?

#OpenClaw #AgentsIA
```
```comment
Le budget ligne par ligne, les six réglages et les sources : https://reflexi-ai.com/blog/combien-coute-openclaw-prix-reel-alternatives-2026/
```

### LI-2 · contre-hype
```post
« OpenClaw est gratuit. »
C'est vrai. Comme une voiture est gratuite une fois l'essence payée.

Le logiciel : 0 $, licence MIT.
Le serveur : 4 à 25 $ par mois.
Le modèle : plus de 90 % de la facture.

Avec Claude Opus ou GPT-5.4 et les réglages par défaut, une source chiffre l'addition à 200 à 260 $ par mois.

Le mécanisme est simple. L'agent se réveille à intervalle régulier pour vérifier s'il a quelque chose à faire. À chaque réveil, il renvoie son contexte au modèle. Un réveil toutes les 10 minutes, c'est 144 réveils par jour, y compris pendant que vous dormez.

Sur un an, l'écart devient concret : environ 84 $ pour un usage léger à 7 $ par mois, 6 000 $ pour un usage intensif à 500 $ par mois.

Gratuit n'est pas un prix. C'est un point de départ.

Ce que je ferais avant d'installer : choisir un modèle économique pour les réveils, alléger le contexte, et poser un plafond de dépense chez le fournisseur d'API.

Chiffres compilés de guides de coût, souvent publiés par des hébergeurs ou des vendeurs d'API. Le calcul annuel est de l'arithmétique, pas une mesure.

#OpenClaw
```
```comment
Le détail et les sources : https://reflexi-ai.com/blog/combien-coute-openclaw-prix-reel-alternatives-2026/
```
