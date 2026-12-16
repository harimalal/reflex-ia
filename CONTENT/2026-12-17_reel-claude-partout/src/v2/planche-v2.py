import json,glob,textwrap
from PIL import Image,ImageDraw,ImageFont
L=[
("(silence, couverture)","Titre-affiche + MacBook ouvert (vrai terminal Claude Code) + iPhone app Claude onglet Code ; REFLEX·IA ici seulement","fixe","silence"),
("« Ordi fermé. »","MacBook plein cadre, session Claude Code réelle (Read CLAUDE.md, Skill hook-patterns, Task expert-hook)","DOLLY-IN début (×1,0)","voix + clavier léger"),
("« …fermé. »","On entre dans l'écran : terminal lisible, curseur pixel","DOLLY-IN milieu (×1,0 → ×1,32)","souffle"),
("« Tes… »","Le capot commence à se rabattre pendant le dolly","DOLLY-IN fin + capot 0° → −48°","« clac » qui s'annonce"),
("« …skills… »","Capot fermé ; la session (orbe Claude) s'échappe","WHIP-PAN départ (caméra suit l'orbe)","clac sec + whoosh"),
("« …tournent… »","Filé de vitesse, l'orbe file vers l'iPhone","WHIP-PAN milieu (flou de bougé)","whoosh"),
("« …encore. »","iPhone net, session cloud en cours ; l'ordi fermé passe flou au fond ; tampon « ✓ ordi fermé »","RACK FOCUS (ordi net → téléphone net)","4 tics (coches)"),
("« Parce que tout tient… »","Dans l'app : le dépôt harimalal/reflex-ia, la ligne .claude/ s'allume","DOLLY-IN vers la ligne .claude/","tic"),
("« …dans un dossier »","Le dossier .claude s'ouvre, 3 pièces en sortent : CLAUDE.md / skills/ / agents/","PLONGÉE dans le dossier (crane-down)","pop ×3 + montée"),
("« …point claude. »","On traverse jusqu'à la pièce « la mémoire », les autres passent floues","FLY-THROUGH (×1 → ×1,85)","souffle"),
("« Un : la mémoire. Ton CLAUDE.md, »","Le vrai .claude/CLAUDE.md de reflex-ia (lignes 1–10, 55–59)","TILT vers le bas (haut du fichier)","frappe clavier"),
("« …relu au début de chaque session. »","Ligne 57 « Jamais de données inventées » ; 3 sessions claude.ai/code « ✓ Read CLAUDE.md »","TILT fin (→ Règles absolues)","3 tampons « ✓ relu »"),
("« Tu ne répètes plus tes règles. »","Bulles de rappel floues et barrées devant, la règle nette derrière ; tampon « C'EST ÉCRIT »","RACK FOCUS (avant-plan → arrière-plan)","rature + tampon"),
("« Deux : les skills. »","Étagère de dossiers : les vrais skills du dépôt appmee","ORBITE 3D début (rotY 22°)","pop ×3"),
("« …que Claude charge… »","Terminal : Skill(reel-factory-reflexia) chargé, lui seul s'allume","ORBITE milieu (rotY 0°)","ding"),
("« …quand il en a besoin. »","« Loaded · les autres restent rangés »","ORBITE fin (rotY −20°)","glissé"),
("« Ici : dix skills, un seul dépôt. »","Compteur 10 + les 10 vrais noms (appmee)","ZOOM ARRIÈRE (×1 → ×0,86)","tics compteur"),
("« Trois : les agents. »","Carte expert-hook (vraie description) → HOOKS.md","TRAVELLING latéral début","pop"),
("« …des experts que tu crées, »","expert-script en cours → SCRIPT.md ; flux animé entre cartes","TRAVELLING milieu","tic + glissé"),
("« …qui s'enchaînent. »","expert-structure → planche-27-A-v2.png ; Task(…) ×3 dans le terminal","TRAVELLING fin","3 dings"),
("« …construit ce site, »","Bash(npm run build) → sortie réelle « ✅ Liens internes + frontmatter OK (132 fichiers…) », git push, vrai commit cdab3f8","WHIP-PAN d'entrée","whoosh + tampon BUILD VERT"),
("« …mes carrousels… »","Read SKILL_CAROUSEL_FACTORY_V3.md, carousel-compose.py, slide-01…11.png écrits (noms réels, pas d'image)","WHIP-PAN","swipe + tics"),
("« …et cette vidéo. »","Task(expert-script/structure), Write planche ; commit réel 142df8f en tête sur GitHub","WHIP-PAN","ding + tampon"),
("« La condition : tout vit dans ton dépôt GitHub. »","Page GitHub harimalal/reflex-ia (vrais dossiers et derniers commits), .claude surligné → claude.ai/code, app, ton ordi","GRUE vers le haut (crane-up)","3 flux"),
("« Ce qui reste sur ton ordi… reste sur ton ordi. »","GitHub flou ; ~/.claude grisé sur l'ordi fermé ; tampon « RESTE ICI »","TILT vers le bas + RACK FOCUS","verrou"),
("« Enregistre… »","Ordi fermé + claude.ai/code + iPhone en session ; bouton doré","ZOOM ARRIÈRE début (×1,15)","whoosh + ding doré"),
("« …et ton ordi peut rester fermé. »","Miroir de la couverture, reflet sur le bouton doré","ZOOM ARRIÈRE fin (×0,92)","même son que l'ouverture"),
]
m=json.load(open('frames-v2/meta.json'));t=m['t'];mini=m['mini']
fs=sorted(glob.glob('frames-v2/[0-9]*.png'));assert len(fs)==len(L),(len(fs),len(L))
NAMES={'A':'DOLLY-IN dans l\'écran','B':'WHIP-PAN ordi → téléphone','C':'PLONGÉE dans .claude','D':'ORBITE sur les skills','E':'TRAVELLING agents','F':'ZOOM ARRIÈRE final'}
COL={'A':(110,159,240),'B':(233,135,122),'C':(140,124,240),'D':(181,166,250),'E':(61,179,122),'F':(217,169,47)}
W,H=360,640;cols=6;cap=232;top=190
rows=(len(fs)+cols-1)//cols
sh=Image.new('RGB',(cols*(W+16)+16,top+rows*(H+cap+20)),(243,245,250));d=ImageDraw.Draw(sh)
F=lambda n,s:ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%n,s)
d.text((20,14),"Reel n°27 v2 · « Ordi fermé. Tes skills tournent encore. » (ouverture A)",font=F('Black',52),fill=(14,18,32))
d.text((22,86),"Planche v2 avant voix · 27 images · ≈ 44 s · caméra en mouvement · interfaces reproduites (Claude Code, claude.ai/code, app Claude, GitHub) · contenus réels du dépôt",font=F('Medium',25),fill=(90,98,117))
x0=22
for k,v in NAMES.items():
  d.rounded_rectangle((x0,130,x0+28,158),8,fill=COL[k]);d.text((x0+36,130),f"{k} : {v}",font=F('Bold',22),fill=(40,44,60));x0+=36+d.textlength(f"{k} : {v}",font=F('Bold',22))+26
cnt={}
for i,f in enumerate(fs):
  x=16+(i%cols)*(W+16);y=top+(i//cols)*(H+cap+20)
  sh.paste(Image.open(f).convert('RGB').resize((W,H)),(x,y))
  g=mini[i]
  if g:
    cnt[g]=cnt.get(g,0)+1;tot=mini.count(g)
    d.rectangle((x,y,x+W,y+H),outline=COL[g],width=7)
    d.rounded_rectangle((x+10,y+H-48,x+150,y+H-10),12,fill=COL[g]);d.text((x+22,y+H-44),f"{g} {cnt[g]}/{tot}",font=F('Black',26),fill=(255,255,255))
  v,e,c,s=L[i]
  d.text((x,y+H+6),f"27B.{i+1} · {t[i]:.1f} s",font=F('Black',27),fill=(14,18,32))
  yy=y+H+40
  for line in textwrap.wrap(v,36)[:2]: d.text((x,yy),line,font=F('Bold',18),fill=(30,34,48));yy+=22
  for line in textwrap.wrap("caméra : "+c,38)[:2]: d.text((x,yy),line,font=F('Bold',17),fill=(140,80,40));yy+=21
  for line in textwrap.wrap(e,42)[:3]: d.text((x,yy),line,font=F('Regular',16),fill=(80,110,170));yy+=20
  d.text((x,yy),"son : "+s,font=F('Regular',16),fill=(110,116,130))
sh.save('../../planche-27-A-v2.png');print(sh.size)
