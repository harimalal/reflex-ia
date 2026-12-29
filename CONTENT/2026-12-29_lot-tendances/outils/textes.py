# Textes parlés du lot. python3 outils/textes.py → <film>/contenu.json (voix, sous) ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=lambda m:('fin','appel',f"Commente {m}, je t'envoie le système à copier-coller.",None)
F={
'71-style':dict(polo='bordeaux',cote='g',t=[
('hook','accroche',"Arrête de demander à Claude d'humaniser tes mails !",None),
('situation','explication',"Claude écrit un mail pour ta formation. Ça sent l'IA, alors tu lui dis : humanise !",None),
('test','etapes',"On a essayé douze fois. Douze fois, il commence par « Bonjour », et il vouvoie tes clients.","On a essayé 12 fois. 12 fois, il commence par « Bonjour », et il vouvoie tes clients."),
('cause','negation',"Il écrit comme un humain, d'accord. Mais pas comme toi ! Normal, il ne t'a jamais lu.",None),
('geste','etapes',"Donc colle-lui un vrai mail à toi, et dis-lui : copie ma façon d'écrire.",None),
('mots','explication',"Ensuite, donne-lui tes mots interdits : ravi, n'hésite pas, accompagner. Allez, dehors !",None),
('resultat','affirmation',"Et là, douze fois sur douze : « Salut, petit mot rapide ». Il a même repris ta signature !","Et là, 12 fois sur 12 : « Salut, petit mot rapide ». Il a même repris ta signature !"),
('piege','calme',"Relis quand même les dates et les prix. Et n'écris plus jamais « humanise » !",None),CTA('STYLE')]),
'72-poli':dict(polo='vert',cote='d',t=[
('hook','accroche',"T'as déjà été méchant avec ton IA ? On a testé !",None),
('regle','explication',"On lui a posé les mêmes calculs sur quatre tons : poli, normal, sec, et carrément méchant.","On lui a posé les mêmes calculs sur 4 tons : poli, normal, sec, et carrément méchant."),
('bouton','etapes',"Trente essais par ton. On change juste le ton, et on compte les bonnes réponses.","30 essais par ton. On change juste le ton, et on compte les bonnes réponses."),
('score','affirmation',"Poli : trente sur trente ! Méchant ? Trente sur trente aussi ! Et sec ? Vingt-neuf, autant dire pareil.","Poli : 30 sur 30 ! Méchant ? 30 sur 30 aussi ! Et sec ? 29, autant dire pareil."),
('relance','accroche',"Sur ces calculs, le ton ne change rien. Ce qui change tout, c'est la consigne !",None),
('objet','negation',"Demande-lui l'objet d'un mail pour ta promo. Même avec « merci infiniment », il écrit cinquante-trois caractères. Trop long pour un téléphone !","Demande-lui l'objet d'un mail pour ta promo. Même avec « merci infiniment », il écrit 53 caractères. Trop long pour un téléphone !"),
('limite','affirmation',"Maintenant, ajoute : trente-cinq caractères maximum. Douze essais, et douze fois, ça rentre !","Maintenant, ajoute : 35 caractères maximum. 12 essais, et 12 fois, ça rentre !"),
('morale','calme',"Donc reste poli si tu veux. Mais surtout, donne-lui une limite : trente-cinq caractères, trois idées, cinq lignes.","Donc reste poli si tu veux. Mais surtout, donne-lui une limite : 35 caractères, 3 idées, 5 lignes."),CTA('LIMITE')]),
'73-pince':dict(polo='marine',cote='g',t=[
('hook','accroche',"Claude envoie tes clients chez ton concurrent !",None),
('situation','explication',"Une cliente lui demande : quel sac pour prendre l'avion avec mon ordinateur ?",None),
('deux','etapes',"Il lit deux pages. La tienne dit : qualité exceptionnelle, design unique. L'autre donne la taille, et la place pour l'ordinateur.","Il lit 2 pages. La tienne dit : qualité exceptionnelle, design unique. L'autre donne la taille, et la place pour l'ordinateur."),
('score','negation',"On a essayé quarante fois. Et quarante fois, il a choisi l'autre !","On a essayé 40 fois. Et 40 fois, il a choisi l'autre !"),
('cher','accroche',"Le pire ? Ton sac était moins cher. Et même plus léger, mais ta page ne le disait pas !",None),
('faits','etapes',"Alors on a enlevé les compliments, et on a mis des faits : la taille, le poids, l'ordinateur qui rentre dedans.",None),
('resultat','affirmation',"Même question, quarante nouveaux essais. Cette fois, quarante fois, c'est toi !","Même question, 40 nouveaux essais. Cette fois, 40 fois, c'est toi !"),
('piege','calme',"Mais n'écris que des choses vraies. Si l'ordinateur ne rentre pas, ta cliente te le renvoie !",None),CTA('PAGE')]),
'74-casiers':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"Un secret confié à ChatGPT ? Vérifie trois endroits !","Un secret confié à ChatGPT ? Vérifie 3 endroits !"),
('situation','explication',"Tu lui as parlé d'un client, d'un contrat, de tes chiffres. Tu supprimes la discussion, et tu te dis : c'est réglé.",None),
('attends','negation',"Sauf que non. Il reste trois casiers : deux à vider, un à attendre.","Sauf que non. Il reste 3 casiers : deux à vider, un à attendre."),
('memoire','etapes',"Le premier, c'est la mémoire. Ce qu'il a retenu peut rester ! Va dans Réglages, Personnalisation, et efface-le.","Le 1er, c'est la mémoire. Ce qu'il a retenu peut rester ! Va dans Réglages, Personnalisation, et efface-le."),
('fichiers','explication',"Le deuxième, c'est la bibliothèque. Ton contrat peut être rangé là, à part. Supprime-le aussi !","Le 2e, c'est la bibliothèque. Ton contrat peut être rangé là, à part. Supprime-le aussi !"),
('liens','etapes',"Et le troisième, personne n'y pense : même supprimée, la discussion peut rester trente jours chez OpenAI. Et là, tu ne peux qu'attendre !","Et le 3e, personne n'y pense : même supprimée, la discussion peut rester 30 jours chez OpenAI. Et là, tu ne peux qu'attendre !"),
('temporaire','affirmation',"Donc la prochaine fois, enlève le nom avant d'écrire. Pas « Studio Volt », juste « mon client ».",None),
('piege','calme',"Ce que tu ne lui donnes pas, il n'en reste rien !",None),CTA('CASIER')]),
'75-reglages':dict(polo='noir',cote='g',t=[
('hook','accroche',"Claude répond à côté ? Colle ces trois phrases !","Claude répond à côté ? Colle ces 3 phrases !"),
('situation','negation',"Demande-lui une idée pour vendre plus en janvier. Il te sort plus de deux cents mots, valables pour n'importe qui.","Demande-lui une idée pour vendre plus en janvier. Il te sort plus de 200 mots, valables pour n'importe qui."),
('ou','explication',"Va dans les réglages, et cherche la case Instructions. Mais elle est vide ! C'est ça, le problème.",None),
('un','etapes',"Première phrase : qui tu es. Je vends des cours de yoga en ligne, à des mamans débordées.","1re phrase : qui tu es. Je vends des cours de yoga en ligne, à des mamans débordées."),
('deux','etapes',"Deuxième phrase : comment il répond. Moins de quatre-vingts mots, et une seule idée.","2e phrase : comment il répond. Moins de 80 mots, et une seule idée."),
('trois','accroche',"Et la troisième, c'est la plus forte : s'il te manque une info, demande-moi au lieu de deviner.","Et la 3e, c'est la plus forte : s'il te manque une info, demande-moi au lieu de deviner."),
('resultat','affirmation',"Même question. Et là : un défi, sept jours, dix minutes de yoga par jour. Trois fois plus court ! Et sa question est précise : as-tu déjà une liste e-mail ?","Même question. Et là : un défi, 7 jours, 10 minutes de yoga par jour. 3 fois plus court ! Et sa question est précise : as-tu déjà une liste e-mail ?"),
('piege','calme',"Et si ton activité change, change la phrase. Sinon, il conseille ton ancienne boîte !",None),CTA('RÉGLAGE')]),
'76-avion':dict(polo='bordeaux',cote='d',t=[
('hook','accroche',"Tes clients comprennent rien ? Dis ça à Claude !",None),
('situation','explication',"Ta cliente doit relier son nom de domaine à sa boutique. Claude lui explique, avec des phrases qui montent à trente mots.","Ta cliente doit relier son nom de domaine à sa boutique. Claude lui explique, avec des phrases qui montent à 30 mots."),
('perdue','negation',"Elle lit tout. Elle ne comprend rien. Et elle t'appelle !",None),
('regle','etapes',"Dans l'aviation, il y a une règle pour ça : vingt mots maximum par phrase, et une seule action à la fois.","Dans l'aviation, il y a une règle pour ça : 20 mots maximum par phrase, et une seule action à la fois."),
('phrase','etapes',"Donc tu dis à Claude : réécris ça comme un manuel d'avion. Une action par phrase, vingt mots maximum.","Donc tu dis à Claude : réécris ça comme un manuel d'avion. Une action par phrase, 20 mots maximum."),
('resultat','affirmation',"Ouvrez la rubrique Domaines. Notez les valeurs. Lancez la vérification. Et ça décolle !",None),
('surprise','accroche',"Douze essais, et plus une seule phrase trop longue. Mais surprise : le texte est presque aussi long !","12 essais, et plus une seule phrase trop longue. Mais surprise : le texte est presque aussi long !"),
('morale','calme',"Il est juste plus facile à suivre. Teste les étapes toi-même, une fois, avant de l'envoyer.",None),CTA('AVION')]),
'77-annee':dict(polo='vert',cote='g',t=[
('hook','accroche',"Planifie toute ton année avec Claude !",None),
('demande','explication',"Il te fabrique une page. Et le plus utile, c'est ce qu'elle t'interdit ! Tu lui demandes trois objectifs, douze mois, trois tâches par jour, et l'argent.","Il te fabrique une page. Et le plus utile, c'est ce qu'elle t'interdit ! Tu lui demandes 3 objectifs, 12 mois, 3 tâches par jour, et l'argent."),
('objectifs','etapes',"Et voilà ta page. Tu coches, la barre avance.",None),
('mois','etapes',"Tu cliques sur un mois, tu vois ses semaines.",None),
('argent','negation',"À droite, l'argent : ce que tu avais prévu, et ce qui est vraiment rentré. Ici, il manque deux cent cinquante euros. Ça pique, mais tu le vois !","À droite, l'argent : ce que tu avais prévu, et ce qui est vraiment rentré. Ici, il manque 250 €. Ça pique, mais tu le vois !"),
('secret','accroche',"Et ce qu'elle t'interdit ? Une quatrième tâche ! Il y a trois lignes par jour, et pas une de plus.","Et ce qu'elle t'interdit ? Une 4e tâche ! Il y a 3 lignes par jour, et pas une de plus."),
('piege','calme',"Un seul piège : tout est gardé dans ton navigateur. Sur un autre ordinateur, tes coches ont disparu. Donc ouvre-la toujours sur le même !",None),CTA('ANNÉE')]),
'78-fiches':dict(polo='marine',cote='d',t=[
('hook','accroche',"Huit agents IA ? Arrête, un seul suffit !","8 agents IA ? Arrête, un seul suffit !"),
('situation','explication',"Même ceux qui fabriquent Claude le disent ! Un pour les relances, un pour les devis, un pour les posts… et tu te retrouves avec huit assistants.","Même ceux qui fabriquent Claude le disent ! Un pour les relances, un pour les devis, un pour les posts… et tu te retrouves avec 8 assistants."),
('prix','negation',"Et le jour où ton prix change, tu dois le répéter huit fois !","Et le jour où ton prix change, tu dois le répéter 8 fois !"),
('idee','affirmation',"Leur conseil : un seul assistant, avec des fiches de méthode.",None),
('fiche','etapes',"Une fiche, c'est tout bête. Relancer une facture : le montant, la date, et une seule question. Tu la ranges dans Claude, au rayon Skills.",None),
('test','accroche',"Mais est-ce qu'il ouvre la bonne ? On a rangé huit fiches, et envoyé trente-deux demandes en vrac.","Mais est-ce qu'il ouvre la bonne ? On a rangé 8 fiches, et envoyé 32 demandes en vrac."),
('resultat','affirmation',"« Julie ne m'a toujours pas payé. » Et hop, fiche relance ! Trente et une bonnes sur trente-deux. Et la dernière ? Il a demandé, au lieu de deviner.","« Julie ne m'a toujours pas payé. » Et hop, fiche relance ! 31 bonnes sur 32. Et la dernière ? Il a demandé, au lieu de deviner."),
('morale','calme',"Et ton prix ? Une seule fois, dans tes instructions. Le devis de Paul le reprend tout seul : trois heures, trois cent trente euros. Relis avant d'envoyer !","Et ton prix ? Une seule fois, dans tes instructions. Le devis de Paul le reprend tout seul : 3 heures, 330 €. Relis avant d'envoyer !"),CTA('FICHE')]),
'79-match':dict(polo='noir',cote='g',t=[
('hook','accroche',"Deux IA toutes seules, ça parle de quoi ?","2 IA toutes seules, ça parle de quoi ?"),
('situation','explication',"Tu fais travailler une IA avec une autre ? Regarde bien ! Ici, elles cherchent un nom de newsletter.",None),
('accord','affirmation',"Elles se mettent d'accord en quelques messages. Super, non ?",None),
('merci','negation',"Sauf que personne ne leur a dit d'arrêter. Alors elles n'en finissent plus. Au revoir, et merci à toi ! À bientôt ! À bientôt !",None),
('coupe','etapes',"Vingt-quatre messages, et c'est nous qui avons coupé. Cinq essais, cinq fois pareil !","24 messages, et c'est nous qui avons coupé. 5 essais, 5 fois pareil !"),
('paie','accroche',"Le nom est trouvé, le travail est fini. Mais chaque message coûte, et ces politesses, c'est toi qui les paies !",None),
('regle','etapes',"Le remède tient en une seule phrase : dès que vous êtes d'accord, écrivez le mot fin.","Le remède tient en une seule phrase : dès que vous êtes d'accord, écrivez le mot FIN."),
('resultat','affirmation',"On relance cinq fois. Trois messages, le nom est trouvé, et tout s'arrête !","On relance 5 fois. 3 messages, le nom est trouvé, et tout s'arrête !"),
('piege','calme',"Un piège : elles prennent la première idée venue. Donc demande dix noms avant de choisir.","Un piège : elles prennent la 1re idée venue. Donc demande 10 noms avant de choisir."),CTA('ARRÊT')]),
'80-jumeaux':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"Claude refait toujours le même site. Regarde !",None),
('situation','explication',"On a demandé dix fois la même page à Claude : une appli de rendez-vous pour coachs.","On a demandé 10 fois la même page à Claude : une appli de rendez-vous pour coachs."),
('jumeaux','negation',"Dix fois, le texte à gauche et l'agenda à droite. Et six fois, presque le même titre !","10 fois, le texte à gauche et l'agenda à droite. Et 6 fois, presque le même titre !"),
('violet','explication',"Et le fameux violet des sites IA ? Zéro ! Maintenant, il fait surtout du vert.",None),
('relance','accroche',"Pour en sortir, ajoute trois mots à ta demande : « comme si c'était ».","Pour en sortir, ajoute 3 mots à ta demande : « comme si c'était »."),
('univers','etapes',"Comme si c'était une affiche de concert. Un ticket de cinéma. La couverture d'un magazine !",None),
('morale','affirmation',"C'est la même appli. Mais là, on se souvient de toi !",None),
('piege','calme',"Garde juste ton bouton bien visible. Beau, c'est bien. Mais il faut qu'on clique !",None),CTA('AFFICHE')]),
}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},avant=dict(fin=.35),fin=1.3);json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
        print(f,sum(len(v.split()) for v in o['voix'].values()),'mots')
