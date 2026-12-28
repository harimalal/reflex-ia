"""Détoure les objets o_*.jpg sur fond vert → p_*.webp (alpha, bords sans vert ; magenta = trou). python3 outils/detoure.py 60-reservations"""
import sys,glob,os,cv2,numpy as np
from PIL import Image
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for f in sys.argv[1:]:
    for p in glob.glob(f'{D}/{f}/img/o_*.jpg'):
        a=cv2.imread(p)[:,:,::-1].astype(np.float32);r,g,b=a[...,0],a[...,1],a[...,2]
        v=g-np.maximum(r,b);al=1-np.clip((v-26)/70,0,1);g2=np.minimum(g,np.maximum(r,b)+6);a[...,1]=np.where(v>4,g2,g)
        if any(k in p for k in('o_tel','o_loupe')): m=np.minimum(r,b)-g;al*=1-np.clip((m-50)/70,0,1)
        n,l,s,_=cv2.connectedComponentsWithStats((al>.4).astype(np.uint8));keep=np.isin(l,[i for i in range(1,n) if s[i,4]>400])
        al*=cv2.dilate(keep.astype(np.uint8),np.ones((5,5)));al=cv2.GaussianBlur(cv2.erode(al,np.ones((3,3))),(0,0),.7)
        ys,xs=np.where(al>.3);y0,y1,x0,x1=max(ys.min()-3,0),ys.max()+4,max(xs.min()-3,0),xs.max()+4
        im=Image.fromarray(np.dstack([a,al*255]).clip(0,255).astype(np.uint8)[y0:y1,x0:x1]);q=p.replace('/o_','/p_').replace('.jpg','.webp');im.save(q,quality=92);print(os.path.basename(q),im.size)
