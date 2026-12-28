# Copie vidéos et couvertures, met à jour INDEX et registre. python3 outils/livrer.py 60 61…
import sys,os,json,shutil,subprocess,glob,unicodedata
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=os.path.dirname(D);I=C+'/REELS_INSTAGRAM/'
L={60:('« Tu viens de donner 14 h à 2 clients ! » : la page de réservation dit oui deux fois, une phrase la corrige','APPEL','page de reservation','erreur puis page puis correction puis doute','ecran filme, calendrier','clics et chocs','vrai test, clients inventés'),
61:('« Tu classes ce merci ? Tu vas perdre une vente ! » : l’urgence cachée en bas du mail, 12 mails triés en 3, 4 et 5','CAFÉ','tri des mails du matin','merci classe puis ligne cachee puis tri','ecran filme, telephone','clics et souffles','vrai tri, mails inventés'),
62:('« Attention, Claude t’invente des souvenirs ! » : cinq posts tirés de la vraie vidéo n°58, un faux souvenir, la phrase qui l’empêche','CINQ','une video en cinq posts','alerte puis cinq posts puis erreur','ecran filme, toile geante','souffles et pops','vraie vidéo, vrais posts'),
63:('« Tu comptes tes clients, ou tu les rappelles ? » : tableur ou Notion, une seule question pour choisir','DUEL','tableur ou notion pour ses clients','question puis duel puis verdict','ecran filme, duel coupe en deux','coups et clochette','vraie réponse, clients inventés'),
64:('« Ta page de vente a un trou en plein milieu ! » : le prix manque, et deux autres choses','BROUILLON','brouillon en page de vente','trou puis brouillon puis montage','ecran filme, page qui se monte','souffles et tacs','vraie page, offre inventée'),
65:('« Ta réunion est finie, et personne ne fait rien ! » : une page de notes devient une liste, la facture n’a aucun prénom','NOTES','photo de notes de reunion','notes puis liste puis deux manques','ecran filme, photo de notes','surligneur et tacs','exemple : notes et réunion inventées')}
idx=open(I+'INDEX.md').read();rf=C+'/REELS_FILE/registre.json';R=json.load(open(rf))
for n in map(int,sys.argv[1:]):
    t,m,su,stc,sty,snd,pr=L[n];d=glob.glob(f'{D}/{n}-*')[0];src=f'{d}/{os.path.basename(d)}.mp4';k=unicodedata.normalize('NFD',m).encode('ascii','ignore').decode();res=os.path.basename(glob.glob(f'{D}/ressources/{k}_*.html')[0])
    shutil.copy(src,f'{I}reel-instagram-reflexia-{n}.mp4');shutil.copy(f'{D}/couvertures/couverture-{n}.png',f'{I}couverture-reel-instagram-reflexia-{n}.png')
    s=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]));ds=f'{s:.1f} s'.replace('.',',')
    if f'\n| {n} |' not in idx: idx=idx.rstrip('\n')+f"\n| {n} | `reel-instagram-reflexia-{n}.mp4` | N°{n} · {t} ({pr}) ; CTA « Commente {m} » (ressource `ressources/{res}`, à mettre en ligne) ; présentateur animé ; style : {sty} | {ds} | `CONTENT/2026-12-28_lot-presentateur/` | voix Sadachbia enjouée, bruitages, **sans musique** |\n"
    if not any(x['n']==n for x in R['reels']): R['reels'].append(dict(n=n,statut='a_valider',gisement='claude',sujet=su,format='presentateur',style=sty,structure=stc,son=snd,preuve='demonstration reelle',mot_cle=m,ressource='systeme a copier-coller'))
open(I+'INDEX.md','w').write(idx);json.dump(R,open(rf,'w'),ensure_ascii=False,indent=1)
