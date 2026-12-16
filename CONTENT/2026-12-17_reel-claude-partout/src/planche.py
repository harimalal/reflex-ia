import textwrap
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/opentype/inter/'
def font(sz,b=True): return ImageFont.truetype(F+('Inter-Black.otf' if b else 'Inter-Medium.otf'),sz)
TIMES=['0 s','0,5 s','1 s','2 s','3 s','5 s','raccord','boucle']
COM=[("« Tout tient dans un dossier : .claude. »","Relance : le dossier s'ouvre, la vraie arborescence de reflex-ia s'écrit ligne à ligne","tics par ligne"),
 ("« Il relit tes règles à chaque session. »","Bloc 1 « La mémoire » : CLAUDE.md réel qui s'écrit","frappe clavier"),]
CAP={
'A':[("(silence, couverture)","Couverture : titre + ordinateur ouvert, terminal Claude Code. REFLEX·IA ici seulement","silence"),
 ("(silence)","Couverture, curseur qui clignote dans le terminal","montée légère"),
 ("« Ordi fermé. »","Ligne 1 allumée, le curseur pixel vise le capot","voix"),
 ("« …fermé. »","Le capot se ferme : écran éteint","clac sec"),
 ("« Tes skills tournent encore. »","Le téléphone glisse : session cloud en cours, CLAUDE.md lu, skill et agents chargés","whoosh + 4 tics"),
 COM[0],COM[1],
 ("« …et ton ordi peut rester fermé. »","Miroir : ordi fermé + téléphone + CTA doré","ding doré")],
'B':[("(silence, couverture)","Couverture : même titre, grand dossier .claude fermé","silence"),
 ("(silence)","Couverture, le dossier respire","montée légère"),
 ("« Ordi fermé. »","Le dossier s'ouvre : 4 pièces en vrac (mémoire, skill, 2 agents)","pop × 4"),
 ("« …fermé. »","Les pièces sont jetées dans le dossier (chute + rebond)","impacts"),
 ("« Tes skills tournent encore. »","Le dossier saute ordinateur → navigateur → téléphone","3 whoosh"),
 COM[0],COM[1],
 ("« …et ton ordi peut rester fermé. »","Miroir : les 3 appareils, dossier sur le téléphone, CTA doré","ding doré")],
'C':[("(silence, couverture)","Couverture : « Claude Code, pas que pour coder. », dossier fermé + 2 lignes de code","silence"),
 ("(silence)","Couverture","montée légère"),
 ("« Claude Code, »","Même cadre que B : le dossier s'ouvre, 4 pièces en vrac","pop × 4"),
 ("« pas que pour coder. »","Les pièces sont jetées dans le dossier","impacts"),
 ("(fin de phrase, récompense)","Le dossier saute ordinateur → navigateur → téléphone","3 whoosh"),
 COM[0],COM[1],
 ("« …et il construit tes outils. »","Miroir : les 3 appareils + CTA doré","ding doré")]}
TITLE={'A':('A','« Ordi fermé. Tes skills tournent encore. »','cadre : ordinateur qui se ferme → téléphone en session cloud (référence)'),
 'B':('B','« Ordi fermé. Tes skills tournent encore. »','variable changée vs A : le cadre visuel = dossier .claude qui se remplit puis saute d\'appareil en appareil'),
 'C':('C','« Claude Code, pas que pour coder. »','variable changée vs B : la ligne dite (cadre de B conservé)')}
C=8;TW=300;TH=int(TW*16/9);G=22;CH=190;HEAD=210;RH=110
W=C*TW+(C+1)*G;H=HEAD+3*(RH+TH+CH+20)+30
im=Image.new('RGB',(W,H),'#F3F6FB');d=ImageDraw.Draw(im)
d.text((30,20),'Reel n°27 · Claude Code partout',font=font(96),fill='#0E1220')
d.text((30,140),'3 ouvertures rivales · 6 premières secondes + raccord (bloc mémoire) + dernière image · charte C · une variable changée à la fois · minutage estimé, pas encore de voix',font=font(26,False),fill='#5A6275')
for r,v in enumerate('ABC'):
    y0=HEAD+r*(RH+TH+CH+20)
    d.text((G,y0),TITLE[v][0],font=font(96),fill='#0E1220')
    d.text((G+110,y0+6),TITLE[v][1],font=font(38),fill='#0E1220')
    d.text((G+110,y0+56),TITLE[v][2],font=font(25,False),fill='#5A7FB8')
    for c in range(C):
        x=G+c*(TW+G);y=y0+RH
        im.paste(Image.open(f'frames/{v}-{c}.png').resize((TW,TH),Image.LANCZOS),(x,y));d.rectangle((x,y,x+TW-1,y+TH-1),outline='#C8D2E4',width=2)
        d.text((x,y+TH+8),f'27{v}-{c+1} · {TIMES[c]}',font=font(24),fill='#0E1220')
        a,b,s=CAP[v][c];yy=y+TH+40
        for l in (textwrap.wrap(a,38) or [''])[:2]: d.text((x,yy),l,font=font(17),fill='#0E1220');yy+=22
        for l in (textwrap.wrap(b,38) or [''])[:3]: d.text((x,yy),l,font=font(17,False),fill='#5A7FB8');yy+=22
        d.text((x,yy),('son : '+s)[:40],font=font(16,False),fill='#7A8396')
im.save('../planche-27-ouvertures.png');print(im.size)
