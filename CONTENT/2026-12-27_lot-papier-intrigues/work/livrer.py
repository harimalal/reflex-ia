# Copie vidéos et couvertures, met à jour INDEX et registre. python3 livrer.py 50 51
import sys,os,json,shutil,subprocess
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/'
L={50:('50-coupable','« Qui fait fuir tes clients ? » : trois suspects alignés, 41 avis, un seul coupable','COUPABLE','COUPABLE_qui-fait-fuir-tes-clients','coupable dans les avis clients','fausses pistes puis coupable'),
51:('51-mefiant','« Ton client part à cette phrase » : une page de vente jouée au théâtre devant un spectateur méfiant','MÉFIANT','MEFIANT_la-phrase-ou-ton-client-part','page de vente lue par un mefiant','depart puis correction puis second depart'),
52:('52-oui','« Elle a dit oui. Tu l’as raté. » : la seconde exacte où la cliente était prête','OUI','OUI_le-moment-ou-elle-etait-prete','moment du oui dans un appel','retour en arriere sur une seconde'),
53:('53-ticket','« Tu paies encore ça ? » : 126 lignes de dépenses, 553 € de fuites','TICKET','TICKET_ce-que-tu-paies-encore','abonnements oublies','fuite puis addition'),
54:('54-rebours','« Ton lancement est déjà en retard » : un planning remonté depuis la fin, à l’échelle','REBOURS','REBOURS_ton-lancement-depuis-la-fin','planning a rebours','compte a rebours puis sauvetage')}
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf));K=next(k for k,v in R.items() if isinstance(v,list) and v and 'n' in v[-1])
for n in map(int,sys.argv[1:]):
    f,t,m,res,su,stc=L[n];src=f'{D}/{f}/{f}.mp4';shutil.copy(src,f'{I}reel-instagram-reflexia-{n}.mp4');shutil.copy(f'{D}/{f}/couverture.png',f'{I}couverture-reel-instagram-reflexia-{n}.png')
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]));ds=f'{d:.1f} s'.replace('.',',')
    if f'| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · {t} (vrai test, exemple inventé) ; CTA « Commente {m} » (ressource `ressources/{res}.html`, à mettre en ligne) ; modèle papier | {ds} | `CONTENT/2026-12-27_lot-papier-intrigues/` | voix Sadachbia enjouée, bruitages de papier, **sans musique** |\n"
    if not any(x['n']==n for x in R[K]): R[K].append(dict(n=n,statut='a_valider',gisement='claude',sujet=su,format='intrigue en papier decoupe',style='papier decoupe et objets a jambes',structure=stc,son='papier et pas',preuve='demonstration reelle',mot_cle=m,ressource='phrase a coller et precautions'))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
