"""planche.py sortie.png colonnes largeur_vignette fichier=légende… : grille numérotée"""
import sys,cv2,numpy as np;from PIL import Image,ImageDraw,ImageFont;import subprocess
out,co,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);it=[a.split('=',1) for a in sys.argv[4:]];h=w*16//9;m=w//22;hd=int(w*.17);ro=-(-len(it)//co)
f=subprocess.check_output(['fc-match','-f','%{file}','Inter:bold']).decode();F1=ImageFont.truetype(f,int(w*.062));F2=ImageFont.truetype(f,int(w*.043))
im=Image.new('RGB',(co*(w+m)+m,ro*(h+hd+m)+m),'#f7f1e3');d=ImageDraw.Draw(im)
for i,(p,l) in enumerate(it):
    x=m+(i%co)*(w+m);y=m+(i//co)*(h+hd+m);a,_,b=l.partition('|');d.text((x,y),f'{i+1}   {a}',font=F1,fill='#a3241d');d.text((x,y+hd*.52),b,font=F2,fill='#1c2c4c');im.paste(Image.open(p).convert('RGB').resize((w,h),Image.LANCZOS),(x,y+hd))
im.save(out,optimize=True)
