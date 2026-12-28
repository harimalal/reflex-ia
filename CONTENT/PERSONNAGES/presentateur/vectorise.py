"""Convertit une base en aplats en vrai SVG. python3 vectorise.py v6/f4-base.png v6/f4.svg [nb_couleurs]. Fond transparent si FOND=0."""
import sys,os,cv2,numpy as np,vtracer,tempfile
src,dst=sys.argv[1:3];n=int(sys.argv[3]) if len(sys.argv)>3 else 22
im=cv2.imread(src)
if os.environ.get('OR'):  # OR="x0,y0,x1,y1" : chaîne, croix et liseré forcés en or franc avant conversion
    x0,y0,x1,y1=(int(a) for a in os.environ['OR'].split(','));z=im[y0:y1,x0:x1];h=cv2.cvtColor(z,cv2.COLOR_BGR2HSV)
    m=(h[...,0]>=10)&(h[...,0]<=32)&(h[...,1]>=35)&(h[...,2]>=150)
    m=cv2.dilate(m.astype(np.uint8),np.ones((2,2),np.uint8))>0;z[m]=(70,180,232)
im=cv2.bilateralFilter(im,7,22,5);im=cv2.resize(im,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC)
lab=cv2.cvtColor(im,cv2.COLOR_BGR2LAB);H,W=lab.shape[:2]
# couleurs apprises sur les zones calmes seulement (pas sur les bords lissés)
g=cv2.morphologyEx(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),cv2.MORPH_GRADIENT,np.ones((5,5)))
p=lab[g<7].astype(np.float32);u=np.unique((p//3).astype(np.int32),axis=0,return_index=True,return_counts=True)
pts=p[u[1]];w=np.sqrt(u[2]);r=np.random.default_rng(1);ech=pts[r.choice(len(pts),40000,p=w/w.sum())]
cv2.setRNGSeed(1);_,_,c=cv2.kmeans(ech,n,None,(3,50,.3),4,cv2.KMEANS_PP_CENTERS)
# fusion des teintes presque identiques
k=[]
for x in c:
    if all(np.linalg.norm(x-y)>9 for y in k):k.append(x)
c=np.array(k,np.float32);q=lab.reshape(-1,3).astype(np.float32)
i=np.concatenate([((b[:,None]-c[None])**2).sum(2).argmin(1) for b in np.array_split(q,60)]).reshape(H,W).astype(np.uint8)
pal=cv2.cvtColor(c.astype(np.uint8)[None],cv2.COLOR_LAB2BGR)[0]
o=cv2.medianBlur(pal[i],7);t=tempfile.mktemp(suffix='.png');cv2.imwrite(t,o)
vtracer.convert_file(t,dst,vtracer.Config(mode='spline',hierarchical='stacked',filter_speckle=12,color_precision=8,layer_difference=0,corner_threshold=70,length_threshold=5.0,splice_threshold=50,path_precision=1))
s=open(dst).read();s=s.replace('<svg ',f'<svg viewBox="0 0 {W} {H}" ',1) if 'viewBox' not in s else s
open(dst,'w').write(s);print(dst,len(c),'couleurs',s.count('<path'),'tracés',len(s)//1024,'Ko')
