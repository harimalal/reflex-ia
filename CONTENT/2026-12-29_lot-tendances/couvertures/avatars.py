# Avatar détouré (PNG transparent) pour les couvertures : python3 avatars.py
import sys,os,json,tempfile
D=os.path.dirname(os.path.abspath(__file__));SK=os.path.join(D,'../../../.claude/skills/presentateur-reflexia/scripts/presentateur.py')
nom,pose,cote,polo,bouche,hum=sys.argv[1:7]
j=os.path.join(tempfile.mkdtemp(),'t.json')
json.dump({"voix":os.path.join(D,'../../2026-12-28_lot-presentateur/60-reservations/tex/voix.wav'),"fond":"#ffffff","polo":polo,"sous_titres":"aucun","phrases":[{"debut":0,"humeur":hum,"cote":cote,"gestes":[[pose,0.3]]}]},open(j,'w'))
src=open(SK).read().split('# ---------- sous-titres')[0]
sys.argv=[SK,j,'/dev/null'];sys.path.insert(0,os.path.dirname(SK));__file__=SK
g={'__file__':SK,'__name__':'avatar'};exec(compile(src,SK,'exec'),g)
g['formes'][:]=[bouche]*len(g['formes']);g['S_']=1.15
im,_=g['perso'](36);g['Image'].fromarray(im).save(os.path.join(D,'avatars',nom+'.png'));print(nom,im.shape)
