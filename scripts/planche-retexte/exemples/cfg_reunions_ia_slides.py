# Planche « réunions IA » (Fathom, Fireflies, Fellow) : slides individuelles 1080×1350 (4:5). Coordonnées = px de la slide source.
def T(t,x,yc,w,wt=400,col='#0b0b14',al='l'): return dict(t=t,x=x,yc=yc,w=w,wt=wt,col=col,al=al)
HL='<span class="hl">%s</span>'
G='#2f3040'; B='#0b0b14'
S={}
def base(pill,chip,**k):
    d=dict(row=1,dx=0,dy=0,pill=pill,chip=chip,corners=False,edge=(0,0,0,0)); d.update(k); return d
# 1
S[1]=base([54,30,244,64],None,
 bg=[[54,30,298,96],[50,110,915,388],[70,392,900,498]],flat=[],
 items=[T('Tes réunions sont',72,160,703,900,B),T('pleines de décisions.',76,245,804,900,B),T(HL%'Où sont-elles'+' après ?',75,330,822,900,B),
  T('Fathom, Fireflies ou Fellow :',78,415,598,400,B),T('quel outil de notes IA choisir en 2026 ?',78,467,812,400,B)])
# 2
S[2]=base([40,24,215,66],[938,24,102,72,'2/8'],
 bg=[[40,24,256,94],[935,22,1042,100],[45,110,880,372],[70,380,880,468]],
 flat=[dict(rect=[140,618,340,705],ref=[338,670,346,680]),dict(rect=[500,618,690,705],ref=[684,670,692,680]),dict(rect=[832,618,1038,705],ref=[1034,670,1040,680]),
       dict(rect=[96,735,355,910],ref=[356,760,362,770]),dict(rect=[448,735,690,930],ref=[684,760,692,770]),dict(rect=[788,735,1042,918],ref=[1044,760,1050,770]),
       dict(rect=[240,1225,845,1300],ref=[960,1240,970,1250])],
 items=[T(HL%'3 outils,'+' 3 façons',72,160,683,900,B),T('de mieux gérer',72,245,622,900,B),T('tes réunions.',72,328,520,900,B),
  T('Même objectif : des notes claires et exploitables.',75,402,793,400,G),T('Mais chaque outil a sa spécialité.',75,441,528,400,G),
  T(HL%'Capture et résumé,',147,633,187,700,B),T('gratuit et illimité',147,663,150,400,B),T('selon l’article.',147,691,123,400,B),
  T(HL%'Connecte',506,635,100,700,B),T('les échanges',506,665,122,400,B),T('au CRM.',506,692,81,400,B),
  T(HL%'Prépare, documente',838,638,194,700,B),T('et suit les actions.',838,667,162,400,B),
  T('Enregistrement automatique',98,750,252,400,G),T('Résumé par l’IA',98,791,140,400,G),T('Points clés et actions',98,831,187,400,G),T('Gratuit et sans limite',98,869,187,400,G),T('(selon l’article)',98,896,129,400,G),
  T('Transcription et résumé',451,751,212,400,G),T('Intégrations (CRM, Slack,',451,793,229,400,G),T('Notion, etc.)',451,820,111,400,G),T('Recherche intelligente',451,855,201,400,G),T('Idéal pour les équipes',451,890,196,400,G),T('commerciales et produit',451,916,221,400,G),
  T('Agendas et modèles',790,751,179,400,G),T('Notes collaboratives',790,793,178,400,G),T('Suivi des décisions et tâches',790,835,248,400,G),T('Idéal pour des réunions',790,874,203,400,G),T('plus efficaces',790,901,120,400,G),
  T('Le meilleur choix dépend de ce qui se passe',247,1245,590,400,G),T(HL%'avant, pendant et après la réunion.',247,1283,471,400,G)])
# 3
S[3]=base([58,24,217,66],[952,24,88,64,'3/8'],
 bg=[[55,22,278,92],[950,22,1040,90],[55,112,782,200],[55,200,815,404]],
 flat=[dict(rect=[85,640,520,862],ref=[495,760,505,770]),dict(rect=[610,645,1030,872],ref=[1010,700,1020,710]),dict(rect=[85,1075,525,1302],ref=[510,1150,520,1160]),dict(rect=[610,1080,1030,1302],ref=[1012,1100,1022,1110])],
 items=[T(HL%'4 critères'+' pour',87,165,681,900,B),T('choisir ton outil',87,262,710,900,B),T('de notes IA.',87,358,535,900,B),
  T('Précision',91,665,199,800,B),T('Une transcription fidèle,',91,721,361,400,G),T('même avec plusieurs',91,761,317,400,G),T('locuteurs, et des résumés',91,799,387,400,G),T('vraiment utiles.',91,838,229,400,G),
  T('Intégrations',615,670,261,800,B),T('Connexion facile avec',615,727,338,400,G),T('vos outils : Slack, Notion,',615,767,377,400,G),T('CRM, Zoom, Teams,',615,806,310,400,G),T('etc.',615,845,55,400,G),
  T('Fonctions avancées',91,1101,409,800,B),T('Résumés actionnables,',91,1155,341,400,G),T('extraction de clips, création',91,1194,406,400,G),T('de tâches, ajout à l’agenda',91,1233,401,400,G),T('et mode sans bot.',91,1272,269,400,G),
  T('Coût réel',613,1106,190,800,B),T('Les limites du gratuit,',615,1159,323,400,G),T('le prix par utilisateur',615,1198,306,400,G),T('et les quotas (transcription,',615,1238,391,400,G),T('stockage, export).',615,1277,258,400,G)])
# 4
S[4]=base([40,34,225,64],[940,32,102,68,'4/8'],
 bg=[[40,34,268,100],[938,30,1044,102],[55,125,830,425],[120,540,382,560]],
 flat=[dict(rect=[168,725,338,792],ref=[160,740,166,750]),dict(rect=[457,652,628,722],ref=[452,665,456,675]),dict(rect=[757,725,922,792],ref=[750,740,756,750]),
       dict(rect=[60,1130,352,1285],ref=[340,1110,348,1118]),dict(rect=[400,1130,700,1292],ref=[690,1110,698,1118]),dict(rect=[750,1130,1040,1262],ref=[1030,1110,1038,1118])],
 items=[T(HL%'Le podium 2026',62,187,710,900,B),T(' :',785,187,25,900,B),T('deux leaders,',77,278,573,900,B),T('deux spécialités.',77,370,718,900,B),
  T('18/20',205,757,100,700,'#3b3a8a'),T('18/20',492,687,104,700,'#0f6b49'),T('16/20',793,757,97,700,'#c2561c'),
  T('Fireflies.ai',75,1152,173,800,B),T('Intégrations CRM',75,1201,225,400,G),T('et sales intelligence.',75,1237,258,400,G),
  T('Fathom',413,1152,132,800,B),T('Gratuit illimité',413,1194,190,400,G),T('pour les notes',413,1231,195,400,G),T('et résumés.',413,1267,160,400,G),
  T('Fellow',762,1152,111,800,B),T('Agenda, notes',762,1201,189,400,G),T('et suivi des actions.',762,1237,246,400,G)])
# 5
S[5]=base([72,28,231,67],[898,28,114,74,'5/8'],edge=(0,28,0,0),
 bg=[[72,28,306,98],[896,26,1014,104],[60,115,810,490],[85,495,790,548],[85,548,685,596]],
 flat=[dict(rect=[215,660,445,775],ref=[435,640,443,648]),dict(rect=[215,835,440,945],ref=[432,818,440,826]),dict(rect=[215,1012,430,1092],ref=[428,995,436,1003])],
 items=[T('Fathom :',97,170,393,900,B),T('le meilleur choix',97,258,678,900,B),T('pour démarrer',97,343,611,900,B),T(HL%'gratuitement',97,432,558,900,B),
  T('Transcription, résumés et clips d’appel',95,525,675,400,G),T('gratuits à vie selon le comparatif.',95,568,580,400,G),
  T('Résumés',226,681,126,800,B),T('structurés',226,715,144,800,B),T('et points clés',226,751,163,400,G),
  T('Actions et',226,855,147,800,B),T('citations',226,888,121,800,B),T('horodatées',226,924,146,400,G),
  T('Partage simple',226,1034,197,800,B),T('des notes',226,1069,120,400,G)])
# 6
S[6]=base([70,28,205,64],[928,28,92,64,'6/8'],edge=(30,30,0,0),corners=True,
 bg=[[70,28,278,96],[926,26,1022,94],[60,115,820,262],[60,262,880,350],[85,350,820,436],],
 flat=[dict(rect=[838,182,1008,242],ref=[826,200,834,212]),dict(rect=[85,565,380,672],ref=[370,520,378,528]),dict(rect=[415,565,695,700],ref=[690,520,698,528]),dict(rect=[745,565,1010,700],ref=[1000,520,1008,528])],
 items=[T('Fireflies.ai :',93,148,397,900,B),T('le copilote des',93,228,501,900,B),T(HL%'équipes commerciales.',98,305,757,900,B),
  T('Transcrit les appels, résume les échanges',93,374,669,400,G),T('et synchronise les informations avec le CRM.',93,412,717,400,G),
  T('18/20',852,210,143,800,'#0f6b49'),
  T('Intégrations CRM',95,583,230,800,B),T('Salesforce, HubSpot,',95,623,255,400,G),T('Pipedrive, etc.',95,654,170,400,G),
  T('Recherche',426,583,142,800,B),T('intelligente',426,613,149,800,B),T('Retrouvez facilement',426,652,244,400,G),T('les sujets et décisions.',426,681,246,400,G),
  T('Sales intelligence',752,584,236,800,B),T('Temps de parole,',752,623,190,400,G),T('thèmes clés et clips',752,652,220,400,G),T('à partager.',752,681,120,400,G)])
# 7
S[7]=base([48,28,210,64],[936,26,100,66,'7/8'],
 bg=[[48,28,262,94],[934,24,1038,92],[45,115,745,380],[55,380,950,440],],
 flat=[dict(rect=[878,1238,1004,1284],ref=[866,1252,874,1262]),dict(rect=[80,575,325,700],ref=[320,560,328,568]),dict(rect=[435,575,680,700],ref=[676,560,684,568]),dict(rect=[795,575,1030,700],ref=[1024,560,1030,568]),
       dict(rect=[165,1222,600,1306],ref=[650,1240,660,1248])],
 items=[T('Fellow : la réunion',65,160,672,900,B),T(HL%'ne s’arrête pas',65,245,535,900,B),T('au compte-rendu.',65,328,645,900,B),
  T('Agenda avant, notes pendant, actions après.',65,408,878,400,G),
  T('AVANT',88,594,105,800,B),T('Ordre du jour',88,640,185,400,G),T('collaboratif',88,675,155,400,G),
  T('PENDANT',445,594,145,800,B),T('Transcription',445,640,180,400,G),T('et notes IA',445,675,148,400,G),
  T('APRÈS',804,594,96,800,B),T('Décisions et',804,640,166,400,G),T('tâches suivies',804,675,188,400,G),
  T('Dès 7 $/mois/utilisateur',171,1244,394,800,B),T('Plan Team, selon l’article.',171,1284,307,400,G),T('16/20',886,1260,106,800,B)])
# 8
S[8]=base([52,34,241,72],[926,30,112,78,'8/8'],
 bg=[[52,34,296,108],[924,28,1042,112],[60,135,910,432]],
 flat=[dict(rect=[225,490,595,578],ref=[560,470,600,476]),dict(rect=[225,645,595,740],ref=[560,626,600,632]),dict(rect=[225,805,500,905],ref=[540,788,580,794]),
       dict(rect=[245,985,900,1075],ref=[950,1000,960,1006]),dict(rect=[250,1150,750,1265],ref=[800,1130,810,1136])],
 items=[T('Le meilleur outil est',83,190,782,900,'#ffffff'),T('celui qui transforme',83,278,810,900,'#ffffff'),T('la réunion',83,368,402,900,'#ffffff'),T(HL%'en actions.',498,372,450,900,B),
  T('Solo /',238,510,95,700,B),T('gratuit illimité',238,551,223,700,B),T('Équipe commerciale /',238,671,342,700,B),T('CRM',238,713,78,700,B),T('Agenda + suivi',238,832,247,700,B),T('des décisions',238,875,225,700,B),
  T('Ne compare pas seulement la transcription :',252,1005,635,400,'#e8e9f4'),T('compare tout le workflow.',252,1047,385,700,'#FFD93B'),
  T('Lire le comparatif complet',258,1182,480,700,B),T('sur REFLEX-IA',258,1232,266,700,B)])
