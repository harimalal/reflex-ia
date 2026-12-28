# Textes parlés du lot. python3 textes.py → <film>/contenu.json (voix, sous) ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=lambda m:('fin','appel',f"Commente {m}, je t'envoie le système à copier-coller.",None)
F={
'60-reservations':dict(polo='vert',cote='d',t=[
('hook','accroche',"Tu viens de donner quatorze heures à deux clients !","Tu viens de donner 14 h à 2 clients !"),
('situation','explication',"Pourtant, ta page de réservation est toute neuve. Claude te l'a faite avec une seule phrase.",None),
('page','etapes',"Lina arrive, elle choisit mardi, quatorze heures. Elle confirme, c'est réservé !","Lina arrive, elle choisit mardi, 14 heures. Elle confirme, c'est réservé !"),
('double','negation',"Sauf que Hugo arrive juste après, il prend la même heure… et ta page lui dit oui aussi !",None),
('correction','etapes',"Alors tu ajoutes une phrase à Claude : un créneau déjà pris doit disparaître.",None),
('resultat','affirmation',"Et là, quatorze heures est barré. Hugo doit choisir une autre heure !","Et là, 14 heures est barré. Hugo doit choisir une autre heure !"),
('doute','explication',"Mais est-ce que tu en as vraiment besoin ? Pour un simple rendez-vous, Google Agenda le fait déjà, gratuitement.",None),
('piege','etapes',"Ta page à toi, c'est pour poser tes questions. Et avant de la partager, réserve deux fois la même heure !","Ta page à toi, c'est pour poser tes questions. Et avant de la partager, réserve 2 fois la même heure !"),CTA('APPEL')]),
'61-mails':dict(polo='bordeaux',cote='g',t=[
('hook','accroche',"Tu classes ce merci ? Tu vas perdre une vente !",None),
('situation','explication',"Ce matin, tu as douze mails. Lina écrit : merci, bien reçu. Donc toi, tu passes au suivant.","Ce matin, tu as 12 mails. Lina écrit : merci, bien reçu. Donc toi, tu passes au suivant."),
('surprise','negation',"Sauf que tout en bas, elle ajoute : au fait, ton lien de paiement ne marche plus !",None),
('fait','calme',"Et c'est normal de le rater. Au travail, la plupart des mails sont survolés en moins d'une minute.",None),
('demande','etapes',"Alors donne tes mails à Claude, et dis-lui : trie mes mails et prépare les réponses. N'envoie rien.",None),
('tri','affirmation',"Il en met trois pour toi, il prépare quatre brouillons à finir, et il classe les cinq autres.","Il en met 3 pour toi, il prépare 4 brouillons à finir, et il classe les 5 autres."),
('tete','accroche',"Et tout en haut de ta pile, il y a qui ? Lina ! Parce qu'il a lu son mail jusqu'au bout.",None),
('piege','explication',"Garde juste une règle : il prépare, tu relis, et c'est toi qui envoies.",None),CTA('CAFÉ')]),
'62-cinq-posts':dict(polo='marine',cote='d',t=[
('hook','accroche',"Attention, Claude t'invente des souvenirs !",None),
('situation','explication',"On lui a donné le texte d'une vraie vidéo, et on a dit : trouve cinq idées dedans, et fais un post avec chacune.","On lui a donné le texte d'une vraie vidéo, et on a dit : trouve 5 idées dedans, et fais un post avec chacune."),
('un','etapes',"Et ça marche ! Les mots à enlever de ton mail, ça fait un carrousel. Les conseils courts partent sur X.",None),
('deux','affirmation',"La vérification devient un e-mail, et ton idée la plus forte devient ta miniature.",None),
('surprise','negation',"Et ton post LinkedIn ? Il écrit : ma relance ratait, j'oubliais le montant. Sauf que toi, tu n'as jamais dit ça !",None),
('correction','etapes',"Alors tu ajoutes une phrase : n'invente rien sur moi, et si tu veux une histoire, demande-la-moi.",None),
('resultat','affirmation',"Et cette fois, il enlève le faux souvenir, et il te pose la question !",None),
('piege','explication',"Mais relis quand même toutes les phrases qui commencent par je, parce que c'est ton nom en dessous.",None),CTA('CINQ')]),
'63-duel':dict(polo='noir',cote='g',t=[
('hook','accroche',"Tu comptes tes clients, ou tu les rappelles ?",None),
('situation','explication',"C'est ça, la vraie question, quand tu hésites entre un tableur et Notion.",None),
('un','etapes',"Tu veux savoir combien tu as de devis en attente ? Le tableur additionne : trois cent quatre-vingt-dix euros.","Tu veux savoir combien tu as de devis en attente ? Le tableur additionne : 390 euros."),
('deux','negation',"Mais Lina t'a dit quoi, mardi ? Dans ta petite case, la phrase est coupée !",None),
('notion','affirmation',"Dans Notion, Lina a sa page entière : l'appel, le devis, et le jour où tu dois la relancer.",None),
('demande','etapes',"Tu hésites encore ? Montre ta liste à Claude, et demande : lequel me fait gagner du temps ?",None),
('verdict','accroche',"Ici, il a répondu Notion. Il y a un seul calcul, mais quatre clients à rappeler !","Ici, il a répondu Notion. Il y a un seul calcul, mais 4 clients à rappeler !"),
('piege','explication',"Surtout, ne garde pas les deux, sinon tu ne sauras plus quelle liste est à jour.",None),CTA('DUEL')]),
'64-brouillon':dict(polo='bordeaux',cote='d',t=[
('hook','accroche',"Ta page de vente a un trou en plein milieu !",None),
('situation','explication',"Au départ, tu as un brouillon : coaching visio, quatre séances, mettre un bouton.","Au départ, tu as un brouillon : coaching visio, 4 séances, mettre un bouton."),
('demande','etapes',"Tu le donnes à Claude, et tu dis : transforme-le en page de vente, et dis-moi ce qui manque.",None),
('montage','affirmation',"Le titre se pose, tes séances se rangent, ton bouton arrive. On dirait que c'est fini !",None),
('prix','negation',"Sauf que là, il laisse un trou. Tu sais pourquoi ? Il manque ton prix ! Toi, tu avais écrit : pas cher, avec deux points d'interrogation.","Sauf que là, il laisse un trou. Tu sais pourquoi ? Il manque ton prix ! Toi, tu avais écrit : pas cher, avec 2 points d'interrogation."),
('loi','accroche',"Et le pire, c'est qu'en France, si tu vends à des particuliers, donner ton prix est obligatoire !",None),
('fini','etapes',"Donc tu mets deux cent quarante euros. Et il te réclame encore deux choses : le lien du bouton, et la durée d'une séance.","Donc tu mets 240 euros. Et il te réclame encore 2 choses : le lien du bouton, et la durée d'une séance."),
('piege','explication',"Alors demande toujours ce qui manque, parce que sinon, il peut l'inventer à ta place.",None),CTA('BROUILLON')]),
'65-notes':dict(polo='vert',cote='g',t=[
('hook','accroche',"Ta réunion est finie, et personne ne fait rien !",None),
('situation','explication',"Pourtant, tout le monde a dit oui. Et toi, tu as une page de gribouillis.",None),
('demande','etapes',"Prends-la en photo, donne-la à Claude, et dis : fais la liste, qui fait quoi, et pour quand.",None),
('liste','affirmation',"Regarde : Lina fait le devis pour vendredi, Hugo finit la page lundi, et toi, tu rappelles le client.",None),
('doute','negation',"Mais tu le rappelles quand ? Personne ne l'a écrit !",None),
('facture','accroche',"Et la dernière ligne, c'est pire. C'est la facture, et devant, il n'y a aucun prénom !",None),
('enjeu','explication',"Tout le monde a dit : oui oui, il faut. Et c'est justement elle qui te fait payer.",None),
('piege','etapes',"Alors mets un prénom et une date partout. Et relis, parce qu'il peut mal lire ton écriture.",None),CTA('NOTES')])}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';v=json.load(open(p)) if os.path.exists(p) else {}
        v['voix']={k:t for k,_,t,_ in c['t']};v['sous']={k:(s or t).replace("'","’") for k,_,t,s in c['t']};v.setdefault('avant',{'fin':.35});v.setdefault('fin',1.3)
        json.dump(v,open(p,'w'),ensure_ascii=False,indent=1)
