# Copie vidéos et couvertures, met à jour INDEX et registre. python3 outils/livrer.py 60 61…
import sys,os,json,shutil,subprocess,glob,unicodedata
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/'
L={60:('« Tu veux une page de réservation, sans coder ? » : la page accepte deux clients à la même heure, une phrase la corrige','APPEL','page de reservation','page puis double reservation puis correction','ecran filme au telephone sur un bureau','bois et clics','vrai test, exemple inventé'),
61:('« Tu passes encore ta matinée à trier tes mails ? » : 12 mails triés, l’urgence était cachée dans un merci','CAFÉ','tri des mails du matin','tri puis message cache','motion design a plat','cartes et tampon','vrai tri, mails inventés'),
62:('« Tu fais une vidéo, et tu ne la postes qu’une fois ? » : cinq posts tirés de la vraie vidéo n°58','CINQ','une video en cinq posts','bande puis cinq sorties','coulisses table de montage','pellicule et papier','vraie vidéo, vrais posts'),
63:('« Tableur ou Notion ? » : un duel en deux manches, le verdict dépend de ce que tu fais','DUEL','tableur ou notion pour ses clients','duel en deux manches','duel a frontiere mobile','coups et clochette','vraie réponse, clients inventés'),
64:('« Ta page de vente est encore en brouillon ? » : les lignes deviennent une page, il manque le prix','BROUILLON','brouillon en page de vente','montage puis trou','fichier vivant','page et pose','vraie page, offre inventée'),
65:('« Ta réunion est finie, mais qui fait quoi ? » : une photo de notes, et la facture que personne n’a prise','NOTES','photo de notes de reunion','liste puis ligne sans prenom','cahier au stylo','stylo et papier','vraie lecture, réunion inventée')}
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf))
for n in map(int,sys.argv[1:]):
    t,m,su,stc,sty,snd,pr=L[n];d=glob.glob(f'{D}/{n}-*')[0];src=f'{d}/{os.path.basename(d)}.mp4';k=unicodedata.normalize('NFD',m).encode('ascii','ignore').decode();res=os.path.basename(glob.glob(f'{D}/ressources/{k}_*.html')[0])
    shutil.copy(src,f'{I}reel-instagram-reflexia-{n}.mp4');shutil.copy(d+'/couverture.png',f'{I}couverture-reel-instagram-reflexia-{n}.png')
    s=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]));ds=f'{s:.1f} s'.replace('.',',')
    if f'\n| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · {t} ({pr}) ; CTA « Commente {m} » (ressource `ressources/{res}`, à mettre en ligne) ; présentateur animé ; style : {sty} | {ds} | `CONTENT/2026-12-28_lot-presentateur/` | voix Sadachbia enjouée, bruitages, **sans musique** |\n"
    if not any(x['n']==n for x in R['reels']): R['reels'].append(dict(n=n,statut='a_valider',gisement='claude',sujet=su,format='presentateur',style=sty,structure=stc,son=snd,preuve='demonstration reelle',mot_cle=m,ressource='systeme a copier-coller'))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
