# N°104 « De zéro à héros » : le parcours réel de Hari, palier par palier. bash .claude/skills/video-styles/moteur/atelier.sh CONTENT/2027-01-01_lot-zero-heros textes
# Chaque chiffre vient de preuves/104/FAITS.md.
F={
'104-zero-heros':dict(polo='bordeaux',cote='d',t=[
('hook','accroche',"Claude a écrit cent trente-deux articles pour moi !","Claude a écrit 132 articles pour moi !"),
('avril','negation',"Le secret ? Un seul fichier. Le huit avril, je ne sais pas coder, et j'ai un seul article.","Le secret ? Un seul fichier. Le 8 avril, je ne sais pas coder, et j'ai 1 seul article."),
('code','etapes',"J'apprends Claude Code : je décris mon site, il le code, et il le met en ligne.",None),
('sauf','explication',"Sauf qu'en quatre mois, j'ai vingt-trois articles. C'est lent.","Sauf qu'en 4 mois, j'ai 23 articles. C'est lent."),
('skill','affirmation',"Alors j'écris ma méthode une seule fois, dans un fichier : un skill. Claude le relit à chaque article. Trois mois après : cent neuf articles !","Alors j'écris ma méthode une seule fois, dans un fichier : un skill. Claude le relit à chaque article. 3 mois après : 109 articles !"),
('videos','affirmation',"Puis un skill pour chaque tâche, même mes vidéos : quatre-vingt-seize depuis fin novembre.","Puis un skill pour chaque tâche, même mes vidéos : 96 depuis fin novembre."),
('piege','negation',"Le piège ? Claude publie deux fois le même comparatif d'outils ! Alors j'ajoute une règle à mes consignes : jamais deux fois les mêmes outils.","Le piège ? Claude publie 2 fois le même comparatif d'outils ! Alors j'ajoute une règle à mes consignes : jamais 2 fois les mêmes outils."),
('geste','etapes',"Ce soir, fais pareil pour ta newsletter : écris une fois le rôle, le contexte, la mission, le format et les limites. Puis colle-le dans un projet Claude, sans Claude Code.",None),
('cta','appel',"Commente SYSTÈME, je t'envoie le système à copier-coller.",None)]),
}
# N°105 : même texte et même voix que le 104, en écran filmé (vrais écrans des livrables).
_t=list(F['104-zero-heros']['t']);_i=[k for k,*_ in _t].index('videos')+1
_t.insert(_i,('tout','affirmation',"Et tout le reste : six carrousels, onze playbooks, cinquante-neuf pages à envoyer, onze agents, et un cockpit qui suit quatre cent onze livrables !","Et tout le reste : 6 carrousels, 11 playbooks, 59 pages à envoyer, 11 agents, et un cockpit qui suit 411 livrables !"))
F['105-zero-heros-ecran']=dict(F['104-zero-heros'],polo='marine',cote='g',t=_t)
