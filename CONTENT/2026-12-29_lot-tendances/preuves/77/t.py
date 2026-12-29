# Le planning 2027 fabriqué en une demande, page HTML autonome.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);import q;q.TEMPS=560;from q import *
P="""Fabrique mon année 2027 sur une seule page. Un fichier HTML autonome, qui garde mes données dans le navigateur.
- en haut, mes 3 objectifs de l'année, avec une barre qui avance quand je coche une étape
- au milieu, les 12 mois ; un clic sur un mois ouvre ses semaines
- en bas, mes 3 tâches du jour, pas une de plus
- à droite, l'argent : prévu et encaissé par mois
Style clair, coloré, gros chiffres, largeur 1200 px. Aucun violet, aucun dégradé, aucun emoji.
Remplis avec un exemple : coach en ligne, objectifs « 40 élèves », « 24 vidéos », « 4 semaines de vacances ». Encaissé seulement pour janvier.
Donne seulement le code."""
r=ask(P,'opus','medium',"Tu es un développeur web. Tu réponds seulement avec du code HTML.");json.dump(r,open(ICI+'/77/r.json','w'),ensure_ascii=False,indent=1)
open(ICI+'/77/planning-2027.html','w').write(re.sub(r'^```\w*\n|```\s*$','',r['r'].strip()));print(r['cout'],len(r['r']))
