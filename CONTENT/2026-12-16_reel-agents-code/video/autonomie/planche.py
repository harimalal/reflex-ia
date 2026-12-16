import textwrap, sys
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/opentype/inter/'
def font(sz,b=True): return ImageFont.truetype(F+('Inter-Black.otf' if b else 'Inter-Medium.otf'),sz)
TIMES=['0 s','0,5 s','1 s','2 s','3 s','5 s','raccord','boucle']
CAP={
'A':[("(silence, couverture)","Couverture : « Tu lances. Tu pars. Il livre. » + ticket #142, REFLEX·IA ici seulement","silence"),
 ("(silence)","Couverture, ticket « bien cadré » prêt","montée légère"),
 ("« Tu lances. »","Ligne 1 allumée, le curseur pixel vise « Lancer l'agent »","voix, clic à 1,45 s"),
 ("« Tu pars. »","Le ticket passe en « Agent au travail », la fenêtre de l'agent se ferme","whoosh de fermeture"),
 ("« Il livre. »","Notification « Pull request prête » (reconstitution)","ding"),
 ("« À une condition : une tâche bien cadrée. »","Deux tickets : bug décrit ✓ / « Améliore l'appli » ?","swipe"),
 ("« Sixième : Devin. »","Rail à droite, #6 Devin : autonomie 4/5, fiabilité 3/5, 10 sessions, ≈ 15 %","logos filent au rail + tampon"),
 ("« …avant de déléguer. » (fin du CTA)","Titre du début + PR prête + CTA doré : même image qu'à l'ouverture, résultat atteint","ding doré")],
'B':[("(silence, couverture)","Couverture : même titre, 6 logos en vrac (barres à 0 %)","silence"),
 ("(silence)","Couverture, logos qui flottent","montée légère"),
 ("« Tu lances. »","Ligne 1 allumée, les 6 agents démarrent, une barre chacun","6 petits tics"),
 ("« Tu pars. »","Les barres avancent seules, à des vitesses différentes","tics espacés"),
 ("« Il livre. »","Les PR sortent : pastille « PR » sur chaque logo","ding par PR"),
 ("« À une condition : une tâche bien cadrée. »","Deux tickets : bug décrit ✓ / « Améliore l'appli » ?","swipe"),
 ("« Sixième : Devin. »","Raccord direct : les logos en vrac sont déjà prêts à filer au rail","logos filent au rail + tampon"),
 ("« …avant de déléguer. » (fin du CTA)","Titre du début + 6 PR prêtes + CTA doré : miroir de l'ouverture","ding doré")],
'C':[("(silence, couverture)","Couverture : « Il code pendant que tu… » (phrase coupée), 6 logos en vrac","silence"),
 ("(silence)","Couverture, logos qui flottent","montée légère"),
 ("« Il code pendant que tu… »","Phrase en suspens, les 6 agents démarrent","tics"),
 ("« …que tu… » (coupe à 2,5 s)","Les barres avancent, le texte reste en suspens","coupe sèche + flash blanc"),
 ("« …fais autre chose. »","Cut : agenda « 14:00 Réunion client », les 6 agents en petit continuent","silence puis ding discret"),
 ("« À une condition : une tâche bien cadrée. »","Deux tickets : bug décrit ✓ / « Améliore l'appli » ?","swipe"),
 ("« Sixième : Devin. »","Même raccord que A et B","logos filent au rail + tampon"),
 ("« …avant de déléguer. » (fin du CTA)","« …pendant que tu fais autre chose. » enfin complet, agenda + CTA doré","ding doré")]}
TITLE={'A':('A','« Tu lances. Tu pars. Il livre. »','cadre : ticket → fenêtre fermée → pull request (référence)'),
 'B':('B','« Tu lances. Tu pars. Il livre. »','variable changée vs A : le cadre visuel = 6 agents en parallèle (raccord direct avec le rail)'),
 'C':('C','« Il code pendant que tu… » (cut) « …fais autre chose. »','variable changée vs B : la ligne dite = phrase coupée, récompense retardée de ≈ 1,2 s (cadre de B conservé)')}
C=8;TW=300;TH=int(TW*16/9);G=22;LW=0;CH=200;HEAD=210;RH=110
W=C*TW+(C+1)*G;H=HEAD+3*(RH+TH+CH+20)+30
im=Image.new('RGB',(W,H),'#F3F6FB');d=ImageDraw.Draw(im)
d.text((30,20),'Autonomie',font=font(110),fill='#0E1220')
d.text((30,148),'3 ouvertures rivales · 6 premières secondes + raccord au rang 6 + dernière image · charte C, pastel · chaque ouverture change UNE variable par rapport à la précédente',font=font(28,False),fill='#5A6275')
def wrap(t,n): return textwrap.wrap(t,n) or ['']
for r,v in enumerate('ABC'):
    y0=HEAD+r*(RH+TH+CH+20)
    d.text((G,y0),TITLE[v][0],font=font(96),fill='#0E1220')
    d.text((G+110,y0+6),TITLE[v][1],font=font(38),fill='#0E1220')
    d.text((G+110,y0+56),TITLE[v][2],font=font(25,False),fill='#5A7FB8')
    for c in range(C):
        x=G+c*(TW+G);y=y0+RH
        im.paste(Image.open(f'frames/{v}-{c}.png').resize((TW,TH),Image.LANCZOS),(x,y));d.rectangle((x,y,x+TW-1,y+TH-1),outline='#C8D2E4',width=2)
        d.text((x,y+TH+8),f'26{v}-{c+1} · {TIMES[c]}',font=font(24),fill='#0E1220')
        a,b,s=CAP[v][c];yy=y+TH+40
        for l in wrap(a,38)[:2]: d.text((x,yy),l,font=font(17),fill='#0E1220');yy+=22
        for l in wrap(b,38)[:3]: d.text((x,yy),l,font=font(17,False),fill='#5A7FB8');yy+=22
        for l in wrap('son : '+s,38)[:1]: d.text((x,yy),l,font=font(16,False),fill='#7A8396')
im.save('../../planche-26-autonomie.png');print(im.size)
