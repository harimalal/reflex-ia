# Copie vidéos et couvertures, met à jour INDEX et registre. python3 livrer.py 50 51
# Un encodage du 57 dure ~2 min : lancer en arrière-plan, sans timeout, et vérifier la durée du fichier livré.
import sys,os,json,shutil,subprocess
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/'
L={55:('55-boss','« Ton idée tient 3 coups ? » : une idée d’abonnement affronte un boss en pixels','BOSS',None,'tester une idee avant de la lancer','trois coups puis revanche','jeu video en pixels','consoles 16 bits'),
56:('56-file','« Encore la même question ? » : 60 messages de clients deviennent 60 personnages, et la file la plus longue désigne le coupable','FILE',None,'questions clients qui reviennent','foule puis file puis cause','foule miniature en 3D','place et foule'),
57:('57-depart','« Réunion finie. Qui fait quoi ? » : les actions d’une réunion sur un tableau de gare, trois trains sans conducteur','DÉPART',None,'actions apres une reunion','six qui partent trois qui restent','tableau de gare a palettes','palettes et gare'),
58:('58-paye','« On te doit de l’argent. Et tu t’excuses ? » : une relance passe de 99 à 53 mots','PAYÉ',None,'relance de facture','mots ejectes puis mail refait','affiche suisse animee','coups et papier'),
59:('59-scanner','« Regarde ce que tu colles dans l’IA » : un mail de cliente passe au scanner de bagages','SCANNER',None,'donnees personnelles dans un prompt','radio puis test en double','radiographie en couleur','aeroport')}
import glob
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf));K=next(k for k,v in R.items() if isinstance(v,list) and v and 'n' in v[-1])
for n in map(int,sys.argv[1:]):
    f,t,m,res,su,stc,sty,snd=L[n];import unicodedata;k=unicodedata.normalize('NFD',m).encode('ascii','ignore').decode();res=os.path.basename(glob.glob(f'{D}/ressources/{k}*.html')[0])[:-5];src=f'{D}/{f}/{f}.mp4';dst=f'{I}reel-instagram-reflexia-{n}.mp4';subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-c:v','libx264','-preset','medium','-crf','21','-maxrate','9M','-bufsize','18M','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',dst],check=True) if os.path.getsize(src)>4e7 else shutil.copy(src,dst);shutil.copy(f'{D}/{f}/couverture.png',f'{I}couverture-reel-instagram-reflexia-{n}.png')
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]));ds=f'{d:.1f} s'.replace('.',',')
    if f'| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · {t} (vrai test, exemple inventé) ; CTA « Commente {m} » (ressource `ressources/{res}.html`, à mettre en ligne) ; modèle libre : {sty} | {ds} | `CONTENT/2026-12-27_lot-cinq-styles/` | voix Sadachbia enjouée, bruitages, **sans musique** |\n"
    if not any(x['n']==n for x in R[K]): R[K].append(dict(n=n,statut='a_valider',gisement='claude',sujet=su,format='univers libre',style=sty,structure=stc,son=snd,preuve='demonstration reelle',mot_cle=m,ressource='phrase a coller et precautions'))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
