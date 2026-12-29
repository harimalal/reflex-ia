# Copie vidéos et couvertures, met à jour INDEX et registre. python3 outils/livrer.py 66 67…
import sys,os,json,shutil,subprocess,glob,unicodedata
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/'
L={66:('« Demande un nombre au hasard à Claude : c’est sept ! » : 30 essais, 30 fois 7, et la phrase qui évite la réponse de tout le monde','SEPT','sortir de la reponse attendue','jeu puis meme nom puis interdiction puis clients','plateau de jeu televise en 3D','roue et cloches','vrais essais, boutique inventée'),
67:('« Tu appuies sur Entrée. Il se passe quoi, là-dessous ? » : un étage par étape, du mot coupé au mot deviné, puis le détail qui change la réponse','ENTRÉE','ce que fait claude entre question et reponse','descente etage par etage','immeuble en coupe 3D','ascenseur et billes','vrais essais, chemin simplifié'),
68:('« Les codes secrets de Claude ? On les a testés » : cinq codes sur une machine, un seul officiel, une phrase normale qui fait mieux','CODES','codes secrets de claude testes','cinq verdicts puis mieux','machine de test 3D','presse et tampons','vrai test, 8 essais par code'),
69:('« Ton quota Claude fond ? C’est ta conversation ! » : la valise pesée à chaque message, trois réflexes','VALISE','quota qui fond trop vite','poids puis comparaison puis trois reflexes','comptoir d aeroport 3D','tapis et balance','vraie mesure'),
70:('« L’État a ouvert ses données. Branche Claude dessus ! » : où sont les voitures électriques, en nombre puis en proportion','CARTE','donnees publiques dans claude','carte puis retournement puis croisement','carte de france 3D','souffles et pops','vraie demande, vrais chiffres data.gouv.fr')}
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf))
for n in map(int,sys.argv[1:]):
    t,m,su,stc,sty,snd,pr=L[n];d=glob.glob(f'{D}/{n}-*')[0];src=f'{d}/{os.path.basename(d)}.mp4';k=unicodedata.normalize('NFD',m).encode('ascii','ignore').decode();res=os.path.basename(glob.glob(f'{D}/ressources/{k}_*.html')[0])
    shutil.copy(src,f'{I}reel-instagram-reflexia-{n}.mp4');shutil.copy(f'{D}/couvertures/couverture-{n}.png',f'{I}couverture-reel-instagram-reflexia-{n}.png')
    s=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]));ds=f'{s:.1f} s'.replace('.',',')
    if f'\n| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · {t} ({pr}) ; CTA « Commente {m} » (ressource `ressources/{res}`, à mettre en ligne) ; présentateur animé ; style : {sty} | {ds} | `CONTENT/2026-12-29_lot-prioritaires/` | voix Sadachbia enjouée, bruitages, **sans musique** |\n"
    if not any(x['n']==n for x in R['reels']): R['reels'].append(dict(n=n,statut='a_valider',gisement='claude',sujet=su,format='presentateur',style=sty,structure=stc,son=snd,preuve='demonstration reelle',mot_cle=m,ressource='systeme a copier-coller'))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
