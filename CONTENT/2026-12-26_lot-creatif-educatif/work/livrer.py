# Copie vidéos et couvertures, met à jour INDEX et registre. python3 livrer.py 44 45 46
import sys,os,json,shutil,subprocess
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/'
L={44:('04-skill','« Tu recolles encore cette consigne ? » : une consigne hebdomadaire devient un skill Claude','SKILL','SKILL_ta-consigne-une-seule-fois','écran de biais','skill qui retient une methode','ecran de biais plan fixe','repetition puis declencheur',.6),
45:('05-ca-bug','« Arrête de lui dire : ça marche pas » : les 4 infos qui font réparer une panne','BUG','BUG_la-phrase-qui-repare','écran-démo plein','decrire un bug sans coder','ecran demo plein cadre','mauvais puis bon reflexe',.6),
46:('09-croquis-page','« Ce croquis devient une page » : une photo de dessin raturé, une phrase, une page web','CROQUIS','CROQUIS_ton-dessin-en-page','écran de biais','croquis transforme en page web','ecran de biais plan fixe','avant accelere apres',.6),
47:('06-article-3-contenus','« Ton article peut devenir trois contenus » : trois agents, un carrousel, un post, un script','ARTICLE','ARTICLE_un-article-trois-contenus','écran-démo plein','un article decline par trois agents','ecran demo plein cadre','un devient trois',.6),
48:('08-charte','« Tes documents ? On dirait trois marques. » : une charte d’une page appliquée à trois fichiers','CHARTE','CHARTE_ta-marque-sur-une-page','écran de biais','charte appliquee a trois documents','ecran de biais plan fixe','avant apres puis variante',.6),
49:('10-bilan-vendredi','« T’as gagné combien ? » : quatre exports, un bilan d’une page, une cliente débitée deux fois','BILAN','BILAN_ta-semaine-en-une-page','écran de biais','bilan de la semaine et anomalie','ecran de biais plan fixe','question puis decouverte',.6)}
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf));K=next(k for k,v in R.items() if isinstance(v,list) and v and 'n' in v[-1])
for n in map(int,sys.argv[1:]):
    f,t,m,res,mod,su,st,stc,ti=L[n];src=f'{D}/{f}.mp4';dst=f'{I}reel-instagram-reflexia-{n}.mp4'
    d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
    shutil.copy(src,dst)
    if f'| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · {t} (vrai test, exemple inventé) ; CTA « Commente {m} » (ressource `ressources/{res}.html`, à mettre en ligne) ; modèle {mod} | {d:.1f} s".replace('.','.' ).replace(f'{d:.1f} s',f'{d:.1f} s'.replace('.',','))+" | `CONTENT/2026-12-26_lot-creatif-educatif/` | voix Sadachbia |\n"
    if not any(x['n']==n for x in R[K]): R[K].append(dict(n=n,statut='a_valider',gisement='claude',sujet=su,format='demonstration filmee',style=st,structure=stc,son='clavier et pouls',preuve='demonstration reelle',mot_cle=m,ressource='phrase a coller et precautions'))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
