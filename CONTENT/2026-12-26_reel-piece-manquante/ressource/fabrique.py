"""Assemble la page ressource en un seul fichier (images et police incluses)."""
import base64,io,os
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(H)
def im(p,w,crop=None,fmt='WEBP'):
    i=Image.open(p); i=i.crop(crop) if crop else i; i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS); b=io.BytesIO(); i.save(b,fmt,quality=82); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
A=R+'/video/assets/'; I=R+'/work/img/'
g=Image.open(I+'nuage.jpg').size
V={'HERO':im(R+'/couvertures/option-1.png',760,(60,900,1020,1700)),'NUAGE':im(I+'nuage.jpg',640,(0,int(.33*g[1]),g[0],int(.70*g[1]))),'COFFRET':im(I+'coffret.jpg',640,(0,int(.25*g[1]),g[0],int(.76*g[1]))),'ENV':im(A+'s_envO.png',360),'PIECE':im(A+'p_11.png',300),
 'BALOO':'data:font/ttf;base64,'+base64.b64encode(open(R+'/video/fonts/Baloo800.ttf','rb').read()).decode()}
h=open(H+'/modele.html',encoding='utf-8').read()
for k,v in V.items(): h=h.replace('{{'+k+'}}',v)
open(H+'/recette-piece-manquante.html','w',encoding='utf-8').write(h); print(len(h)//1024,'Ko')
