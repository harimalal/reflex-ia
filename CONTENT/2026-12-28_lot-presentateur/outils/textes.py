# Textes parlés du lot. python3 textes.py → <film>/contenu.json (voix, sous) ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=lambda m:('fin','appel',f"Commente {m}, je t'envoie le système à copier-coller.",None)
F={
'60-reservations':dict(polo='marine',cote='g',t=[
('hook','accroche',"Tu veux une page de réservation, sans coder ?",None),
('situation','explication',"Aujourd'hui, un client veut un appel, et vous échangez dix messages pour trouver une heure.","Aujourd'hui, un client veut un appel, et vous échangez 10 messages pour trouver une heure."),
('demande','etapes',"Alors tu dis à Claude : fais-moi une page où mes clients réservent un appel.",None),
('page','affirmation',"Et voilà ta page. Lina choisit mardi, quatorze heures, elle confirme : c'est réservé !","Et voilà ta page. Lina choisit mardi, 14 heures, elle confirme : c'est réservé !"),
('double','negation',"Sauf que Hugo arrive, il choisit la même heure… et ta page lui dit oui aussi !",None),
('correction','etapes',"Pas de panique, tu ajoutes une seule phrase : un créneau déjà pris doit disparaître.",None),
('resultat','affirmation',"Cette fois, mardi quatorze heures est barré. Hugo doit choisir une autre heure !","Cette fois, mardi 14 heures est barré. Hugo doit choisir une autre heure !"),
('piege','explication',"Donc avant de partager ta page, réserve deux fois toi-même. C'est là que tu vois si ça casse !","Donc avant de partager ta page, réserve 2 fois toi-même. C'est là que tu vois si ça casse !"),CTA('APPEL')]),
'61-mails':dict(polo='bordeaux',cote='d',t=[
('hook','accroche',"Tu passes encore ta matinée à trier tes mails ?",None),
('situation','explication',"Ce matin, tu en as douze. Un remboursement, un devis, des pubs, tout est mélangé.","Ce matin, tu en as 12. Un remboursement, un devis, des pubs, tout est mélangé."),
('demande','etapes',"Relie ta boîte à Claude, et dis-lui : chaque matin, trie mes mails et prépare les réponses. N'envoie rien.",None),
('tri','affirmation',"Le temps de ton café, c'est rangé : trois pour toi, quatre réponses déjà prêtes, et cinq classés.","Le temps de ton café, c'est rangé : 3 pour toi, 4 réponses déjà prêtes, et 5 classés."),
('doute','explication',"Mais est-ce qu'il peut rater un message important ? Regarde celui de Lina.",None),
('merci','calme',"Il dit : merci, bien reçu. Toi, tu l'aurais classé direct !",None),
('surprise','accroche',"Sauf que tout en bas, elle écrit : au fait, ton lien de paiement ne marche plus !",None),
('tete','affirmation',"Et Claude l'a mis tout en haut de ta pile, parce que sans ce lien, personne ne peut te payer.",None),
('piege','etapes',"Garde juste une règle : il prépare, tu relis, et c'est toi qui envoies.",None),CTA('CAFÉ')]),
'62-cinq-posts':dict(polo='vert',cote='g',t=[
('hook','accroche',"Tu fais une vidéo, et tu ne la postes qu'une fois ?",None),
('situation','explication',"Celle-là, on l'a vraiment faite. Elle dure trente-huit secondes, et il y a cinq posts cachés dedans !","Celle-là, on l'a vraiment faite. Elle dure 38 secondes, et il y a 5 posts cachés dedans !"),
('demande','etapes',"Donne le texte de ta vidéo à Claude, et dis : trouve cinq idées différentes dedans, et fais un post avec chacune.","Donne le texte de ta vidéo à Claude, et dis : trouve 5 idées différentes dedans, et fais un post avec chacune."),
('doute','negation',"Mais du coup, tu vas répéter cinq fois la même chose ? Pas du tout, regarde.","Mais du coup, tu vas répéter 5 fois la même chose ? Pas du tout, regarde."),
('un','etapes',"Les mots à enlever de ton mail, ça fait un carrousel. Ton oubli, ça fait une histoire pour LinkedIn.",None),
('deux','etapes',"Tes trois conseils courts partent sur X, et la vérification devient un e-mail.","Tes 3 conseils courts partent sur X, et la vérification devient un e-mail."),
('surprise','affirmation',"Et le meilleur, c'est la dernière : ta première phrase devient ta miniature !",None),
('piege','explication',"Avant de poster, relis chaque texte à voix haute. Si tu ne le dirais pas, change-le !",None),CTA('CINQ')]),
'63-duel':dict(polo='noir',cote='g',t=[
('hook','accroche',"Pour suivre tes clients, tu prends un tableur ou Notion ?",None),
('situation','calme',"Les deux sont gratuits pour commencer quand tu es seul. Donc ce n'est pas le prix qui va t'aider.",None),
('un','etapes',"Première question : combien on te doit ? Là, le tableur est imbattable. Il additionne tout, tout seul.",None),
('deux','negation',"Mais deuxième question : Lina t'a dit quoi, mardi ? Dans ta petite case, on ne voit plus rien !",None),
('notion','affirmation',"Dans Notion, Lina a sa page entière : l'appel, le devis, et le jour où tu dois la relancer.",None),
('demande','etapes',"Tu hésites encore ? Montre ta liste à Claude, et demande : tableur ou Notion, lequel me fait gagner du temps ?",None),
('verdict','affirmation',"Ici, il a répondu Notion : il y a un seul calcul, mais quatre clients à rappeler !","Ici, il a répondu Notion : il y a un seul calcul, mais 4 clients à rappeler !"),
('piege','explication',"Surtout, ne garde pas les deux, sinon tu ne sauras plus quelle liste est à jour.",None),CTA('DUEL')]),
'64-brouillon':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"Ta page de vente est encore en brouillon ?",None),
('situation','calme',"Regarde celui-là : coaching visio, quatre séances, mettre un bouton. Personne ne va acheter ça !","Regarde celui-là : coaching visio, 4 séances, mettre un bouton. Personne ne va acheter ça !"),
('demande','etapes',"Donne-le à Claude, et dis : transforme mon brouillon en page de vente, et dis-moi ce qui manque.",None),
('montage','affirmation',"Le titre se pose, tes quatre séances se rangent, ton bouton arrive. On dirait que c'est fini !","Le titre se pose, tes 4 séances se rangent, ton bouton arrive. On dirait que c'est fini !"),
('trou','negation',"Sauf qu'il y a un trou rouge au milieu de ta page. Tu sais ce que c'est ?",None),
('prix','explication',"C'est ton prix ! Dans ton brouillon, tu avais écrit : pas cher, avec deux points d'interrogation.","C'est ton prix ! Dans ton brouillon, tu avais écrit : pas cher, avec 2 points d'interrogation."),
('fini','affirmation',"Claude ne l'invente pas, il te le demande. Tu mets deux cent quarante euros, et là, ta page est prête.","Claude ne l'invente pas, il te le demande. Tu mets 240 euros, et là, ta page est prête."),
('piege','etapes',"Avant de l'envoyer, ouvre-la sur ton téléphone, parce que tes clients la liront là.",None),CTA('BROUILLON')]),
'65-notes':dict(polo='bordeaux',cote='d',t=[
('hook','accroche',"Ta réunion est finie, mais qui fait quoi ?",None),
('situation','explication',"Toi, tu as une page de gribouillis. Et demain, plus personne ne se souviendra de rien !",None),
('demande','etapes',"Prends ta page en photo, donne-la à Claude, et dis : fais la liste, qui fait quoi, et pour quand.",None),
('liste','affirmation',"Il lit ton écriture : Lina fait le devis pour vendredi, Hugo finit la page lundi, et toi, tu rappelles le client.",None),
('doute','calme',"C'est tout ? Non ! Il reste une ligne, et devant, il n'y a aucun prénom.",None),
('facture','accroche',"C'est la facture ! Tout le monde a dit oui oui, il faut. Mais personne ne l'a prise !",None),
('enjeu','negation',"Et c'est justement elle qui te fait payer. Alors tu mets un prénom devant, tout de suite.",None),
('piege','etapes',"Envoie la liste le jour même, et relis bien les dates : il peut mal lire ton écriture.",None),CTA('NOTES')])}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';v=json.load(open(p)) if os.path.exists(p) else {}
        v['voix']={k:t for k,_,t,_ in c['t']};v['sous']={k:(s or t).replace("'","’") for k,_,t,s in c['t']};v.setdefault('avant',{'fin':.35});v.setdefault('fin',1.3)
        json.dump(v,open(p,'w'),ensure_ascii=False,indent=1)
