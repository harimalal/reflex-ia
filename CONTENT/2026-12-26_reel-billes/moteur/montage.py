# Le découpage du film, partagé par le rendu, le son et la surcouche. Temps en secondes, 30 i/s.
FPS=30
# nom, durée du plan, images 3D uniques (au-delà : image tenue avec zoom lent), décalage de la simulation, zoom (début, fin), foyer du zoom
PLANS=[('hook',2.80,33,.42,(1.0,1.03),(.5,.55)),('regle',4.75,143,0,(1.0,1.02),(.45,.45)),('zapier',3.90,84,0,(1.0,1.025),(.5,.5)),('n8n',3.60,90,0,(1.0,1.025),(.5,.5)),
 ('make',4.10,106,0,(1.0,1.025),(.5,.5)),('deborde',6.60,198,0,(1.0,1.0),(.5,.5)),('ramasse',2.35,71,0,(1.0,1.025),(.5,.62)),('choix',3.95,97,0,(1.0,1.02),(.5,.45)),('fin',3.30,79,-.27,(1.0,1.0),(.5,.5))]
DEB={}; _t=0
for p in PLANS: DEB[p[0]]=round(_t,3); _t+=p[1]
TOTAL=round(_t,3)
# voix : morceau, plan, départ dans le plan
VOIX=[('s0','hook',.30),('s1a1','regle',.12),('s1a2','regle',2.22),('s1b','regle',2.92),('s1c','regle',3.94),('s2','zapier',.10),('s3','zapier',1.78),('s4','n8n',.08),('s5','n8n',2.42),
 ('s6','make',.08),('s7','make',2.78),('s8','deborde',.10),('s9','deborde',3.85),('s10','deborde',4.50),('s11','ramasse',.08),('s12','choix',.05),('s13','choix',1.30),('s14','choix',2.55),('s15','fin',.12)]
N='\u00a0'
MENTIONS=[('regle',.1,99,'Partout la même : 3 actions'),('zapier',.1,99,'19,99 $/mois = 750 tâches'),('n8n',.1,99,'20 €/mois = 2 500 exécutions'),('make',.1,99,'12 $/mois = 10 000 crédits'),('deborde',5.35,99,'Serveur : environ 6 €/mois'),('choix',.1,99,'Prix à l’année, décembre 2026')]
# sous-titres : morceau de voix, décalage, texte (un seul mot fort)
SOUS=[('s0',0,'Avec un dollar,'),('s0',.78,'*lequel* de ces bocaux se remplit ?'),('s1a1',0,'Une bille, c’est un formulaire *reçu,*'),('s1a2',0,'*rangé,*'),('s1b',0,'*confirmé* par mail,'),('s1c',0,'*annoncé* à l’équipe.'),
 ('s2',0,'Zapier fait payer *chaque action.*'),('s3',0,'Un dollar ? *Douze billes.*'),('s4',0,'n8n fait payer *la chaîne entière.*'),('s5',0,'*Cent seize.*'),('s6',0,'Make compte tout,'),('s6',.84,'mais à *tout petit prix.*'),('s7',0,'*Deux cent huit.*'),
 ('s8',0,'Et n8n, *installé chez toi ?*'),('s9',0,'Plus de *compteur.*'),('s10',0,'Gratuit ?'),('s10',.62,'Non : *le serveur se paie.*'),('s11',0,'Et quand ça déborde…'),('s11',1.0,'*c’est toi* qui ramasses.'),
 ('s12',0,'Pressé ? *Zapier.*'),('s13',0,'Économe ? *Make.*'),('s14',0,'Bricoleur ? *n8n.*'),('s15',0,'Commente *BILLES,*'),('s15',.82,'et je t’envoie *le calculateur.*')]
import re
insec=lambda s: re.sub(r' ([?!:;%€$])',N+r'\1',re.sub(r'(\d) (?=\d)',r'\1'+N,s))
if __name__=='__main__': print(DEB,TOTAL)
