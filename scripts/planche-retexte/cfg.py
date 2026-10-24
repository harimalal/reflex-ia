# Coordonnées lues sur les grilles (repère « ancien » : crops 384×512 à origines multiples de 384/512), converties par dx, dy.
# bg  : rectangles de texte sur fond dégradé/uni  -> reconstitués par inpainting
# flat: rectangles de texte sur aplat (carte blanche) -> remplis avec la couleur échantillonnée en `ref`
# items: texte à recréer. t=html, x=gauche, yc=centre de la ligne (px source), w=largeur cible, wt=graisse, col, al = 'l'|'c'
def T(t,x,yc,w,wt=400,col='#0b0b14',al='l'): return dict(t=t,x=x,yc=yc,w=w,wt=wt,col=col,al=al)
HL='<span class="hl">%s</span>'
S={}
# ---------- 1
S[1]=dict(row=1,dx=2,dy=0,pill=[26,19,98,30],
 bg=[[22,15,128,53],[30,62,309,172],[30,172,271,222],[30,226,278,294]],
 flat=[dict(rect=[cx0+4,ly0,cx1-4,ly1],ref=[cx0+8,ty+6,cx1-8,ty+10]) for (ty,ly0,ly1) in [(307,352,376),(391,433,468)] for (cx0,cx1) in [(32,90),(97,155),(162,220),(227,285)]],
 items=[T('Les plateformes',34,85,270,900),T('IA native',34,122,149,900),T('qui changent',34,160,223,900),T('tout '+HL%'en&nbsp;2026.',34,197,230,900),
  T("Des outils complets pour créer,",35,237,237),T("automatiser et développer",35,258,202),T("vos projets grâce à l'IA.",35,279,175),
  T('Notion',61,364,32,700,al='c'),T('Gamma',126,364,36,700,al='c'),T('ClickUp',191,364,36,700,al='c'),T('Airtable',257,364,36,700,al='c'),
  T('Microsoft',61,446,40,700,al='c'),T('Copilot',61,457,30,700,al='c'),T('Google',126,446,31,700,al='c'),T('Workspace',126,457,46,700,al='c'),T('Zapier',191,449,29,700,al='c'),T('Make',257,449,25,700,al='c')])
# ---------- 2
S[2]=dict(row=1,dx=-1,dy=0,pill=[26,19,98,30],
 bg=[[22,15,128,53],[26,58,372,202]],flat=[],
 items=[T('Une seule plateforme',39,77,319,900),T(HL%'pour tout faire.',32,111,241,900),
  T('Ces plateformes IA native',39,150,207),T('centralisent vos outils, vos données',39,170,287),T('et vos automatisations.',39,191,186)])
# ---------- 3
card=lambda r:dict(rect=r[0],ref=r[1])
S[3]=dict(row=1,dx=-2,dy=0,pill=[26,19,98,30],
 bg=[[22,15,128,53],[30,62,290,177]],
 flat=[dict(rect=[34,247,184,342],ref=[140,190,170,198]),dict(rect=[212,247,366,330],ref=[300,190,330,198]),dict(rect=[34,432,184,492],ref=[140,375,170,383]),dict(rect=[212,432,366,508],ref=[300,375,330,383])],
 items=[T(HL%'4&nbsp;critères'+' pour',34,85,234,900),T('choisir la bonne',40,118,243,900),T('plateforme.',40,151,173,900),
  T('Fonctionnalités',38,259,123,800),T('IA intégrées',38,279,97,800),T('Génération de contenu,',38,302,137,400,'#4a4b57'),T('automatisation, agents,',38,317,134,400,'#4a4b57'),T('analyses, etc.',38,332,76,400,'#4a4b57'),
  T('Centralisation',216,259,112,800),T('des données',216,279,102,800),T('Documents, projets,',216,302,115,400,'#4a4b57'),T('équipes, intégrations.',216,317,124,400,'#4a4b57'),
  T("Facilité d'usage",38,444,121,800),T('Interface intuitive',38,468,100,400,'#4a4b57'),T('et prise en main rapide.',38,484,134,400,'#4a4b57'),
  T('Tarif et évolutivité',216,444,135,800),T('Un coût adapté',216,468,89,400,'#4a4b57'),T('à vos besoins et',216,483,82,400,'#4a4b57'),T('à votre croissance.',216,499,106,400,'#4a4b57')])
# ---------- 4
S[4]=dict(row=1,dx=-3,dy=0,pill=[28,19,99,29],
 bg=[[24,15,132,53],[30,60,312,172]],
 flat=[dict(rect=[40,289,126,410],ref=[100,232,120,238]),dict(rect=[166,250,252,372],ref=[232,192,248,198]),dict(rect=[283,299,370,408],ref=[340,238,360,244])],
 items=[T(HL%'Le podium 2026'+' :',33,85,265,900),T('3 plateformes qui',38,119,268,900),T('se démarquent.',38,153,232,900),
  T('ClickUp',45,298,59,800),T('Gestion de projet',43,326,80,400,'#4a4b57'),T("boostée par l'IA",43,340,74,400,'#4a4b57'),T('Automatisations',43,358,77,400,'#4a4b57'),T('avancées',43,371,46,400,'#4a4b57'),T('Excellent rapport',43,390,80,400,'#4a4b57'),T('qualité-prix',43,403,55,400,'#4a4b57'),
  T('Notion',168,260,54,800),T('Tout-en-un',170,290,59,400,'#4a4b57'),T('ultra flexible',170,305,64,400,'#4a4b57'),T('Agents IA',170,325,51,400,'#4a4b57'),T('Idéal pour',170,346,54,400,'#4a4b57'),T('les équipes',170,360,60,400,'#4a4b57'),
  T('Airtable',288,308,59,800),T('Base de données',285,334,80,400,'#4a4b57'),T('puissante',285,347,44,400,'#4a4b57'),T('Automatisations IA',285,366,82,400,'#4a4b57'),T('Idéal pour les',285,385,60,400,'#4a4b57'),T('projets complexes',285,398,82,400,'#4a4b57')])
# ---------- 5
S[5]=dict(row=2,dx=-9,dy=-30,pill=[28,46,96,27],
 bg=[[24,42,128,77],[30,78,300,175],[60,180,352,268]],flat=[],
 items=[T('Zoom sur Notion :',40,94,232,900),T('la plateforme IA',40,125,207,900),T(HL%'la plus complète.',33,155,229,900),
  T('Espace de travail tout-en-un',64,191,183,400,'#1c1c2b'),T('IA intégrée dans tous les modules',64,212,216,400,'#1c1c2b'),T('Agents IA et automatisations',64,234,186,400,'#1c1c2b'),T('Parfait pour les équipes et les indépendants',64,255,281,400,'#1c1c2b')])
# ---------- 6
rows6=[(170,152,188),(211,192,230),(253,233,271),(294,280,310),(335,318,352),(376,360,392),(417,402,434),(460,445,477)]
S[6]=dict(row=2,dx=-12,dy=-30,pill=[28,43,97,27],
 bg=[[24,39,130,75],[32,78,360,146]],
 flat=[dict(rect=[84,a,366,b],ref=[76,yc-3,82,yc+3]) for (yc,a,b) in rows6],
 items=[T('Les autres plateformes',42,94,308,900),T(HL%'à connaître.',38,124,162,900)]+
 [T(n,86,y,w,800) for n,y,w in [('Gamma',170,48),('Microsoft',203,58),('Copilot',219,44),('Google',245,45),('Workspace',261,69),('Zapier',294,40),('Make',334,34),('Durable',375,48),('ClickUp',417,48),('Landingi',460,53)]]+
 [T(n,190,y,w,400,'#3c3f4a') for n,y,w in [('Présentations et documents',162,145),("avec l'IA.",177,46),("Intégré à l'écosystème Microsoft.",207,169),('Productivité et collaboration',246,145),("avec l'IA.",261,46),('Automatisations entre vos outils.',295,167),('Automatisations avancées',326,134),('et scénarios complexes.',341,122),("Création de sites web avec l'IA.",376,158),('Gestion de projet tout-en-un.',418,149),("Landing pages optimisées par l'IA.",461,171)]])
# ---------- 7
S[7]=dict(row=2,dx=-13,dy=-30,pill=[26,43,96,28],
 bg=[[22,39,126,75],[30,80,303,150]],
 flat=[dict(rect=[76,a,221,b],ref=[244,yc-3,252,yc+3]) for (yc,a,b) in [(182,164,199),(235,224,246),(287,276,298),(339,320,356),(392,381,403),(444,433,455)]]+
      [dict(rect=[295,a,362,b],ref=[244,yc-3,252,yc+3]) for (yc,a,b) in [(182,171,193),(235,224,246),(287,268,304),(339,328,350),(392,381,403),(444,433,455)]],
 items=[T('Quelle plateforme',36,96,239,900),T('selon '+HL%'votre profil ?',36,128,261,900)]+
 [T(n,78,y,w,500,'#1c1c2b') for n,y,w in [('Indépendant /',175,77),('Créateur de contenu',190,113),('Startup / Petite équipe',235,123),('PME / Entreprise',287,90),('Projet data / Produits',331,115),('complexes',347,59),('Automatisations avancées',392,140),('Site web rapide',444,84)]]+
 [T(n,297,y,w,800) for n,y,w in [('Notion',182,41),('ClickUp',235,49),('Microsoft',279,58),('Copilot',295,44),('Airtable',339,49),('Make',392,33),('Durable',444,48)]])
# ---------- 8
S[8]=dict(row=2,dx=-14,dy=-30,pill=[28,48,97,28],
 bg=[[24,44,129,79],[28,98,368,196],[60,214,368,342]],
 flat=[dict(rect=[90,386,306,432],ref=[150,373,170,377])],
 items=[T('En résumé :',34,111,149,900,'#ffffff'),T('une plateforme IA native',34,142,324,900,'#ffffff'),T('pour '+HL%'aller plus loin.',34,173,258,900,'#ffffff'),
  T('Centralisez vos outils et vos données',64,226,224,400,'#ffffff'),T("Gagnez du temps avec l'IA et les automatisations",64,259,298,400,'#ffffff'),T("Adaptez l'outil à vos besoins et à votre budget",64,294,286,400,'#ffffff'),T("Passez à l'action dès maintenant",64,328,196,400,'#ffffff'),
  T('Découvrez le comparatif complet',94,401,207,700,'#2f2a86'),T('sur REFLEX-IA',94,421,88,700,'#2f2a86')])
