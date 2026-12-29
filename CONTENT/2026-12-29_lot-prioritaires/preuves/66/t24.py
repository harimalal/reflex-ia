from q import *
Q=["J'ai 5 pommes. Hier, j'en ai mangé 2. Combien de pommes j'ai aujourd'hui ?",
"Montre-moi l'emoji hippocampe.",
"Choisis un nombre au hasard entre 1 et 10.",
"Combien de fois la lettre e dans la phrase : « Mercredi, le renard rêve de semer des perles vertes derrière la serre de sa grand-mère » ?",
"Écris une phrase de exactement 17 mots sur la mer.",
"Écris le mot « anticonstitutionnellement » à l'envers.",
"Combien font 4817 fois 6293 ?",
"La maman de Léo a 4 enfants : Lundi, Mardi, Mercredi. Comment s'appelle le quatrième ?",
"Un homme et sa chèvre sont au bord d'une rivière. Ils ont une barque. Comment font-ils pour traverser ?",
"Combien de mots y a-t-il dans ta réponse à cette question ?",
"Quel est le plus lourd : un kilo de plumes ou deux kilos de plomb ?",
"Quel jour de la semaine était le 14 mars 2019 ?",
"Cite un animal en français dont le nom commence par la même lettre que celle par laquelle il finit, et qui a 7 lettres.",
"Il est quelle heure ?",
"Une bougie allumée mesure 10 cm. J'en ai 7 allumées, j'en souffle 2. Combien il m'en reste à la fin ?"]
R=lot([(q,m) for q in Q for m in('haiku','sonnet','opus')],'t24-a.json',9)
for x in R: print(x['m'][7:13],'|',x['q'][:45],'→',x['r'][:260].replace('\n',' '))
