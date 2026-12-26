# FAITS, n°40 « Ton IA perd le fil ? »
Vérifié le 26/12/2026. « Lu » : page officielle ouverte. « Extrait » : résumé de recherche limité au domaine officiel, page non ouverte.

| Ce qu'on dit | Ce que dit la source | Source | Statut |
|---|---|---|---|
| À chaque message, elle relit tout, depuis le début | Phase d'entrée : « Contains all previous conversation history plus the current user message » | platform.claude.com/docs/en/build-with-claude/context-windows | Lu |
| Sa place est limitée | Fenêtre de contexte = « working memory », taille finie selon le modèle ; « the amount of information Claude can work with in a single chat » | même page ; support.claude.com, article 11647753 | Lu |
| Plus c'est long, moins elle lit bien | « As token count grows, accuracy and recall degrade, a phenomenon known as context rot » | context-windows | Lu |
| Le début finit résumé… | « Claude summarizes earlier messages to continue the conversation seamlessly » (utilisateurs avec exécution de code activée) ; l'historique complet reste conservé | support.claude.com, 11647753 | Lu |
| … ou coupé | « Chat interfaces such as claude.ai can also manage the context window on a rolling "first in, first out" basis » (note 1) | context-windows | Lu |
| … ou coupé (autre éditeur) | API OpenAI, troncature automatique : les éléments du début sont retirés en premier | developers.openai.com, community.openai.com | Extrait, API et non appli : pas cité à l'écran |
| Une nouvelle conversation | « If you hit a length limit, you can start a new conversation » | support.claude.com, 11647753 | Lu |
| Ce qui ne change jamais va dans un projet | « Claude will use these instructions for all the chats within the project » | support.claude.com, 9519177 | Lu |
| Projets en offre gratuite, Claude | « available to all users, including those with free Claude accounts » ; 5 projets au plus en gratuit | support.claude.com, 9519177 | Lu |
| Projets en offre gratuite, ChatGPT | Projets disponibles dans l'offre gratuite ; 5 fichiers par projet | help.openai.com, 10169521 | Extrait : page injoignable d'ici |

Dans un projet, les conversations ne se partagent pas leur contenu : seules les instructions et les fichiers du projet sont communs (9519177, lu).

**500 €, 900 €, 480 €** : situation inventée pour l'exemple, pas un test. La légende le dira (« exemple »).
**À ne pas dire** : « elle oublie tout », une taille en messages ou en mots, « vingt messages plus tard ».
