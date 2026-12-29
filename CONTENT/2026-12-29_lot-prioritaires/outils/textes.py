# Textes parlés du lot. python3 outils/textes.py → <film>/contenu.json (voix, sous) ; colonnes : id, humeur, voix, sous-titre si différent
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CTA=lambda m:('fin','appel',f"Commente {m}, je t'envoie le système à copier-coller.",None)
F={
'66-sept':dict(polo='marine',cote='d',t=[
('hook','accroche',"Demande un nombre au hasard à Claude : c’est sept !","Demande un nombre au hasard à Claude : c’est 7 !"),
('mur','etapes',"On a essayé trente fois, sur ses trois modèles. Trente fois, il a répondu sept !","On a essayé 30 fois, sur ses 3 modèles. 30 fois, il a répondu 7 !"),
('boutique','explication',"C'est drôle… sauf quand tu lui demandes un nom pour ta boutique de bougies.",None),
('ambre','negation',"Neuf fois sur dix, il propose le même : Lueur d'Ambre. À toi, et peut-être aussi à ta concurrente !","9 fois sur 10, il propose le même : Lueur d'Ambre. À toi, et peut-être aussi à ta concurrente !"),
('cause','calme',"Pourquoi ? Parce qu'il te donne la réponse la plus attendue, pas la plus originale.",None),
('phrase','etapes',"Alors ajoute ça : interdis les noms que tout le monde proposerait. Et donne-m'en dix, jolis, où on devine la bougie.","Alors ajoute ça : interdis les noms que tout le monde proposerait. Et donne-m'en 10, jolis, où on devine la bougie."),
('zero','affirmation',"Et là, dix noms, tous différents : Cire de Novembre, Mèche de Lin… Plus une seule Lueur d'Ambre !","Et là, 10 noms, tous différents : Cire de Novembre, Mèche de Lin… Plus une seule Lueur d'Ambre !"),
('clientes','explication',"Et si tu lui dis qui sont tes clientes, des étudiantes qui révisent la nuit, il trouve : La Mèche Studieuse. Là, c'est ta boutique !",None),CTA('SEPT')]),
'67-entree':dict(polo='bordeaux',cote='g',t=[
('hook','accroche',"Tu appuies sur Entrée. Il se passe quoi, là-dessous ?",None),
('coupe','etapes',"D'abord, ta phrase tombe, et elle est coupée en petits morceaux.",None),
('nombres','explication',"Ensuite, chaque morceau devient des nombres. Et les mots qui vont ensemble se rapprochent.",None),
('devine','etapes',"Et là, Claude cherche le mot suivant. Le matin, je bois un… café ! On a essayé vingt fois. Vingt fois, café.","Et là, Claude cherche le mot suivant. Le matin, je bois un… café ! On a essayé 20 fois. 20 fois, café."),
('boucle','affirmation',"Il pose ce mot, et il recommence. Un mot, puis un autre, jusqu'au point final.",None),
('banal','negation',"Sauf que si tu écris : mon entreprise vend des… il répond : produits. Il ne te connaît pas, alors il met le mot le plus banal !",None),
('detail','accroche',"Ajoute juste une phrase : mes clients courent des marathons. Et là, il répond : chaussures. Vingt fois sur vingt !","Ajoute juste une phrase : mes clients courent des marathons. Et là, il répond : chaussures. 20 fois sur 20 !"),
('piege','explication',"Donc avant d'appuyer, donne-lui un vrai détail. Et vérifie les faits, parce qu'un mot probable, c'est pas toujours un mot vrai.",None),CTA('ENTRÉE')]),
'68-codes':dict(polo='noir',cote='d',t=[
('hook','accroche',"Les codes secrets de Claude ? On les a testés !",None),
('regle','explication',"Cinq codes très partagés. La même question, avec et sans le code, huit fois à chaque fois.","5 codes très partagés. La même question, avec et sans le code, 8 fois à chaque fois."),
('god','negation',"Le premier, godmode, il doit débloquer Claude. Résultat : l'aiguille ne bouge pas. Ça ne change rien !",None),
('ghost','etapes',"Ghost, c'est pour un texte qui ne sent plus l'IA. Sauf que cinq fois sur huit, les emojis sont encore là !","Ghost, c'est pour un texte qui ne sent plus l'IA. Sauf que 5 fois sur 8, les emojis sont encore là !"),
('l99','explication',"L quatre-vingt-dix-neuf, c'est la réponse d'expert. Il tranche plus souvent, mais il parle plus longtemps.","L99, c'est la réponse d'expert. Il tranche plus souvent, mais il parle plus longtemps."),
('ooda','affirmation',"Ouda, lui, il marche : ta réponse arrive rangée en quatre étapes, à chaque fois.","OODA, lui, il marche : ta réponse arrive rangée en 4 étapes, à chaque fois."),
('ultra','affirmation',"Et ultrathink ? Il réfléchit vraiment plus ! C'est le seul code officiel, et c'est dans Claude Code.",None),
('phrase','accroche',"Mais le plus fort, c'est pas un code. C'est une phrase : commence par oui ou non, puis donne la raison. Huit fois sur huit, et plus court !","Mais le plus fort, c'est pas un code. C'est une phrase : commence par oui ou non, puis donne la raison. 8 fois sur 8, et plus court !"),CTA('CODES')]),
'69-valise':dict(polo='vert',cote='g',t=[
('hook','accroche',"Ton quota Claude fond ? C'est ta conversation !",None),
('valise','explication',"Imagine une valise. À chaque message, Claude la rouvre, et il relit tout depuis le début.",None),
('douze','etapes',"On a posé douze petites questions à la suite. À la fin, il avait relu soixante et un mille morceaux de mots !","On a posé 12 petites questions à la suite. À la fin, il avait relu 61 000 morceaux de mots !"),
('groupe','accroche',"Ensuite, on a mis les douze questions dans un seul message. Tu sais combien ? Deux mille sept cents !","Ensuite, on a mis les 12 questions dans un seul message. Tu sais combien ? 2 700 !"),
('un','etapes',"Donc, premier réflexe : tu groupes tes questions.",None),
('deux','explication',"Deuxième réflexe : tu changes de sujet ? Nouvelle discussion. Sinon, tu traînes tes vieux messages pour rien.",None),
('doute','calme',"Mais tu vas perdre tout ce qu'il sait ? Non !",None),
('trois','affirmation',"Avant de partir, tu lui demandes : « Résume tout en cinq lignes. » Tu colles ça dans la nouvelle discussion, et tu voyages léger.","Avant de partir, tu lui demandes : « Résume tout en 5 lignes. » Tu colles ça dans la nouvelle discussion, et tu voyages léger."),CTA('VALISE')]),
'70-carte':dict(polo='anthracite',cote='d',t=[
('hook','accroche',"L'État a ouvert ses données. Branche Claude dessus !",None),
('situation','explication',"Imagine : tu vends en ligne des accessoires pour voitures électriques. Tu fais ta pub où ?",None),
('demande','etapes',"Tu connectes Claude aux données publiques, et tu demandes : où est-ce qu'il y a le plus de voitures électriques ?",None),
('nombre','affirmation',"Quarante secondes après, la France se lève. Et en tête, les Bouches-du-Rhône : presque cinquante-huit mille voitures !","40 secondes après, la France se lève. Et en tête, les Bouches-du-Rhône : presque 58 000 voitures !"),
('attends','negation',"Donc tu fais ta pub à Marseille ? Attends. Demande aussi la proportion, et tout change !",None),
('part','accroche',"Premier, les Hauts-de-Seine : presque huit voitures sur cent. Et troisième, surprise : la Haute-Corse !","1er, les Hauts-de-Seine : presque 8 voitures sur 100. Et 3e, surprise : la Haute-Corse !"),
('sept','etapes',"Sept départements sont dans les deux classements. C'est par là que tu commences.","7 départements sont dans les 2 classements. C'est par là que tu commences."),
('piege','explication',"Et demande toujours la date du fichier. Ici, les chiffres datent du premier janvier.","Et demande toujours la date du fichier. Ici, les chiffres datent du 1er janvier."),CTA('CARTE')])}
if __name__=='__main__':
    for f,c in F.items():
        os.makedirs(f'{D}/{f}',exist_ok=True);p=f'{D}/{f}/contenu.json';o=json.load(open(p)) if os.path.exists(p) else {}
        o.update(voix={k:v for k,_,v,_ in c['t']},sous={k:(s or v).replace("'","’") for k,_,v,s in c['t']},avant=dict(fin=.35),fin=1.3);json.dump(o,open(p,'w'),ensure_ascii=False,indent=1)
        print(f,sum(len(v.split()) for v in o['voix'].values()),'mots')
