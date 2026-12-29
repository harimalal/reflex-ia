# Textes parlés du lot « classements ». python3 outils/textes.py → <film>/contenu.json ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=('fin','appel',"Commente Réflexia, je t'envoie le système à copier-coller.","Commente REFLEXIA, je t'envoie le système à copier-coller.")
F={
'87-applis':dict(polo='bordeaux',cote='g',t=[
('hook','accroche',"Ton appli, sans coder ? Le classement IA !",None),
('crit','explication',"Six outils, quatre critères : facile, puissant, exportable, et le prix.","6 outils, 4 critères : facile, puissant, exportable, et le prix."),
('base44','negation',"Rang B. Base44 fait tout. Mais seule l'interface s'exporte.",None),
('bolt','negation',"Bolt sort une démo en quelques minutes. Mais il brûle vite tes jetons.",None),
('v0','explication',"Rang A. v0, les plus belles interfaces. Mais moins simple pour débuter.",None),
('emergent','explication',"Emergent gère les comptes et les paiements. Mais il a encore peu d'avis.","Emergent gère les paiements. Mais il a encore peu d’avis."),
('haut','affirmation',"Et tout en haut, deux à égalité : quinze sur vingt !","Et tout en haut, 2 à égalité : 15 sur 20 !"),
('replit','explication',"Replit met ton projet en ligne vite. Mais sa facture n'a pas de plafond.",None),
('lovable','affirmation',"Lovable, le plus facile. Mais tes crédits fondent quand tu retouches.",None),
('choix','calme',"Ton premier produit ? Commence par Lovable.",None),CTA]),
'88-montage':dict(polo='marine',cote='d',t=[
('hook','accroche',"Faire tes vidéos avec l'IA : laquelle ?",None),
('crit','explication',"Huit outils, notés sur le rendu, l'IA, le montage et le prix.","8 outils, notés sur le rendu, l’IA, le montage et le prix."),
('reste','negation',"Cinq hors du podium. Le meilleur des cinq, Runway : un rendu de cinéma, mais des essais ratés qui coûtent.","5 hors du podium. Le meilleur des 5, Runway : un rendu de cinéma, mais des essais ratés qui coûtent."),
('trois','explication',"Troisième : Descript. Tu montes en effaçant du texte. Mais son IA est moins forte.",None),
('deux','accroche',"Et surprise : il y a deux premiers !",'Et surprise : il y a 2 premiers !'),
('capcut','affirmation',"CapCut : gratuit et plein de modèles. Mais moins d'IA que HeyGen.",None),
('heygen','explication',"HeyGen : des avatars doublés en plusieurs langues. Mais le montage est limité.",None),
('choix','calme',"Seul sur les réseaux ? Commence par CapCut.",None),CTA]),
'89-auto':dict(polo='vert',cote='g',t=[
('hook','accroche',"Zapier, Make ou n8n : lequel ?",None),
('axes','explication',"Onze outils sur une carte. Plus c'est à droite, plus c'est simple. Plus c'est haut, plus c'est puissant.","11 outils sur une carte. Plus c’est à droite, plus c’est simple. Plus c’est haut, plus c’est puissant."),
('code','negation',"Les plus puissants demandent de coder : CrewAI, LangGraph.",None),
('zapier','negation',"Tout à droite, Zapier, le plus simple. Mais tu paies chaque tâche.",None),
('make','affirmation',"Make, presque aussi simple, et moins cher. Mais moins puissant que n8n.",None),
('n8n','explication',"n8n, puissant et gratuit chez toi. Mais c'est toi qui gères le serveur.",None),
('dify','accroche',"Et le mieux noté ? Dify, dix-neuf sur vingt. Mais en ligne, c'est cinquante-neuf dollars par mois.","Et le mieux noté ? Dify, 19 sur 20. Mais en ligne, c’est 59 $ par mois."),
('choix','calme',"Tu ne codes pas ? Commence par Make.",None),CTA]),
'90-images':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"Quelle IA d'image ? Ça dépend du critère !",None),
('crit','explication',"Neuf outils. À chaque critère, le gagnant change.","9 outils. À chaque critère, le gagnant change."),
('qualite','explication',"La qualité ? Midjourney gagne. Mais pas d'essai gratuit.",None),
('controle','explication',"Le contrôle ? Leonardo : tu lui apprends ton style. Mais son rendu reste sous Midjourney.",None),
('poly','negation',"La variété ? Canva, Firefly, Freepik. Mais Canva a la qualité la plus basse.",None),
('prix','negation',"Le prix ? Canva et NightCafe. Et Midjourney finit avec les derniers !",None),
('total','affirmation',"Au total, c'est Leonardo qui gagne : dix-sept sur vingt.","Au total, c’est Leonardo qui gagne : 17 sur 20."),
('cas','calme',"Du texte dans l'image ? Ideogram. Une pub ? Firefly, pensé pour les droits.",None),CTA]),
'91-reunions':dict(polo='noir',cote='g',t=[
('hook','accroche',"Tes notes de réunion par l'IA : le classement !",None),
('crit','explication',"Huit outils, notés sur quatre critères : précision, connexions, fonctions, prix.","8 outils, notés sur 4 critères : précision, connexions, fonctions, prix."),
('otter','negation',"Tout en bas, Otter, le pionnier. Mais une plainte l'accuse d'entraîner son IA sur tes appels.",None),
('granola','negation',"Granola : aucun robot dans ta visio. Mais aucun lien avec ton fichier clients.",None),
('fellow','explication',"Fellow, la pépite : il prépare l'ordre du jour et suit les actions. Mais il est moins précis.",None),
('top','accroche',"Et tout en haut, deux outils à égalité : dix-huit sur vingt !","Et tout en haut, 2 outils à égalité : 18 sur 20 !"),
('fathom','affirmation',"Fathom : précis, et gratuit sans limite. Mais il se branche à moins d'outils.",None),
('fireflies','explication',"Fireflies remplit tout seul ton fichier clients. Mais son gratuit est limité.",None),
('choix','calme',"Tu bosses seul ? Fathom. Tu vends au téléphone ? Fireflies. Et préviens avant d'enregistrer.",None),CTA]),
'92-course':dict(polo='vert',cote='d',t=[
('hook','accroche',"Quelle IA pour créer ton appli ?",None),
('regle','etapes',"Six font la course. Et la moins chère finit dernière !","6 font la course. Et la moins chère finit dernière !"),
('facile','explication',"Chaque point gagné fait avancer. La facilité d'abord : Base44 et Lovable filent devant !",None),
('puissance','affirmation',"La puissance, ensuite. Replit et Emergent reviennent. Quatre à égalité !","La puissance, ensuite. Replit et Emergent reviennent. 4 à égalité !"),
('sortie','negation',"Sauf que… tu veux partir avec ton appli ? Base44 cale : ta base de données reste chez eux.",None),
('prix','negation',"Reste le prix. Emergent saute de vingt à deux cents dollars. Et Bolt brûle tes jetons à corriger ses bugs.","Reste le prix. Emergent saute de 20 à 200 $. Et Bolt brûle tes jetons à corriger ses bugs."),
('replit','negation',"Replit était en tête, mais certains ont payé trois fois leur abonnement !","Replit était en tête, mais certains ont payé 3 fois leur abonnement !"),
('egal','accroche',"Lovable revient. Quinze partout !","Lovable revient. 15 partout !"),
('gagne','affirmation',"On départage sur la facilité : Lovable gagne !",None),
('piege','calme',"Son piège ? Tes crédits fondent à chaque retouche. Alors écris tout ton projet avant de commencer.",None),
('fin','appel',"Commente Lovable, je t'envoie le système à copier-coller.","Commente LOVABLE, je t'envoie le système à copier-coller.")]),
}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},avant=dict(fin=.35),fin=1.3);json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
        print(f,sum(len(v.split()) for v in o['voix'].values()),'mots')
