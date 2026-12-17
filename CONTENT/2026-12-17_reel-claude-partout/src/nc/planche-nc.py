import json,textwrap
from PIL import Image,ImageDraw,ImageFont
C=json.load(open('frames-nc/caps.json'))
F=lambda n,s:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%n,s)
W,H=300,533;cap=250;cols=8;left=150;top=200
ROWS=[('A','« Tu réexpliques tout à ton IA ? »','cadre : le problème (la même consigne recopiée lundi, mardi, mercredi) · référence',(233,135,122)),
('B','« Tu réexpliques tout à ton IA ? »','variable changée vs A : le cadre visuel = la solution d\'abord (la fiche « Tes règles » relue chaque jour)',(110,159,240)),
('C','« Claude Code ne sert pas qu\'à coder. »','variable changée vs B : la ligne dite (cadre de B conservé)',(140,124,240)),
('K','Corps ajusté (passages modifiés)','mots français d\'abord, terme exact entre parenthèses · pas de terminal · le texte porte le sens sans le son',(61,179,122))]
rh=110+H+cap
sh=Image.new('RGB',(left+cols*(W+14)+20,top+len(ROWS)*rh),(243,245,250));d=ImageDraw.Draw(sh)
d.text((24,18),"Reel n°27 · version non-codeurs · 3 ouvertures + corps ajusté",font=F('Black',58),fill=(14,18,32))
d.text((26,96),"Planche avant voix · minutage estimé (2,6 mots/s) · pas de terminal avant 3 s · aucun jargon anglais sans traduction · style carrousels, charte C",font=F('Medium',27),fill=(90,98,117))
d.text((26,136),"Faits : docs code.claude.com (CLAUDE.md relu à chaque session, skills/agents du dépôt, sessions cloud qui continuent ordi fermé) · preuves : dépôt harimalal/reflex-ia",font=F('Regular',22),fill=(110,116,130))
for r,(k,title,sub,col) in enumerate(ROWS):
  y0=top+r*rh
  d.text((24,y0),k,font=F('Black',110),fill=(14,18,32))
  d.text((left,y0+8),title,font=F('Black',44),fill=(14,18,32))
  d.text((left,y0+64),sub,font=F('Medium',25),fill=col)
  items=[(i,c) for i,c in enumerate(C) if c['row']==k]
  for j,(i,c) in enumerate(items):
    x=left+j*(W+14);y=y0+110
    sh.paste(Image.open(f'frames-nc/{i:02d}.png').convert('RGB').resize((W,H)),(x,y))
    d.rectangle((x,y,x+W,y+H),outline=col,width=4)
    v,e,cam,s=c['cap']
    d.text((x,y+H+6),f"27{k}.{j+1} · {c['t']:.1f} s",font=F('Black',26),fill=(14,18,32))
    yy=y+H+40
    for line in textwrap.wrap(v,31)[:2]: d.text((x,yy),line,font=F('Bold',17),fill=(30,34,48));yy+=21
    for line in textwrap.wrap('caméra : '+cam,34)[:2]: d.text((x,yy),line,font=F('Bold',16),fill=(140,80,40));yy+=20
    for line in textwrap.wrap(e,37)[:4]: d.text((x,yy),line,font=F('Regular',15),fill=(80,110,170));yy+=19
    d.text((x,yy),'son : '+s,font=F('Regular',15),fill=(110,116,130))
sh.save('../../planche-27-noncodeurs.png');print(sh.size)
