# Textes parlés du lot « classements ». python3 outils/textes.py → <film>/contenu.json ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=('fin','appel',"Commente Réflexia, je t'envoie le système à copier-coller.","Commente REFLEXIA, je t'envoie le système à copier-coller.")
F={
'87-applis':dict(polo='bordeaux',cote='g',t=[
('hook','accroche',"Ton appli, sans coder ? Le classement IA !",None),
('crit','explication',"Quatre critères : facile, puissant, libre de partir, et un prix prévisible.",None),
('bas','negation',"En bas : Base44 fait tout, mais ta base de données reste chez lui. Bolt, c'est pour montrer une idée aujourd'hui.",None),
('milieu','etapes',"Au milieu : v0 pour de belles interfaces. Emergent pour une application avec des clients qui paient.",None),
('haut','affirmation',"Et tout en haut, deux à égalité : quinze sur vingt !","Et tout en haut, 2 à égalité : 15 sur 20 !"),
('replit','explication',"Replit met ton projet en ligne vite. Sauf que la facture peut grimper.",None),
('lovable','accroche',"Et si tu ne codes pas du tout ? Prends Lovable, le plus simple.",None),CTA]),
'88-montage':dict(polo='marine',cote='d',t=[
('hook','accroche',"Monter tes vidéos : quelle IA ?",None),
('crit','explication',"On note le rendu, les avatars, la facilité de montage et le prix.",None),
('reste','etapes',"Hors podium : Runway pour les images de cinéma, Synthesia pour la formation, InVideo et Pictory pour partir d'un texte.",None),
('trois','explication',"Troisième : Descript. Tu montes ta vidéo en effaçant du texte. Parfait pour un podcast.",None),
('deux','accroche',"Et surprise : il y a deux premiers !",'Et surprise : il y a 2 premiers !'),
('capcut','affirmation',"CapCut, pour tes vidéos courtes, avec un gratuit généreux.",None),
('heygen','affirmation',"HeyGen, pour parler plusieurs langues avec un avatar. Sauf que ses quotas peuvent changer sans prévenir.",None),
('choix','calme',"Tu filmes et tu publies seul ? Commence par CapCut.",None),CTA]),
'89-auto':dict(polo='vert',cote='g',t=[
('hook','accroche',"Automatiser avec l'IA : quel outil ?",None),
('axes','explication',"À droite, le plus simple. En haut, le plus puissant.",None),
('code','negation',"En haut à gauche : CrewAI et LangGraph. Très puissants, mais il faut coder.",None),
('n8n','explication',"n8n et Flowise te donnent le contrôle. Prévois un peu de technique.",None),
('zapier','negation',"Zapier est le plus simple. Sauf que la facture peut grimper vite.",None),
('make','affirmation',"Make et Gumloop : sans code, et bien équilibrés.",None),
('dify','accroche',"Et le mieux noté ? Dify : dix-neuf sur vingt !","Et le mieux noté ? Dify : 19 sur 20 !"),
('choix','calme',"Tu ne codes pas ? Commence par Make. Tu veux garder tes données chez toi ? Dify ou n8n.",None),CTA]),
'90-images':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"Quelle IA d'image ? Change de critère !",None),
('qualite','explication',"La qualité ? Midjourney passe devant : cinq sur cinq.","La qualité ? Midjourney passe devant : 5 sur 5."),
('controle','explication',"Le contrôle du résultat ? Leonardo, seul à cinq sur cinq.","Le contrôle du résultat ? Leonardo, seul à 5 sur 5."),
('poly','etapes',"La variété ? Canva, Firefly et Freepik.",None),
('prix','negation',"Le prix ? Canva et NightCafe. Et Midjourney finit avec les derniers !",None),
('total','affirmation',"Sauf qu'au total, c'est Leonardo qui gagne : dix-sept sur vingt.","Sauf qu'au total, c'est Leonardo qui gagne : 17 sur 20."),
('texte','explication',"Du texte lisible dans l'image ? Ideogram. Un logo que tu peux agrandir ? Recraft.",None),
('droits','calme',"Pour une pub, vérifie les droits : Firefly est pensé pour ça.",None),CTA]),
'91-reunions':dict(polo='noir',cote='g',t=[
('hook','accroche',"Tes notes d'appel ? Laisse l'IA faire !",None),
('crit','explication',"Quatre branches : précision, connexions, fonctions et prix. Plus la forme est grande, mieux c'est.",None),
('fathom','affirmation',"Fathom : le meilleur gratuit, parfait si tu es seul.",None),
('fireflies','etapes',"Fireflies remplit ton fichier clients tout seul.",None),
('fellow','etapes',"Fellow prépare l'ordre du jour et suit les actions.",None),
('granola','explication',"Granola : aucun robot dans l'appel. Mais pas de lien avec ton fichier clients.",None),
('otter','negation',"Sauf qu'Otter, lui, fait face à une plainte sur l'usage des transcriptions.",None),
('top','accroche',"Et en tête, à égalité : Fathom et Fireflies, dix-huit sur vingt !","Et en tête, à égalité : Fathom et Fireflies, 18 sur 20 !"),
('piege','calme',"Et préviens toujours avant d'enregistrer.",None),CTA]),
}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},avant=dict(fin=.35),fin=1.3);json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
        print(f,sum(len(v.split()) for v in o['voix'].values()),'mots')
