"""Le puzzle : on part du tableau en pâte généré (mur.jpg), on le découpe en 9 vraies pièces. Trou et pièce s'emboîtent au pixel près."""
from pate import *
N=3; TR=(1,1)   # colonne, ligne de la pièce manquante
A=Image.open(f'{IMG}/mur.jpg').convert('RGB'); Z=2
A=A.resize((A.width*Z,A.height*Z),Image.LANCZOS); a=np.asarray(A).astype(float)/255; Hh,W=a.shape[:2]
teal=(a[...,1]>a[...,0]+.18)&(a[...,1]>a[...,2]-.02); lab,n=nd.label(teal); g=np.argmax(nd.sum(teal,lab,range(1,n+1)))+1
s=nd.find_objects(lab)[g-1]; y0,y1,x0,x1=s[0].start,s[0].stop,s[1].start,s[1].stop; print('intérieur',x0,y0,x1,y1)
# rectangle utile : on déborde un peu sous le cadre
x0-=6; x1+=6; y0-=6; y1+=6; cw,ch=(x1-x0)/N,(y1-y0)/N
frame=~nd.binary_fill_holes(lab==g)
org=(a[...,0]>a[...,1]+.14)&(a[...,0]>a[...,2]+.16); l2,_=nd.label(org); fr=l2==l2[(y0+y1)//2,x0-40]; cadre=nd.binary_closing(fr,iterations=4)
ys,xs=np.where(cadre); FX0,FX1,FY0,FY1=xs.min(),xs.max(),ys.min(),ys.max(); print('cadre',FX0,FY0,FX1,FY1)
def tenon(p,q,sgn):
    """bord de puzzle de p à q : cou étroit, tête ronde"""
    P=np.array(p,float); Q=np.array(q,float); d=Q-P; n=np.array([-d[1],d[0]])*sgn
    B=[[(0,0),(.20,.03),(.40,.045),(.415,-.02)],[(.415,-.02),(.42,-.05),(.33,-.10),(.36,-.15)],[(.36,-.15),(.36,-.225),(.64,-.225),(.64,-.15)],[(.64,-.15),(.67,-.10),(.58,-.05),(.585,-.02)],[(.585,-.02),(.60,.045),(.80,.03),(1,0)]]
    o=[]
    for b in B:
        b=np.array(b); t=np.linspace(0,1,26)[:,None]; c=(1-t)**3*b[0]+3*(1-t)**2*t*b[1]+3*(1-t)*t*t*b[2]+t**3*b[3]
        o+= [tuple(P+u*d+v*n) for u,v in c]
    return o
rng=np.random.default_rng(5); sh={(c,r):rng.choice([-1,1]) for c in range(N) for r in range(N+1)}; sv={(c,r):rng.choice([-1,1]) for c in range(N+1) for r in range(N)}
# la pièce manquante : deux tenons dehors, deux dedans, silhouette la plus « puzzle » possible
c,r=TR; sh[(c,r)]=1; sh[(c,r+1)]=1; sv[(c,r)]=1; sv[(c+1,r)]=1
def pt(c,r): return (x0+c*cw,y0+r*ch)
def hb(c,r): return tenon(pt(c,r),pt(c+1,r),sh[(c,r)]) if 0<r<N else [pt(c,r),pt(c+1,r)]
def vb(c,r): return tenon(pt(c,r),pt(c,r+1),sv[(c,r)]) if 0<c<N else [pt(c,r),pt(c,r+1)]
def contour(c,r): return hb(c,r)+vb(c+1,r)+hb(c,r+1)[::-1]+vb(c,r)[::-1]
SS=2
def masque(poly):
    m=Image.new('L',(W*SS,Hh*SS),0); ImageDraw.Draw(m).polygon([(x*SS,y*SS) for x,y in poly],fill=255)
    return np.asarray(m.resize((W,Hh),Image.LANCZOS)).astype(float)/255
# 1) rainures
lg=Image.new('L',(W*SS,Hh*SS),0); D=ImageDraw.Draw(lg)
for c in range(N):
    for r in range(1,N): D.line([(x*SS,y*SS) for x,y in hb(c,r)],fill=255,width=3*SS,joint='curve')
for r in range(N):
    for c in range(1,N): D.line([(x*SS,y*SS) for x,y in vb(c,r)],fill=255,width=3*SS,joint='curve')
li=np.asarray(lg.resize((W,Hh),Image.LANCZOS)).astype(float)/255; di=nd.distance_transform_edt(li<.4)
h=-9*np.exp(-(di/5.0)**2); df,_=relief(h); ecl=1+.75*(df-L[2]); ecl*=1-.62*np.exp(-(di/2.0)**2)
inn=(lab==g)|(nd.binary_fill_holes(lab==g)); inn=nd.binary_erosion(nd.binary_closing(inn,iterations=6),iterations=2)
E=np.where(inn,ecl,1)[...,None]; plein=np.clip(a*E,0,1)
sv_=lambda x,f,q=93: Image.fromarray((x.clip(0,1)*255).astype('uint8')).save(f,quality=q)
# 2) cavité (fond du cadre sous les pièces) avec l'ombre du bord haut-gauche
def cavite(m,prof=26,fond='#43202E'):
    b=m>.5; ferme=1-b.astype(float); omb=np.zeros_like(m)
    for k in np.linspace(0,1,14): omb=np.maximum(omb,nd.shift(ferme,(prof*k*.9,prof*k),order=0,mode='nearest'))
    omb=nd.gaussian_filter(omb,4); rg=np.random.default_rng(3); t=1+.012*bruit(rg,m.shape,30)
    f=hexa(fond)[None,None]*t[...,None]*(1-.62*omb[...,None])
    # tranche éclairée en bas à droite
    tr=(np.clip(b.astype(float)-nd.shift(b.astype(float),(-7,-7),order=0),0,1)); tr=nd.gaussian_filter(tr,1)
    return f*(1-.55*tr[...,None])+np.array([.46,.72,.62])*.55*tr[...,None]
mT=masque(contour(*TR)); cav=cavite(mT); bordn=nd.gaussian_filter(mT,1)
trou=plein*(1-mT[...,None])+cav*mT[...,None]
halo=nd.gaussian_filter((mT>.5).astype(float),2.2); lev=(halo*(1-mT))[...,None]; trou=np.clip(trou*(1+.30*lev),0,1)   # arête adoucie
# 3) mur nu (cadre retiré)
bande=a[int(FY0*.30):int(FY0*.92)]; rep=int(np.ceil(Hh/bande.shape[0])); til=np.concatenate([bande if k%2==0 else bande[::-1] for k in range(rep)],0)[:Hh]
mz=np.zeros((Hh,W)); mz[FY0-60:FY1+120,max(0,FX0-40):FX1+130]=1; mz=nd.gaussian_filter(mz,26)[...,None]
lo=nd.gaussian_filter(a,(60,60,0)); wallc=np.median(a[FY0-160:FY0-60,300:-300],axis=(0,1)); bas=np.median(a[FY1+130:FY1+190,300:-300],axis=(0,1))
gr=np.linspace(0,1,Hh)[:,None,None]; yy=np.arange(Hh)[:,None,None]; tt=np.clip((yy-FY0)/(FY1+130-FY0),0,1); cible=wallc*(1-tt)+bas*tt
det=til-nd.gaussian_filter(til,(40,40,0)); nu=a*(1-mz)+np.clip(cible+det,0,1)*mz
# cadre seul + ombre portée, posé sur le mur nu ; cadre vide = fond de cavité
mC=nd.gaussian_filter(cadre.astype(float),1.0); zone=np.zeros((Hh,W)); zone[y0:y1,x0:x1]=1; zin=zone*(1-mC)
cav0=cavite(zin,22); vide=a*(1-zin[...,None])+cav0*zin[...,None]
if __name__=='__main__':
    sv_(plein,f'{OUT}/mur_plein.jpg'); sv_(trou,f'{OUT}/mur_trou.jpg'); sv_(nu,f'{OUT}/mur_nu.jpg'); sv_(vide,f'{OUT}/mur_vide.jpg')
    info={'W':W,'H':Hh,'cadre':[int(v) for v in (FX0,FY0,FX1,FY1)],'pieces':[]}
    px0,py0=x0-0,y0
    for r in range(N):
        for c in range(N):
            m=masque(contour(c,r)); b=m>.5; ys,xs=np.where(b); P=46; Y0,Y1,X0,X1=ys.min()-P,ys.max()+P,xs.min()-P,xs.max()+P
            m=m[Y0:Y1,X0:X1]; src=a[Y0:Y1,X0:X1].copy(); b=m>.5
            # hors du dessin (sous le cadre) : on prolonge la couleur du dessin
            ok=inn[Y0:Y1,X0:X1]; idx=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True); src=src[tuple(idx)]
            if (c,r)==TR:   # la pièce vedette est tout corail : on efface les miettes du cou de l'escargot
                co=(src[...,0]>src[...,1]+.17)&(src[...,0]>src[...,2]+.17)&(src[...,0]>.62); co=nd.binary_erosion(nd.binary_opening(co,iterations=3),iterations=5)|(nd.distance_transform_edt(b)>70)&co; idx=nd.distance_transform_edt(~co,return_distances=False,return_indices=True); fl=src[tuple(idx)]; fl=nd.gaussian_filter(fl,(5,5,0)); loin=nd.gaussian_filter((~nd.binary_dilation(co,iterations=6)).astype(float),2)[...,None]; src=src*(1-loin)+fl*loin
            d=nd.distance_transform_edt(b); x=np.clip(d/9,0,1); hh=nd.gaussian_filter(7*np.sqrt(1-(1-x)**2),1.6); df,sp=relief(hh)
            top=np.clip(src*(1+.62*(df-L[2]))[...,None]*(.90+.10*x)[...,None]+(sp**14*.05)[...,None],0,1)
            al=nd.gaussian_filter(b.astype(float),.8)
            # épaisseur : on extrude vers le bas-droite
            ep=np.zeros_like(al); 
            for k in range(1,17): ep=np.maximum(ep,nd.shift(al,(k*.95,k*.62),order=1))
            col=nd.gaussian_filter(src,(6,6,0))*.60; 
            C=col*(1-al[...,None])+top*al[...,None]; Af=np.maximum(al,ep)
            im=avec_ombre(C,Af,16,11,.36) if (c,r)==TR else avec_ombre(C,Af,9,7,.34)
            im.save(f'{OUT}/p_{c}{r}.png'); info['pieces'].append({'c':c,'r':r,'x':int(X0),'y':int(Y0),'w':im.width,'h':im.height})
    # pochoir : silhouette du trou (SVG)
    q=contour(*TR); info['trou']=[[round(float(x),1),round(float(y),1)] for x,y in q]
    fr_=avec_ombre(a[FY0-60:FY1+90,FX0-60:FX1+90],nd.gaussian_filter(cadre.astype(float),1.0)[FY0-60:FY1+90,FX0-60:FX1+90],34,20,.34); fr_.save(f'{OUT}/cadre.png'); info['cadre_png']=[int(FX0-60),int(FY0-60),fr_.width,fr_.height]
    json.dump(info,open(f'{OUT}/puzzle.json','w')); print(info['pieces'][4])
