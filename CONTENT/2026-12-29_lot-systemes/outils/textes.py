# Textes parlés du lot. python3 outils/textes.py → <film>/contenu.json (voix, sous) ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=lambda v,m=None:('fin','appel',f"Commente {v}, je t'envoie le système à copier-coller.",f"Commente {m or v}, je t'envoie le système à copier-coller.")
F={
'81-vendre':dict(polo='bordeaux',cote='g',t=[
('hook','accroche',"Ton coaching, tu le vends avec quel outil IA ?",None),
('erreur','negation',"Ne commence pas par le plus cher ! On a repris notre grille de huit outils, et relevé les prix.","Ne commence pas par le plus cher ! On a repris notre grille de 8 outils, et relevé les prix."),
('systeme','etapes',"Tu démarres ? Le plus cher ? Non ! Systeme point io. Zéro euro, jusqu'à deux mille contacts, trois tunnels, une formation.","Tu démarres ? Le plus cher ? Non ! Systeme.io. 0 €, jusqu'à 2 000 contacts, 3 tunnels, 1 formation."),
('ghl','explication',"Le premier de notre grille, pourtant, c'est GoHighLevel. Dix-huit sur vingt, et il se branche sur Claude. Mais c'est quatre-vingt-dix-sept dollars par mois.","Le 1er de notre grille, pourtant, c'est GoHighLevel. 18 sur 20, et il se branche sur Claude. Mais c'est 97 $ par mois."),
('cf','etapes',"Tu enchaînes des offres après l'achat ? ClickFunnels, quatre-vingt-dix-sept dollars aussi.","Tu enchaînes des offres après l'achat ? ClickFunnels, 97 $ aussi."),
('kajabi','etapes',"Des cours et une communauté ? Kajabi, cent soixante-dix-neuf dollars par mois. Plus de deux mille par an !","Des cours et une communauté ? Kajabi, 179 $ par mois. Plus de 2 000 $ par an !"),
('regle','affirmation',"La règle : change d'outil quand une limite te bloque, pas avant.",None),
('piege','calme',"Les prix bougent. Vérifie-les avant de payer.",None),CTA("Réflexia","REFLEXIA")]),
'82-compteur':dict(polo='marine',cote='d',t=[
('hook','accroche',"Ton automatisation IA compte six fois plus !","Ton automatisation IA compte 6 fois plus !"),
('situation','explication',"Une nouvelle cliente paie. Cinq actions partent : contrat, facture, accès, mail de bienvenue, rappel. Le même travail partout ?","Une nouvelle cliente paie. 5 actions partent : contrat, facture, accès, mail de bienvenue, rappel. Le même travail partout ?"),
('volume','explication',"Disons deux cents clientes par mois. Même système, trois outils, trois façons de compter.","Disons 200 clientes par mois. Même système, 3 outils, 3 façons de compter."),
('zapier','negation',"Oui, mais pas le même compteur. Zapier compte chaque action réussie : mille tâches.","Oui, mais pas le même compteur. Zapier compte chaque action réussie : 1 000 tâches."),
('make','negation',"Make compte chaque module, déclencheur compris : environ mille deux cents crédits.","Make compte chaque module, déclencheur compris : environ 1 200 crédits."),
('n8n','affirmation',"Et surprise : n8n compte le scénario entier. Deux cents exécutions !","Et surprise : n8n compte le scénario entier. 200 exécutions !"),
('formule','etapes',"Avant de choisir, fais ce calcul : tes étapes, fois tes clients. Puis lis comment l'outil compte.",None),
('piege','calme',"Une unité n'a pas le même prix partout. Compare la facture, pas le chiffre.",None),CTA("système","SYSTÈME")]),
'83-memoire':dict(polo='vert',cote='g',t=[
('hook','accroche',"Claude Code ne te connaît pas ? Corrige ça !",None),
('avant','negation',"Demande-lui une relance pour Sarah. Il écrit : j'espère que vous passez de belles fêtes… signé, votre prénom !",None),
('fichier','explication',"Sauf qu'un fichier d'une page règle ça : CLAUDE point md. Claude le lit à chaque début de session.","Sauf qu'un fichier d'une page règle ça : CLAUDE.md. Claude le lit à chaque début de session."),
('un','etapes',"Mets-y cinq blocs. Un : ton métier. Deux : tes clients.","Mets-y 5 blocs. 1 : ton métier. 2 : tes clients."),
('trois','etapes',"Trois : ton offre et ton prix. Quatre : ta façon d'écrire. Cinq : ce qu'il n'a jamais le droit de faire.","3 : ton offre et ton prix. 4 : ta façon d'écrire. 5 : ce qu'il n'a jamais le droit de faire."),
('apres','affirmation',"Même demande. Mais cette fois, il tutoie, il signe Nora, et il ne met aucune fausse urgence !",None),
('preuve','affirmation',"Quatre essais, quatre fois signé à ton nom. Sans le fichier : jamais.","4 essais, 4 fois signé à ton nom. Sans le fichier : jamais."),
('piege','calme',"Garde-le court : moins de deux cents lignes. Et aucun mot de passe dedans.","Garde-le court : moins de 200 lignes. Et aucun mot de passe dedans."),CTA("code","CODE")]),
'84-suite':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"Après ton appel, Claude prépare tout !",None),
('avant','negation',"Tu lui colles tes notes. Il te les résume. Et après ? Rien !",None),
('skill','explication',"Sauf qu'avec un skill, tout change. C'est une fiche de méthode, que Claude ouvre tout seul quand il voit des notes d'appel.",None),
('un','etapes',"Dedans, cinq étapes. Un : ce qu'elle veut. Deux : ce qui la bloque.","Dedans, 5 étapes. 1 : ce qu'elle veut. 2 : ce qui la bloque."),
('trois','etapes',"Trois : ta proposition, en une page. Quatre : trois relances, à deux, cinq et dix jours. Cinq : ce qu'il faut encore demander.","3 : ta proposition, en une page. 4 : 3 relances, à 2, 5 et 10 jours. 5 : ce qu'il faut encore demander."),
('apres','affirmation',"Mêmes notes. Et là, tout sort : la proposition à sept cent cinquante euros, et les trois messages datés !","Mêmes notes. Et là, tout sort : la proposition à 750 €, et les 3 messages datés !"),
('regle','accroche',"Mais le plus important ? Écris : n'invente rien. Ce qui manque devient une question.",None),
('piege','calme',"Et c'est toi qui envoies. Relis le prix et les dates.",None),CTA("skill","SKILL")]),
'85-appels':dict(polo='noir',cote='g',t=[
('hook','accroche',"Tes clients disent non ? Demande à Claude !",None),
('situation','explication',"Vingt appels découverte sans vente. Mets une note par appel dans un dossier, avec ta page de vente.","20 appels découverte sans vente. Mets une note par appel dans un dossier, avec ta page de vente."),
('role','etapes',"Puis donne à Claude Code une vraie consigne. Un rôle : mon analyste commercial. Une mission : lis tous les appels.",None),
('format','etapes',"Un format : chaque objection, comptée, avec une phrase exacte. Et une limite : n'invente rien.",None),
('resultat','affirmation',"Tu crois que c'est le prix ? Sauf que dans notre exemple, neuf sur vingt bloquent sur le temps !","Tu crois que c'est le prix ? Sauf que dans notre exemple, 9 sur 20 bloquent sur le temps !"),
('preuve','explication',"Trois essais, trois fois neuf : le compte qu'on avait caché dedans.","3 essais, 3 fois 9 : le compte qu'on avait caché dedans."),
('page','accroche',"Mais le pire, c'est ta page : elle ne dit jamais combien d'heures ça demande.",None),
('piege','calme',"Enlève les noms de tes clients avant. Et vérifie une citation toi-même.",None),CTA("prompt","PROMPT")]),
'86-associe':dict(polo='vert',cote='d',t=[
('hook','accroche',"Arrête de demander une stratégie à Claude !",None),
('avant','negation',"Tu veux plus de clients ? Sinon, il te répond trois cents mots qui marchent pour tout le monde.","Tu veux plus de clients ? Sinon, il te répond 300 mots qui marchent pour tout le monde."),
('role','etapes',"Fais-en ton associé. Un rôle : stratège, qui ne dit pas oui à tout. Ton contexte : ce que tu vends.",None),
('mission','etapes',"La mission : pose-moi les cinq questions qui changent ta stratégie. La limite : aucun conseil avant mes réponses.","La mission : pose-moi les 5 questions qui changent ta stratégie. La limite : aucun conseil avant mes réponses."),
('reponses','explication',"Il demande tes ventes, ton prix, tes appels, ton temps. Tu réponds avec des chiffres.",None),
('levier','affirmation',"Puis tu exiges un seul levier. Deux essais sur trois : signe plus d'appels, avant de poster plus.","Puis tu exiges un seul levier. 2 essais sur 3 : signe plus d'appels, avant de poster plus."),
('honnete','accroche',"Mais surprise : trois fois sur trois, il dit que ton objectif ne tient pas comme ça !","Mais surprise : 3 fois sur 3, il dit que ton objectif ne tient pas comme ça !"),
('piege','calme',"Ce n'est pas une garantie. Regarde ton chiffre chaque vendredi.",None),CTA("prompt","PROMPT")]),
}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},avant=dict(fin=.35),fin=1.3);json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
        print(f,sum(len(v.split()) for v in o['voix'].values()),'mots')
