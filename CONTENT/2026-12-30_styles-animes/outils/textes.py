# Mini-histoires des 7 styles animés. python3 outils/textes.py → <film>/contenu.json ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F={
's01-typo':dict(polo='bordeaux',cote='d',t=[
('hook','accroche',"Tu paies ChatGPT vingt dollars par mois ?","Tu paies ChatGPT 20 $ par mois ?"),
('an','negation',"Sur un an, ça fait deux cent quarante dollars !","Sur 1 an, ça fait 240 $ !"),
('test','etapes',"Alors, une seule question. Tu l'ouvres plus de trente minutes par jour ?","Alors, une seule question. Tu l'ouvres plus de 30 minutes par jour ?"),
('non','calme',"Non ? Garde le gratuit.",None),
('oui','affirmation',"Oui ? Là, ça vaut le coup !",None)]),
's02-widget':dict(polo='noir',cote='g',fin=.9,t=[
('hook','accroche',"Dix-sept heures, ta mission est finie. Et ta facture ?","17 h, ta mission est finie. Et ta facture ?"),
('avant','negation',"D'habitude, elle part trois semaines plus tard.","D'habitude, elle part 3 semaines plus tard."),
('make','explication',"Cette fois, l'outil Make voit la fin du rendez-vous dans ton agenda.",None),
('part','affirmation',"Il crée la facture, et il l'envoie. Tu n'as rien touché !",None),
('relance','accroche',"Et si le client oublie ? La relance part aussi !",None)]),
's03-boucle':dict(polo='anthracite',cote='d',fin=.12,t=[
('hook','accroche',"Un podcast d'une heure, c'est dix vidéos qui dorment !","1 podcast d'1 heure, c'est 10 vidéos qui dorment !"),
('coupe','explication',"L'IA écoute tout, et repère les meilleurs moments.",None),
('clips','affirmation',"Elle les découpe en vertical, avec les sous-titres.",None),
('poste','etapes',"Toi, tu choisis, et tu publies.",None),
('boucle','calme',"Et ceux qui accrochent ? Ils vont tous écouter…",None)]),
's07-collage':dict(polo='marine',cote='d',fin=.9,t=[
('hook','accroche',"Trente secondes. C'est tout ce qu'il faut pour copier ta voix !","30 secondes. C'est tout ce qu'il faut pour copier ta voix !"),
('parle','etapes',"Tu lis un petit texte, au calme.",None),
('copie','explication',"L'IA t'écoute, et elle apprend ton timbre.",None),
('ecrit','affirmation',"Après, tu écris… et ta voix parle, sans micro !",None),
('regle','negation',"Une seule règle : ta voix à toi. Jamais celle d'un autre.",None)]),
's08-dessin':dict(polo='vert',cote='d',fin=.9,t=[
('hook','accroche',"Prompt, skill, agent : tu confonds ?",None),
('prompt','explication',"Un prompt, c'est une demande. Et tu la retapes à chaque fois !",None),
('skill','affirmation',"Un skill, c'est ta méthode, rangée une fois. Claude la relit tout seul.",None),
('agent','explication',"Un agent, lui, enchaîne les étapes sans toi.",None),
('choix','calme',"Tu le refais chaque semaine ? Alors, crée un skill !",None)]),
's11-verre':dict(polo='bordeaux',cote='g',fin=.9,t=[
('hook','accroche',"Cent pages à lire, et pas le temps ?","100 pages à lire, et pas le temps ?"),
('depose','etapes',"Dépose ton document dans NotebookLM.",None),
('audio','affirmation',"Il en fait un podcast : deux voix en discutent pour toi !","Il en fait un podcast : 2 voix en discutent pour toi !"),
('question','explication',"Un doute ? Pose ta question. Il te montre le passage exact.",None),
('fin','calme',"Et toi, tu as tout compris en marchant.",None)]),
's12-donnees':dict(polo='anthracite',cote='d',fin=.9,t=[
('hook','accroche',"Le même travail, par deux IA : cinquante dollars, ou vingt-huit centimes !","Le même travail, par 2 IA : 50 $, ou 28 centimes !"),
('prix','explication',"C'est le prix d'un million de tokens, les bouts de mots que l'IA écrit.","C'est le prix d'1 million de tokens, les bouts de mots que l'IA écrit."),
('ecart','negation',"Cent soixante-dix-huit fois moins cher ! Regarde l'écart.","178 fois moins cher ! Regarde l'écart."),
('petit','etapes',"Pour trier tes e-mails, la petite suffit.","Pour trier tes mails, la petite suffit."),
('grand','affirmation',"Pour ton contrat, prends la grande.",None)]),
}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},fin=c.get('fin',.7));json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
