import json,glob
from PIL import Image,ImageDraw,ImageFont
L=[
("couverture","(silence)","Titre « Ordi fermé. Tes skills tournent encore. », MacBook + iPhone en session cloud ; seul écran avec REFLEX·IA","silence"),
("« Ordi fermé. »","« Ordi fermé. »","Ligne 1 allumée, MacBook plein cadre, vrai terminal Claude Code, curseur pixel","voix"),
("capot","« …fermé. »","Le capot se rabat en 3D (rotation), « clac »","clac sec"),
("« Tes skills… »","« Tes skills tournent encore. »","Capot fermé ; l'iPhone monte, app Claude onglet Code","whoosh"),
("session cloud","« …encore. »","Session cloud en cours : CLAUDE.md relu, skill chargé, agents","4 tics (une coche chacun)"),
("relance","« Parce que tout tient dans un dossier : .claude »","Dossier .claude 3D géant qui pop","pop + montée"),
("le vrai .claude","« …: .claude »","Le dossier s'ouvre, vraie arborescence de reflex-ia ligne à ligne","tic par ligne"),
("1 · mémoire","« Un : la mémoire. Ton CLAUDE.md, »","Pastille 1 ; le vrai CLAUDE.md s'écrit à la machine","frappe clavier"),
("relu","« …relu au début de chaque session. »","3 sessions tombent l'une sous l'autre, tampon « ✓ relu »","3 tampons"),
("choc","« Tu ne répètes plus tes règles. »","Bulles de rappel barrées, tampon « C'EST ÉCRIT »","rature + tampon"),
("2 · skills","« Deux : les skills. Tes méthodes, rangées en dossiers, »","Cartes de skills jetées dans skills/ (chute + rebond)","3 impacts"),
("chargé si besoin","« …que Claude charge quand il en a besoin. »","Ta demande → seul reel-factory-reflexia s'allume","ding"),
("11","« Ici : onze skills, un seul dépôt. »","Compteur géant 0→11, grille des 11 vrais skills (appmee)","tics compteur"),
("3 · agents","« Trois : les agents. Des experts que tu crées, »","3 agents tombent en escalier, flux animés entre eux","pops"),
("ils s'enchaînent","« …qui s'enchaînent. »","Coches hook → script → structure, planche qui sort","3 dings + glissé"),
("le site","« C'est avec ça que j'ai construit ce site, »","Vraie page du site dans un navigateur, tampon « LE SITE »","whoosh + tampon"),
("carrousels","« …mes carrousels… »","Vraies slides du carrousel n°5 empilées, tampon","swipe + tampon"),
("cette vidéo","« …et cette vidéo. »","iPhone avec la vraie couverture du reel n°26 : « c'est celle-ci »","ding"),
("condition","« La condition : tout vit dans ton dépôt GitHub. »","Dépôt GitHub contenant .claude → navigateur, téléphone, ton ordi","3 flux"),
("le piège","« Ce qui reste sur ton ordi… reste sur ton ordi. »","~/.claude grisé coincé sur l'ordi fermé, tampon « RESTE ICI »","verrou"),
("CTA doré","« Enregistre… »","Bouton doré « Enregistre-le » + dossier .claude, reflet qui passe","whoosh + ding doré"),
("boucle","« …et ton ordi peut rester fermé. »","Miroir de la couverture : ordi fermé, session cloud en cours, bouton doré","même son que l'ouverture"),
]
t=json.load(open('frames-A/times.json'));fs=sorted(glob.glob('frames-A/*.png'))
assert len(fs)==len(L),(len(fs),len(L))
W,H=360,640;cols=6;cap=200;rows=(len(fs)+cols-1)//cols;top=170
sh=Image.new('RGB',(cols*(W+16)+16,top+rows*(H+cap+16)),(243,245,250));d=ImageDraw.Draw(sh)
F=lambda n,s:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%n,s)
d.text((20,14),"Reel n°27 · « Ordi fermé. Tes skills tournent encore. » (ouverture A)",font=F('Black',54),fill=(14,18,32))
d.text((22,92),"Planche complète avant voix · 22 images clés · minutage estimé (2,6 mots/s) ≈ 44 s · design carrousels Reflex IA · charte C",font=F('Medium',28),fill=(90,98,117))
import textwrap
for i,f in enumerate(fs):
  x=16+(i%cols)*(W+16);y=top+(i//cols)*(H+cap+16)
  sh.paste(Image.open(f).convert('RGB').resize((W,H)),(x,y))
  n,v,e,s=L[i]
  d.text((x,y+H+6),f"27A.{i+1} · {t[i]:.1f} s",font=F('Black',28),fill=(14,18,32))
  yy=y+H+42
  for line in textwrap.wrap(v,34)[:2]: d.text((x,yy),line,font=F('Bold',19),fill=(30,34,48));yy+=23
  for line in textwrap.wrap(e,40)[:4]: d.text((x,yy),line,font=F('Regular',17),fill=(80,110,170));yy+=21
  d.text((x,yy),"son : "+s,font=F('Regular',17),fill=(110,116,130))
sh.save('../planche-27-A.png');print(sh.size)
