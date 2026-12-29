# Même demande, plus une référence hors du web : « comme si c'était… ».
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);import q;q.TEMPS=400;from q import *
P="Fais la page d'accueil de Tempo, une application de rendez-vous pour coachs en ligne. Un seul fichier HTML avec le style dedans, moins de 90 lignes, sans image. Dessine-la comme si c'était {}. Donne seulement le code."
U=["une affiche de concert","un tableau des départs d'aéroport","un ticket de cinéma","la couverture d'un magazine de mode","une carte à jouer","une partition de musique"]
R=lot([(P.format(u),'opus','low',"Tu es un développeur web. Tu réponds seulement avec du code HTML.") for u in U],ICI+'/80/univers.json',6)
for i,x in enumerate(R): open(ICI+f'/80/univers-{i}.html','w').write(re.sub(r'^```\w*\n|```\s*$','',x['r'].strip()))
