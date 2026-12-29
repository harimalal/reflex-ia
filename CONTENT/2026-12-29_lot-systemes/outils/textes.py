# Textes parlés du lot. python3 outils/textes.py → <film>/contenu.json (voix, sous) ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=lambda v,m=None:('fin','appel',f"Commente {v}, je t'envoie le système à copier-coller.",f"Commente {m or v}, je t'envoie le système à copier-coller.")
F={
'81-vendre':dict(polo='bordeaux',cote='g',t=[
('hook','accroche','97 dollars par mois ? Demande à Claude !','97 $ par mois ? Demande à Claude !'),
('erreur', 'etapes', "Donne-lui tes chiffres, les prix, ton budget. Et une limite : n'invente rien.", None),
('ghl', 'explication', "Tu crois qu'il faut le mieux noté ? Notre comparatif note chaque outil sur vingt. Premier : GoHighLevel, quatre-vingt-dix-sept dollars par mois.", "Tu crois qu'il faut le mieux noté ? Notre comparatif note chaque outil sur 20. 1er : GoHighLevel, 97 $ par mois."),
('cf','etapes','ClickFunnels, même prix. Kajabi, cent soixante-dix-neuf dollars.','ClickFunnels, même prix. Kajabi, 179 $.'),
('systeme', 'affirmation', 'Sauf que pour cent vingt contacts et trente euros de budget, Claude répond trois fois sur trois : Systeme point io. Zéro euro !', 'Sauf que pour 120 contacts et 30 € de budget, Claude répond 3 fois sur 3 : Systeme.io. 0 € !'),
('regle', 'accroche', 'Mais il dit aussi quand changer : au deux mille et unième contact, ou au quatrième tunnel.', 'Mais il dit aussi quand changer : au 2 001e contact, ou au 4e tunnel.'),
('piege', 'calme', "Avant de payer, teste l'encaissement. Et revérifie les prix.", None),CTA("Réflexia","REFLEXIA")]),
'82-compteur':dict(polo='marine',cote='d',t=[
('hook','accroche','Ton automatisation IA compte une fois, ou six ?','Ton automatisation IA compte 1 fois, ou 6 ?'),
('situation','explication',"Une nouvelle cliente paie. Cinq actions partent : contrat, facture, accès, mail écrit par l'IA, rappel. Le même travail partout ?","Une nouvelle cliente paie. 5 actions partent : contrat, facture, accès, mail écrit par l'IA, rappel. Le même travail partout ?"),
('volume','explication',"Disons deux cents clientes par mois. Même système, trois outils, trois façons de compter.","Disons 200 clientes par mois. Même système, 3 outils, 3 façons de compter."),
('zapier','negation','Zapier compte chaque action réussie : mille tâches.','Zapier compte chaque action réussie : 1 000 tâches.'),
('make','negation','Make compte chaque module, déclencheur compris : au moins mille deux cents crédits.','Make compte chaque module, déclencheur compris : au moins 1 200 crédits.'),
('n8n','affirmation',"Et surprise : n8n compte le scénario entier. Deux cents exécutions !","Et surprise : n8n compte le scénario entier. 200 exécutions !"),
('formule','etapes',"Sauf que la facture dépend du palier. Zapier : le premier s'arrête à sept cent cinquante tâches. Make et n8n : le premier suffit.","Sauf que la facture dépend du palier. Zapier : le 1er s'arrête à 750 tâches. Make et n8n : le 1er suffit."),
('piege','calme',"Pour ton cas, donne à l'IA tes étapes, tes clients et les paliers. Elle te dit ce qui rentre.",None),CTA("système","SYSTÈME")]),
'83-memoire':dict(polo='vert',cote='g',t=[
('hook','accroche',"Claude Code ne te connaît pas ? Corrige ça !",None),
('avant','negation',"Demande-lui une relance pour Sarah. Il écrit : j'espère que vous passez de belles fêtes… signé, votre prénom !",None),
('fichier','explication',"Sauf qu'un fichier d'une page règle ça : CLAUDE point md. Claude le lit à chaque début de session.","Sauf qu'un fichier d'une page règle ça : CLAUDE.md. Claude le lit à chaque début de session."),
('un','etapes',"Mets-y cinq blocs. Un : ton métier. Deux : tes clients.","Mets-y 5 blocs. 1 : ton métier. 2 : tes clients."),
('trois','etapes',"Trois : ton offre et ton prix. Quatre : ta façon d'écrire. Cinq : ce qu'il n'a jamais le droit de faire.","3 : ton offre et ton prix. 4 : ta façon d'écrire. 5 : ce qu'il n'a jamais le droit de faire."),
('apres','affirmation','Même demande. Mais là, il tutoie, il signe Nora, et il parle de vidéo, ton métier !',None),
('preuve','affirmation',"Quatre essais, quatre fois signé Nora. Sans le fichier, il ne l'a jamais signé.","4 essais, 4 fois signé Nora. Sans le fichier, il ne l'a jamais signé."),
('piege','calme',"Garde-le court : moins de deux cents lignes. Et aucun mot de passe dedans.","Garde-le court : moins de 200 lignes. Et aucun mot de passe dedans."),CTA("code","CODE")]),
'84-suite':dict(polo='anthracite',cote='d',t=[
('hook','accroche','Appel fini. Claude écrit ta proposition ?',None),
('avant','negation','Tu demandes un résumé de tes notes. Tu as un résumé. Et après ? Rien de prêt !',None),
('skill','explication',"Sauf qu'avec un skill dans Claude Code, tout change. Une fiche de méthode, qu'il ouvre tout seul devant des notes d'appel.",None),
('un','etapes',"Dedans, cinq étapes. Un : ce qu'elle veut. Deux : ce qui la bloque.","Dedans, 5 étapes. 1 : ce qu'elle veut. 2 : ce qui la bloque."),
('trois','etapes',"Trois : ta proposition, en une page. Quatre : trois relances, à deux, cinq et dix jours. Cinq : ce qu'il faut encore demander.","3 : ta proposition, en une page. 4 : 3 relances, à 2, 5 et 10 jours. 5 : ce qu'il faut encore demander."),
('apres','affirmation','Mêmes notes. Et là, tout sort : la proposition avec ton prix, sept cent cinquante euros, et les trois messages datés !','Mêmes notes. Et là, tout sort : la proposition avec ton prix, 750 €, et les 3 messages datés !'),
('regle','accroche',"Mais le plus important ? Écris : n'invente rien. Et les étapes, il les propose : relis-les.",None),
('piege','calme',"Et c'est toi qui envoies. Relis le prix et les dates.",None),CTA("skill","SKILL")]),
'85-appels':dict(polo='noir',cote='g',t=[
('hook','accroche','Tes clients disent non ? Demande à Claude pourquoi !',None),
('situation','explication',"Vingt appels découverte sans vente. Mets une note par appel dans un dossier, avec ta page de vente.","20 appels découverte sans vente. Mets une note par appel dans un dossier, avec ta page de vente."),
('role','etapes',"Puis donne à Claude Code une vraie consigne. Un rôle : mon analyste commercial. Une mission : lis tous les appels.",None),
('format','etapes',"Un format : chaque objection comptée, une phrase exacte, et trois changements sur ta page. Limite : n'invente rien.","Un format : chaque objection comptée, une phrase exacte, et 3 changements sur ta page. Limite : n'invente rien."),
('resultat','affirmation',"Tu crois que c'est le prix ? Sauf que dans notre exemple, neuf sur vingt parlent du temps !","Tu crois que c'est le prix ? Sauf que dans notre exemple, 9 sur 20 parlent du temps !"),
('preuve','explication','Trois essais sur trois : Claude trouve bien neuf notes sur le temps.','3 essais sur 3 : Claude trouve bien 9 notes sur le temps.'),
('page','accroche',"Mais le pire, c'est ta page : elle ne dit jamais combien d'heures ça demande.",None),
('piege','calme',"Enlève les noms de tes clients avant. Et vérifie une citation toi-même.",None),CTA("prompt","PROMPT")]),
'86-associe':dict(polo='vert',cote='d',t=[
('hook','accroche',"Arrête de demander une stratégie à Claude !",None),
('avant','negation','Tu demandes plus de ventes ? Trois cents mots génériques, et les questions seulement à la fin.','Tu demandes plus de ventes ? 300 mots génériques, et les questions seulement à la fin.'),
('role','etapes',"Fais-en ton associé. Un rôle : stratège, qui ne dit pas oui à tout. Ton contexte : ce que tu vends.",None),
('mission','etapes','La mission : pose-moi les cinq questions qui changent ta stratégie, et dis pourquoi. La limite : aucune stratégie avant mes réponses.','La mission : pose-moi les 5 questions qui changent ta stratégie, et dis pourquoi. La limite : aucune stratégie avant mes réponses.'),
('reponses','explication',"Tu réponds avec des chiffres. Ici : huit appels, deux ventes par mois, et j'en veux cinq.","Tu réponds avec des chiffres. Ici : 8 appels, 2 ventes par mois, et j'en veux 5."),
('levier','affirmation',"Puis envoie : un seul levier, un plan sur quatre semaines. Deux essais sur trois : signe mieux tes appels, avant de poster plus.","Puis envoie : un seul levier, un plan sur 4 semaines. 2 essais sur 3 : signe mieux tes appels, avant de poster plus."),
('honnete','accroche','Et là, surprise : il refuse mon objectif ! Trois fois sur trois, cinq ventes comme ça, ça ne tient pas.','Et là, surprise : il refuse mon objectif ! 3 fois sur 3, 5 ventes comme ça, ça ne tient pas.'),
('piege','calme',"Ce n'est pas une garantie. Regarde ton chiffre chaque vendredi.",None),CTA("prompt","PROMPT")]),
}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},avant=dict(fin=.35),fin=1.3);json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
        print(f,sum(len(v.split()) for v in o['voix'].values()),'mots')
