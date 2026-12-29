# Copie vidéos et couvertures, met à jour INDEX et registre à partir des fiches. python3 outils/livrer.py 71 72…
import sys,json,shutil,subprocess,glob,os,unicodedata
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/';LOT=os.path.basename(D)
M=dict(zip(range(71,81),'STYLE LIMITE PAGE CASIER RÉGLAGE AVION ANNÉE FICHE ARRÊT AFFICHE'.split()))
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf))
for n in map(int,sys.argv[1:]):
    d=glob.glob(f'{D}/{n}-*')[0];x=json.load(open(d+'/fiche.json'));m=M[n];src=f'{d}/{os.path.basename(d)}.mp4';k=unicodedata.normalize('NFD',m).encode('ascii','ignore').decode();res=os.path.basename(glob.glob(f'{D}/ressources/{k}_*.html')[0]);note=json.load(open(d+'/notes.json'))[-1]
    shutil.copy(src,f'{I}reel-instagram-reflexia-{n}.mp4');shutil.copy(f'{D}/couvertures/couverture-{n}.png',f'{I}couverture-reel-instagram-reflexia-{n}.png')
    s=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]));ds=f'{s:.1f} s'.replace('.',',')
    if f'\n| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · « {x['hook']} » : {x['promesse']} (vrai essai ; {x['limite']}) ; CTA « Commente {m} » (ressource `ressources/{res}`, à mettre en ligne) ; présentateur animé ; format : {x['format']} | {ds} | `CONTENT/{LOT}/` | voix Sadachbia enjouée, bruitages, **sans musique** |\n"
    if not any(r['n']==n for r in R['reels']): R['reels'].append(dict(n=n,statut='a_valider',gisement='tendance',sujet=x['sujet'],format=x['format'],style=(x.get('objet') or x['format'])+' sur fond clair',structure=x['structure'],son='bruitages',preuve=x['preuve'],mot_cle=m,ressource='systeme a copier-coller',moule=x['moule']))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
