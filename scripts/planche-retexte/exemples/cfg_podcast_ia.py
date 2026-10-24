# Planche « podcast IA » (Descript, Riverside, Podcastle). Coordonnées en px de la slide recadrée (repère de g1..g8.png).
def T(t,x,yc,w,wt=400,col='#0b0b14',al='l'): return dict(t=t,x=x,yc=yc,w=w,wt=wt,col=col,al=al)
HL='<span class="hl">%s</span>'
G='#3c3d4a'  # gris du texte courant
S={}
S[1]=dict(row=1,dx=0,dy=0,pill=[30,20,99,29],chip=[332,12,41,29,'1/8'],
 bg=[[26,16,133,53],[329,9,377,44],[32,62,362,190],[32,190,364,266]],
 flat=[dict(rect=[38,339,124,362],ref=[105,278,125,283]),dict(rect=[154,339,240,362],ref=[215,278,240,283]),dict(rect=[266,339,358,362],ref=[330,278,355,283])],
 items=[T('Créer un podcast',40,88,316,900),T('pro facilement',40,127,266,900),T(HL%'grâce à l’IA.',34,163,222,900),
  T('Descript, Riverside ou Podcastle ?',40,197,307),T('Le comparatif 2026 pour choisir',40,221,287),T('le meilleur outil selon vos besoins.',40,249,314),
  T('Descript',47,350,67,800),T('Riverside',162,350,72,800),T('Podcastle',275,350,77,800)])
S[2]=dict(row=1,dx=0,dy=0,pill=[30,20,99,29],chip=[336,12,38,29,'2/8'],
 bg=[[26,16,133,53],[333,9,377,44],[36,58,256,168],[40,170,345,228]],
 flat=[dict(rect=[98,252,168,278],ref=[180,254,188,258]),dict(rect=[98,320,178,348],ref=[182,324,188,328]),dict(rect=[98,390,181,418],ref=[183,392,189,396]),
       dict(rect=[208,248,328,283],ref=[322,247,330,251]),dict(rect=[208,317,328,354],ref=[322,316,330,320]),dict(rect=[208,386,328,424],ref=[322,385,330,389]),
       dict(rect=[86,455,346,510],ref=[352,452,368,456])],
 items=[T(HL%'3 approches',40,80,210,900),T('différentes',47,115,166,900),T('du podcast !',47,150,193,900),
  T('Même objectif : un son de qualité et',46,182,270),T('un montage simple. Mais chaque outil',46,201,292),T('a sa spécialité.',46,218,106),
  T('Descript',101,265,62,800),T('Riverside',101,334,73,800),T('Podcastle',101,404,76,800),
  T('Montage par texte',211,257,110,400,G),T('avec l’IA',211,274,49,400,G),T('Enregistrement',211,327,90,400,G),T('studio à distance',211,344,101,400,G),T('Création tout-en-un',211,397,115,400,G),T('avec IA',211,414,42,400,G),
  T('3 outils complémentaires, selon que vous',91,464,245,400,G),T('privilégiez le montage, l’enregistrement ou',91,482,252,400,G),T('la simplicité.',91,499,70,400,G)])
lab=lambda yc,h=9:(yc-h,yc+h)
S[3]=dict(row=1,dx=0,dy=0,pill=[30,20,99,29],chip=[339,12,39,29,'3/8'],
 bg=[[26,16,133,53],[334,9,378,44],[32,66,330,146]],
 flat=[dict(rect=[50,241,124,259],ref=[114,232,121,235]),dict(rect=[50,283,124,301],ref=[114,274,121,277]),dict(rect=[50,325,124,355],ref=[114,316,121,319]),dict(rect=[50,380,124,398],ref=[114,370,121,373]),dict(rect=[50,424,124,442],ref=[114,414,121,417]),dict(rect=[50,466,124,497],ref=[114,459,121,462]),
       dict(rect=[136,206,190,221],ref=[195,203,203,207]),dict(rect=[222,206,278,221],ref=[281,203,289,207]),dict(rect=[308,206,367,221],ref=[366,203,374,207]),
       dict(rect=[133,238,196,262],ref=[135,236,140,240]),dict(rect=[220,238,283,262],ref=[219,236,224,240]),dict(rect=[307,238,370,262],ref=[306,236,311,240])],
 items=[T('Le comparatif',38,90,229,900),T(HL%'en un coup d’œil.',31,123,289,900),
  T('Note globale',53,250,54,500,G),T('Qualité audio',53,292,58,500,G),T('Facilité',53,333,33,500,G),T('d’utilisation',53,347,54,500,G),T('Fonctionnalités IA',53,389,68,500,G),T('Collaboration',53,433,60,500,G),T('Rapport',53,475,39,500,G),T('qualité-prix',53,489,55,500,G),
  T('Descript',140,213,46,800),T('Riverside',227,213,49,800),T('Podcastle',312,213,51,800),
  T('18/20',143,250,40,800,'#0f6b49'),T('17/20',230,250,40,800,'#1d4f9c'),T('16/20',317,250,40,800,'#c2561c')])
S[4]=dict(row=1,dx=0,dy=0,pill=[26,19,98,30],chip=[336,12,39,29,'4/8'],
 bg=[[22,16,128,53],[333,9,378,44],[30,58,365,135],[32,134,360,193],[62,200,262,330]],
 flat=[dict(rect=[280,200,360,228],ref=[278,196,286,200])],
 items=[T('Descript :',38,75,154,900),T(HL%'le montage par texte.',33,112,325,900),
  T('Éditez votre podcast comme un document,',38,145,311),T('supprimez les silences, améliorez l’audio',38,165,287),T('et clonez votre voix avec l’IA.',38,184,207),
  T('18/20',289,214,63,800),
  T('Montage par transcription',66,213,157),T('Suppression des silences',66,234,149),T('Studio Sound (amélioration audio)',66,256,205),T('Overdub (clone de voix)',66,277,141),T('Sous-titres automatiques',66,298,149),T('Export multi-formats',66,320,123)])
S[5]=dict(row=2,dx=0,dy=0,pill=[18,16,99,29],chip=[320,14,40,28,'5/8'],
 bg=[[14,12,121,49],[316,10,364,46],[20,52,290,152],[22,155,352,196]],vcopy=[[50,198,270,318]],
 flat=[dict(rect=[286,205,356,234],ref=[284,203,292,207])],
 items=[T('Riverside :',30,68,148,900),T(HL%'l’enregistrement',24,101,246,900),T(HL%'studio à distance.',24,133,259,900),
  T('Une qualité audio et vidéo professionnelle',28,165,318),T('pour vos interviews, même à distance.',28,183,272),
  T('17/20',293,219,57,800),
  T('Enregistrement local en haute qualité',53,211,201),T('Pistes séparées (audio/vidéo)',53,232,160),T('Jusqu’à 4K vidéo',53,251,92),T('Transcription et résumé par IA',53,270,165),T('Outils de montage intégrés',53,288,149),T('Idéal pour les interviews et les lives',53,307,190)])
S[6]=dict(row=2,dx=0,dy=0,pill=[20,16,97,29],chip=[314,15,43,29,'6/8'],
 bg=[[16,12,121,49],[310,11,361,48],[28,52,360,124],[30,124,275,184],[60,186,266,302]],
 flat=[dict(rect=[280,188,353,220],ref=[278,187,286,191])],
 items=[T('Podcastle :',38,68,154,900),T(HL%'la solution tout-en-un.',32,102,319,900),
  T('Enregistrez, éditez, améliorez et',37,135,231),T('publiez votre podcast avec l’IA,',37,154,222),T('dans une seule plateforme.',37,174,192),
  T('16/20',287,203,58,800),
  T('Enregistrement et montage simple',63,198,191),T('Suppression du bruit par IA',63,216,151),T('Voix IA et doublage',63,235,107),T('Transcription et notes d’épisode',63,254,180),T('Outils de branding et publication',63,272,182),T('Idéal pour les créateurs solo',63,291,155)])
S[7]=dict(row=2,dx=0,dy=0,pill=[17,16,99,29],chip=[327,15,41,29,'7/8'],
 bg=[[13,12,120,49],[323,11,372,48],[24,52,290,126]],
 flat=[dict(rect=[66,142,184,178],ref=[186,140,194,144]),dict(rect=[66,200,184,236],ref=[186,198,194,202]),dict(rect=[66,259,184,295],ref=[186,255,194,259]),dict(rect=[66,331,172,352],ref=[180,328,188,332]),
       dict(rect=[268,143,360,178],ref=[262,140,268,144]),dict(rect=[268,201,360,236],ref=[262,198,268,202]),dict(rect=[268,260,360,295],ref=[262,257,268,261]),dict(rect=[226,356,364,371],ref=[300,372,310,375]),
       dict(rect=[58,398,358,458],ref=[350,395,360,399])],
 items=[T('Quel outil',28,68,142,900),T('pour '+HL%'quel profil ?',28,102,252,900),
  T('Créateur solo /',70,152,78,400,G),T('Podcasteur débutant',70,169,110,400,G),T('Podcastle',272,152,54,800),T('Simplicité et rapidité',272,169,84,400,'#555561'),
  T('Interviews / Experts /',70,210,110,400,G),T('Entreprises',70,227,59,400,G),T('Riverside',272,211,55,800),T('Qualité studio',272,228,62,400,'#555561'),
  T('Créateur de contenu',70,269,109,400,G),T('multiplateforme',70,286,83,400,G),T('Descript',272,270,47,800),T('Montage par texte',272,287,84,400,'#555561'),
  T('Équipes / Agences',70,341,96,400,G),T('Descript',229,363,31,800),T('Collaboration avancée',272,363,85,400,'#555561'),
  T('Les 3 outils sont excellents. Le bon choix dépend',62,409,264,400,G),T('de votre type de contenu, de votre niveau d’expertise',62,428,288,400,G),T('et de votre budget.',62,446,105,400,G)])
W='#ffffff'
S[8]=dict(row=2,dx=0,dy=0,pill=[15,16,98,30],chip=[305,15,47,29,'8/8'],
 bg=[[11,12,118,50],[301,11,356,48],[14,54,364,150],[58,160,364,360]],
 flat=[dict(rect=[82,397,300,442],ref=[100,386,120,390])],
 items=[T('En résumé :',25,71,149,900,W),T('le meilleur outil, c’est celui',25,101,293,900,W),T(HL%'qui correspond à vos besoins.',18,131,340,900,W),
  T('<b>Descript</b> : idéal pour le montage et le recyclage',61,176,274,400,W),T('de contenu grâce à l’IA.',61,195,134,400,W),
  T('<b>Riverside</b> : parfait pour des enregistrements',61,226,262,400,W),T('de qualité professionnelle à distance.',61,245,213,400,W),
  T('<b>Podcastle</b> : la solution la plus simple et complète',61,277,281,400,W),T('pour se lancer rapidement.',61,296,155,400,W),
  T('Les 3 outils intègrent des fonctionnalités IA puissantes',61,327,295,400,W),T('qui font gagner un temps énorme.',61,346,193,400,W),
  T('Voir le comparatif complet sur',86,409,203,700,'#2f2a86'),T('REFLEX-IA',86,431,76,700,'#2f2a86')])
