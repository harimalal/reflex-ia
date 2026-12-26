"""Moteur « laine » : scènes en brins 3D, rendues par laine.c. Unité du monde = 1 px de l'image finale ; y vers le bas, z vers l'œil."""
import ctypes, os, numpy as np, cv2, subprocess
D=os.path.dirname(os.path.abspath(__file__)); so=D+'/liblaine.so'
if not os.path.exists(so) or os.path.getmtime(so)<os.path.getmtime(D+'/laine.c'):
    subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp','-shared','-fPIC','-o',so,D+'/laine.c','-lmvec','-lm'])
C=ctypes.CDLL(so); fp=lambda a:a.ctypes.data_as(ctypes.POINTER(ctypes.c_float)); ip=lambda a:a.ctypes.data_as(ctypes.POINTER(ctypes.c_int))
F32=np.float32
def lin(h):
    if not isinstance(h,str): return np.asarray(h,F32)
    h=h.lstrip('#'); v=np.array([int(h[i:i+2],16) for i in (0,2,4)])/255.; return (v**2.2).astype(F32)
CREME=lin('#f3e6cc'); ROUGE=lin('#c8322a'); BLEU=lin('#2459a6'); MOUT=lin('#e0a01c'); VERT=lin('#23614a'); ROSE=lin('#e88d80'); NUIT=lin('#1c2c4c'); BOIS=lin('#dfae6b')

class Scene:
    def __init__(s,fond=('#e0a01c',),W=1080,H=1920,ss=2,zoom=1,cx=540,cy=960,rot=0,tilt=0,soleil=(-.62,-.60,.52),dof=0,focus=0):
        s.W,s.H,s.ss=W,H,ss; s.zoom,s.cx,s.cy,s.rot,s.tilt=zoom,cx,cy,rot,tilt; s.B=[];s.off=[0];s.mat=[];s.h=[];s.tx=[];s.fond=fond;s.L=np.array(soleil,F32);s.L/=np.linalg.norm(s.L);s.dof=dof;s.focus=focus;s.k=0;s.sur=[]
    def P(s,p,ui=False):
        """monde -> pixels du rendu ; renvoie xyz et l'échelle"""
        p=np.asarray(p,F32); k=s.ss*(1 if ui else s.zoom)
        if ui: return p*np.array([s.ss,s.ss,s.ss],F32),np.full(len(p),k,F32)
        q=p-np.array([s.cx,s.cy,0],F32); c,n=np.cos(s.rot),np.sin(s.rot); x,y,z=q[:,0]*c-q[:,1]*n,q[:,0]*n+q[:,1]*c,q[:,2]
        ps=np.ones(len(p),F32)
        if s.tilt: ct,st=np.cos(s.tilt),np.sin(s.tilt); y,z=y*ct-z*st,y*st+z*ct; f=2600/s.zoom; ps=f/(f-z); x,y=x*ps,y*ps
        return np.stack([x*k+s.W*s.ss/2,y*k+s.H*s.ss/2,z*k],1).astype(F32),(ps*k).astype(F32)
    def add(s,p,R,col,mat=0,fuzz=1.,seed=None,ui=False,S=None):
        p=np.asarray(p,F32)
        if len(p)<2: return
        n=len(p); R=np.broadcast_to(np.asarray(R,F32),(n,)); col=np.broadcast_to(lin(col),(n,3)); q,k=s.P(p,ui); Rm=max(float(R.max()),1e-3)
        if S is None: S=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))])/Rm
        S=np.asarray(S,F32); base=s.k*7919 if seed is None else seed; s.k+=1
        # hors champ : on ne garde que les morceaux visibles
        g=(R*k).max()*4+20; v=(q[:,0]>-g)&(q[:,0]<s.W*s.ss+g)&(q[:,1]>-g)&(q[:,1]<s.H*s.ss+g)
        if not v.all():
            if not v.any(): return
            v=v|np.roll(v,1)|np.roll(v,-1); d=np.flatnonzero(np.diff(np.concatenate([[0],v.astype(int),[0]])))
            for a_,b_ in zip(d[::2],d[1::2]):
                if b_-a_>1: s._add(q[a_:b_],k[a_:b_],R[a_:b_],col[a_:b_],S[a_:b_],mat,fuzz,base)
        else: s._add(q,k,R,col,S,mat,fuzz,base)
    def _add(s,q,k,R,col,S,mat,fuzz,base):
        n=len(q); s.B.append(np.concatenate([q,(R*k)[:,None],col,S[:,None]],1).astype(F32)); s.off.append(s.off[-1]+n); s.mat.append(mat)
        if mat==0 and fuzz>0:
            rk=float((R*k).mean()); den=3.4*fuzz*(1+min(2.2,rk/45)); j0=int(np.ceil(S[0]*den)); m=int(S[-1]*den)-j0; rg=np.random.default_rng(base+j0*0)
            if m<=0: return
            u=(j0+np.arange(m)+.5)/den; i=np.clip(np.searchsorted(S,u)-1,0,n-2); f=((u-S[i])/np.maximum(S[i+1]-S[i],1e-6))[:,None]
            a=q[i]*(1-f)+q[i+1]*f; d=q[i+1]-q[i]; ln=np.maximum(np.hypot(d[:,0],d[:,1]),1e-3); ex,ey=d[:,0]/ln,d[:,1]/ln; rr=(R*k)[i]; v=rg.uniform(-1,1,m); v=np.sign(v)*np.abs(v)**.5*.98
            h=np.empty((m,11),F32); h[:,0]=a[:,0]-ey*v*rr; h[:,1]=a[:,1]+ex*v*rr; h[:,2]=a[:,2]+rr*np.sqrt(np.maximum(0,1-v*v))
            al=rg.uniform(-1,1,m)*1.1; sg=np.where(rg.random(m)<.5,1,-1); dx=ex*sg*np.cos(al)-ey*np.sign(v)*np.abs(np.sin(al)); dy=ey*sg*np.cos(al)+ex*np.sign(v)*np.abs(np.sin(al))
            L=rr*rg.gamma(2.2,.42,m); h[:,3]=dx;h[:,4]=dy;h[:,5]=rg.normal(0,1.1,m)/np.maximum(L,1); h[:,6]=np.minimum(L,rr*(3.2 if rk<40 else 1.5)); h[:,7:10]=np.minimum(col[i]*1.12+.02,1); h[:,10]=rg.uniform(.22,.75,m); h[:,10]*=1+min(1.2,rk/60); s.h.append(h)
    def tex(s,img,c,w,rot=0,z=20,ui=False,ep=3,gloss=0,bomb=0,relief=None,ancre=(.5,.5)):
        """papier ou étiquette tissée : image RGBA float linéaire"""
        s.tx.append((img,c,w,rot,z,ui,ep,gloss,bomb,relief,ancre))
    def rendre(s,sortie=None):
        W,H,ss=s.W*s.ss,s.H*s.ss,s.ss; Z=np.full((H,W),-1e5 if s.tilt else 0,F32);N=np.zeros((H,W,2),F32);M=np.zeros((H,W),F32)
        n0,a0=fond(s.fond,W,H,ss*s.zoom**.5); N[:]=n0;A=a0.copy()
        if s.B:
            P=np.concatenate(s.B);off=np.array(s.off,np.int32);mat=np.array(s.mat,np.int32)
            C.raster(fp(P),ip(off),ip(mat),len(mat),W,H,fp(Z),fp(N),fp(A),fp(M))
        for img,c,w,rot,z,ui,ep,gloss,bomb,rel,anc in s.tx:
            q,k=s.P(np.array([[c[0],c[1],z]]),ui); k=k[0]; th=rot+(0 if ui else s.rot); h0,w0=img.shape[:2]; sc=w*k/w0; co,si=np.cos(th)*sc,np.sin(th)*sc
            Mx=np.array([[co,-si,q[0,0]-co*w0*anc[0]+si*h0*anc[1]],[si,co,q[0,1]-si*w0*anc[0]-co*h0*anc[1]]],F32)
            cs=(Mx@np.array([[0,w0,0,w0],[0,0,h0,h0],[1,1,1,1]])); x0,y0=np.maximum(np.floor(cs.min(1)).astype(int)-2,0); x1,y1=np.ceil(cs.max(1)).astype(int)+2; x1,y1=min(x1,W),min(y1,H)
            if x1<=x0 or y1<=y0: continue
            Mx[:,2]-=(x0,y0); g=cv2.warpAffine(img,Mx,(x1-x0,y1-y0),flags=cv2.INTER_AREA if sc<1 else cv2.INTER_CUBIC); al=g[...,3]; zz=q[0,2]+ep*k
            zp=np.full(al.shape,zz,F32); hx=hy=None
            if bomb:
                yy,xx=np.mgrid[y0:y1,x0:x1]; xx=((xx-q[0,0])*np.cos(th)+(yy-q[0,1])*np.sin(th))/(w*k); zp=zp+bomb*k*np.cos(xx*3.1)*1.0+bomb*k*.4*np.sin(xx*9+c[0]); 
            m=(al>.5)&(zp>Z[y0:y1,x0:x1]); Z[y0:y1,x0:x1][m]=zp[m]; A[y0:y1,x0:x1][m]=(g[...,:3]/np.maximum(al[...,None],1e-3))[m]; M[y0:y1,x0:x1][m]=gloss+1e-4
            nx=np.zeros(al.shape,F32);ny=np.zeros(al.shape,F32)
            if rel is not None: r=cv2.warpAffine(rel,Mx,(x1-x0,y1-y0),flags=cv2.INTER_AREA if sc<1 else cv2.INTER_LINEAR); zz2=r*k; 
            else: zz2=np.zeros(al.shape,F32)
            if bomb: zz2=zz2+zp
            zz2=(zz2+cv2.GaussianBlur(np.clip(al,0,1),(0,0),1.2)*k*1.2).astype(F32)
            nx=-cv2.Sobel(zz2,cv2.CV_32F,1,0,ksize=3)/8; ny=-cv2.Sobel(zz2,cv2.CV_32F,0,1,ksize=3)/8; inv=1/np.sqrt(nx*nx+ny*ny+1); N[y0:y1,x0:x1,0][m]=(nx*inv)[m]; N[y0:y1,x0:x1,1][m]=(ny*inv)[m]
        # occlusion ambiante : le creux est plus sombre que son voisinage
        zs=cv2.resize(Z,(W//4,H//4),interpolation=cv2.INTER_AREA); ao=np.ones((H,W),F32); pr=np.array([p[:,3].mean() for p in s.B[:400:8]]) if s.B else np.array([10.]); r=float(np.median(pr)) if len(pr) else 10.
        for m,k in ((1.1,.55),(3.2,.42),(9,.25)):
            sg=max(.6,r*m/4); b=cv2.resize(cv2.GaussianBlur(zs,(0,0),sg),(W,H),interpolation=cv2.INTER_LINEAR); ao*=1-k*np.clip((b-Z)/(r*(1.1+m*.45)),0,1)
        CC=np.empty((H,W,3),F32);F=np.empty((H,W),F32); sun=np.array([1.22,1.10,.92],F32);sky=np.array([.30,.335,.40],F32)
        C.shade(W,H,fp(Z),fp(N),fp(A),fp(M),fp(ao),fp(s.L),ctypes.c_float(150*s.zoom**.6*ss),ctypes.c_float(.16),fp(sun),fp(sky),fp(CC),fp(F))
        if s.h: h=np.concatenate(s.h).astype(F32); C.hairs(fp(h),len(h),W,H,fp(Z),fp(F),fp(CC),ctypes.c_float(1.0))
        im=cv2.resize(CC,(s.W,s.H),interpolation=cv2.INTER_AREA)
        if s.dof:
            z=cv2.resize(Z,(s.W,s.H),interpolation=cv2.INTER_AREA)/ss; co=np.clip(np.abs(z-s.focus)/s.dof,0,1); b1=cv2.GaussianBlur(im,(0,0),4);b2=cv2.GaussianBlur(im,(0,0),10); co=cv2.GaussianBlur(co,(0,0),5)[...,None]; im=np.where(co<.5,im+(b1-im)*co*2,b1+(b2-b1)*(co*2-1))
        for img,c,w,rot,rel in s.sur: # ruban du sous-titre : toujours devant, ombre courte
            sc=w/img.shape[1]; co_,si=np.cos(rot)*sc,np.sin(rot)*sc; Mx=np.array([[co_,-si,c[0]-co_*img.shape[1]/2+si*img.shape[0]/2],[si,co_,c[1]-si*img.shape[1]/2-co_*img.shape[0]/2]],F32)
            g=cv2.warpAffine(img,Mx,(s.W,s.H),flags=cv2.INTER_AREA); r=cv2.warpAffine(rel,Mx,(s.W,s.H),flags=cv2.INTER_AREA); xx=np.arange(s.W,dtype=F32)[None]; r=r*.9+3.5*np.sin((xx-c[0])*.011+c[0])+cv2.GaussianBlur(g[...,3],(0,0),1.3)*2.4
            nx=-cv2.Sobel(r.astype(F32),cv2.CV_32F,1,0,ksize=3)/8;ny=-cv2.Sobel(r.astype(F32),cv2.CV_32F,0,1,ksize=3)/8; li=np.clip((nx*s.L[0]+ny*s.L[1]+s.L[2])/np.sqrt(nx*nx+ny*ny+1),0,1.2)[...,None]*np.array([1.30,1.20,1.04],F32)+np.array([.40,.42,.46],F32)
            o=cv2.warpAffine(g[...,3],np.array([[1,0,11],[0,1,15]],F32),(s.W,s.H)); o=np.maximum(cv2.GaussianBlur(o,(0,0),11)*.55,cv2.GaussianBlur(np.roll(g[...,3],(5,4),(0,1)),(0,0),3)*.5)[...,None]; im=im*(1-o); im=im*(1-g[...,3:])+g[...,:3]*li
        yy,xx=np.mgrid[0:s.H,0:s.W].astype(F32); g=1.06-.20*(xx/s.W*.45+yy/s.H*.55)-.10*((xx/s.W-.5)**2+(yy/s.H-.5)**2)*2; im=im*g[...,None]
        im=np.clip(im,0,None); im=im*(1+im*.12)/(1+im*.45); im=np.clip(im*1.14,0,1)**(1/2.2)
        gr=np.random.default_rng(3).normal(0,.006,(s.H,s.W,1)).astype(F32); im=np.clip(im+gr,0,1); out=(im[...,::-1]*255+.5).astype(np.uint8)
        if sortie: cv2.imwrite(sortie,out)
        return out
_F={}
def fond(f,W,H,k):
    """toile de feutre teinte ; f=(couleur,) ou (haut,bas,y) pour deux aplats"""
    key=(f,W,H,round(k,1))
    if key in _F: return _F[key]
    rg=np.random.default_rng(5); h=np.zeros((H,W),F32)
    for sg,a in ((1.1,1.),(2.6,.8),(9,.9)):
        w=rg.normal(0,1,(H//2,W//2)).astype(F32); b=cv2.GaussianBlur(w,(0,0),sg*k*.32,sigmaY=sg*k*.32); h+=cv2.resize(b/b.std(),(W,H))*a*k*.125
    nx=-cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8;ny=-cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8; N=np.stack([nx,ny],-1); A=np.empty((H,W,3),F32); A[:]=lin(f[0])
    if len(f)==3: A[int(f[2]*H/1920):]=lin(f[1])
    A*=(1+.035*(h/h.std()))[...,None]; _F.clear(); _F[key]=(N,A); return N,A

# ---------------------------------------------------------------- tricot
PG=36 # points par maille
def maille(K=PG,h=.80):
    """une période : pied, jambe gauche, tête, jambe droite. Renvoie t,x,y,z et la finesse relative du brin"""
    H=.72*h+.10; D=.21
    q=np.array([[0,-H,-D,.62],[.20,-H*.97,-D*.8,.66],[.40,-.66*H,.05,.92],[.315,-.05*H,D,1.05],[.185,.55*H,.10,.98],[.25,.95*H,-D*.85,.68],[.5,1.10*H,-D*1.15,.62]])
    m=q[-2:0:-1].copy(); m[:,0]=1-m[:,0]; q=np.vstack([q,m]); n=len(q); ex=np.vstack([q[-2:]-[1,0,0,0],q,q[:3]+[1,0,0,0]]); o=[]
    for u in np.linspace(0,n,K,endpoint=False):
        i=int(u)+2; t=u-int(u); a_,b_,c_,d_=ex[i-1],ex[i],ex[i+1],ex[min(i+2,len(ex)-1)]; o.append(.5*(2*b_+(c_-a_)*t+(2*a_-5*b_+4*c_-d_)*t*t+(3*b_-a_-3*c_+d_)*t**3))
    o=np.array(o); return np.linspace(0,1,K,endpoint=False),o[:,0],-o[:,1],o[:,2],o[:,3]
def tricot(sc,cols,x0,y0,w,h=.80,r0=0,r1=None,fronts=None,R=None,defo=None,seed=0,bords=True,aig=None,fuzz=1.,relief=None,gonfle=None,jit=1.,mou=1.):
    """cols[rang][maille] -> couleur linéaire ; rang 0 en bas. (x0,y0) = coin bas gauche. fronts[r]=(sens,position) : maille où le rang s'arrête encore (déjà défait au-delà).
    defo(p, r, c) déforme les points. Renvoie {rang: point du bout défait}."""
    nr,nc=cols.shape[:2]; r1=nr if r1 is None else r1; R=.248*w if R is None else R; t,x,y,z,fin=maille(int(np.clip(w*sc.zoom*sc.ss*.55,30,150)),h=h); K=len(t); bouts={}
    for r in range(r0,r1):
        a,b=0.,float(nc)
        if fronts and r in fronts:
            d,f=fronts[r]
            if d>0: a=f
            else: b=f
            if b-a<.05: continue
        rg=np.random.default_rng(seed*1000+r); ji=rg.normal(0,1,(nc+2,3))*jit
        c=np.repeat(np.arange(nc),K); X=np.tile(x,nc)+c; Y=np.tile(y,nc); Zz=np.tile(z,nc); u=np.tile(t,nc)+c
        jx=np.interp(u,np.arange(nc+2)-.0,ji[:,0]);jy=np.interp(u,np.arange(nc+2),ji[:,1]); X=X+jx*.028;Y=Y*(1+jy*.05)+np.interp(u,np.arange(nc+2),ji[:,2])*.018
        if aig is not None and r==r1-1: # rang tenu par l'aiguille : la jambe avant enjambe le bois, l'autre passe derrière
            ra=aig['r']/w; zn=aig['z']/w-R*1.6/w; e=ra+.20; yb=.66*h; yn=-aig.get('haut',.30)
            q=np.array([[0,yb,-.24],[.16,yb*.9,-.10],[.27,yb*.35,zn+e*.55],[.36,yn+ra*.35,zn+e*1.0],[.47,yn-e*.72,zn+e*.72],[.60,yn-e*1.02,zn],[.70,yn-e*.5,zn-e*.8],[.74,yn+.2,zn-e],[.84,yb*.9,-.22],[1,yb,-.24]]); sp=lisse(q,400); tt=sp[:,0]
            u01=np.interp(np.linspace(0,1,K,endpoint=False),np.linspace(0,1,400),np.arange(400)); f_=lambda k:np.interp(u01,np.arange(400),sp[:,k]); X=np.tile(f_(0),nc)+c+jx*.03; Y=np.tile(f_(1),nc); Zz=np.tile(f_(2),nc)
        p=np.stack([x0+X*w,y0-(r+.5)*h*w+Y*w,Zz*w+R*1.6],1)
        cl=cols[r][c].astype(F32); m=(u>=a)&(u<=b)
        if fronts and r in fronts: # la maille qui lâche s'allonge vers le fil
            e=np.where(d>0,u-a,b-u); k=mou*np.exp(-np.maximum(e,0)/1.3); p[:,1]+=k*.34*w; p[:,0]-=d*k*.25*w; p[:,2]+=k*.12*w
        if relief is not None: p[:,2]+=relief(r,u)*w
        Rr=(R*(np.tile(fin,nc) if not(aig is not None and r==r1-1) else np.full(len(p),.86))).astype(F32)
        if gonfle is not None: g=gonfle(r,u); p[:,2]+=g*w*.5; Rr=Rr*(1+g*.12)
        p,cl,Rr=p[m],cl[m],Rr[m]
        if len(p)<2: continue
        if defo is not None: p=defo(p,r,u[m])
        if bords and (a==0 or b==nc): # lisière : le fil tourne vers le rang voisin
            for bord,i,s_ in (('g',0,-1),('d',-1,1)):
                if (bord=='g' and a>0) or (bord=='d' and b<nc): continue
                q=p[i]; e=np.array([[q[0]+s_*w*.20,q[1]-(.18*w if (r%2==0)==(s_>0) else -.18*w),q[2]-.1*w],[q[0]+s_*w*.10,q[1]-(.55*w if (r%2==0)==(s_>0) else -.4*w),q[2]-.35*w]])
                if s_>0: p=np.vstack([p,e]);cl=np.vstack([cl,cl[-1:],cl[-1:]]);Rr=np.append(Rr,[R,R])
                else: p=np.vstack([e[::-1],p]);cl=np.vstack([cl[:1],cl[:1],cl]);Rr=np.append([R,R],Rr)
        sc.add(p,Rr,cl,fuzz=fuzz,seed=seed*1000+r+17)
        if fronts and r in fronts: bouts[r]=(p[0] if fronts[r][0]>0 else p[-1])
    return bouts

def lisse(pts,n=200):
    """courbe de Catmull-Rom échantillonnée à pas constant"""
    P=np.asarray(pts,float); P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); o=[]
    for i in range(1,len(P)-2):
        t=np.linspace(0,1,40,endpoint=False)[:,None]; a,b,c,d=P[i-1:i+3]; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    q=np.vstack(o+[P[-2][None]]); S=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]); u=np.linspace(0,S[-1],n); return np.stack([np.interp(u,S,q[:,k]) for k in range(q.shape[1])],1)
def frise(p,amp,lon,ph=0):
    """mémoire de la maille : un fil détricoté reste ondulé"""
    p=np.asarray(p,float).copy(); d=np.gradient(p,axis=0); l=np.hypot(d[:,0],d[:,1])+1e-6; S=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]); a=amp(S/S[-1]) if callable(amp) else amp
    TB=np.random.default_rng(7).normal(0,.7,400); k=(S/lon+ph/6.2832)/2.3; wob=np.interp(k%399,np.arange(400),TB); am=1+.45*np.interp((k*1.3+50)%399,np.arange(400),TB); a=a*np.clip(am,.35,1.7); f=S/lon*6.2832+ph+wob; o=np.sin(f)+.25*np.sin(2*f+1); p[:,0]+=-d[:,1]/l*o*a; p[:,1]+=d[:,0]/l*o*a
    if p.shape[1]>2: p[:,2]+=(1+np.cos(f*1.0))*np.asarray(a)*.45
    return p
def pose(p,R,z0=None,tour=1.75):
    """pose le fil à plat : aux croisements, le brin le plus récent passe dessus"""
    p=np.asarray(p,float); n=len(p); z=np.full(n,R) if z0 is None else np.broadcast_to(z0,(n,)).astype(float).copy(); st=max(np.linalg.norm(np.diff(p[:,:2],axis=0),axis=1).mean(),1e-3); g=int(4*R/st)+2
    for i in range(g,n):
        d=np.hypot(p[:i-g,0]-p[i,0],p[:i-g,1]-p[i,1]); k=d<2.1*R
        if k.any(): z[i]=max(z[i],(z[:i-g][k]+tour*R*np.sqrt(np.maximum(0,1-(d[k]/(2.2*R))**2))).max())
    ker=np.hanning(int(5*R/st)*2+3); ker/=ker.sum(); zz=np.convolve(np.pad(z,len(ker)//2,'edge'),ker,'valid')[:n]; return np.column_stack([p[:,:2],np.maximum(zz,z*.9)])
def pelote(sc,c,Rb,R,col,seed=1,tours=150,tourne=0.,fuzz=1.,couche=11):
    """pelote : grands cercles par paquets, l'axe change à chaque paquet"""
    rg=np.random.default_rng(seed); o=[]; ax=np.array([.2,.9,.35]); nb=tours//couche; K=84
    for b in range(nb):
        ax=rg.normal(0,1,3); ax/=np.linalg.norm(ax); e1=np.cross(ax,[.31,.2,.93]); e1/=np.linalg.norm(e1); e2=np.cross(ax,e1); th=np.linspace(0,2*np.pi*couche,K*couche); of=np.linspace(-1,1,len(th))*couche*R*.98
        rb=Rb*(.80+.20*(b+1)/nb); of=np.clip(of,-rb*.9,rb*.9); rr=np.sqrt(np.maximum(rb**2-of**2,1)); rr=rr+R*.25*np.sin(th*.37+b)
        o.append(rr[:,None]*(np.cos(th)[:,None]*e1+np.sin(th)[:,None]*e2)+of[:,None]*ax)
    for b,p in enumerate(o):
        if tourne: ct,st=np.cos(tourne),np.sin(tourne); p=np.stack([p[:,0]*ct-p[:,1]*st,p[:,0]*st+p[:,1]*ct,p[:,2]],1)
        q=p+np.array([c[0],c[1],Rb*.95]); 
        # ne garder que la moitié visible, en morceaux
        v=p[:,2]>-Rb*.25; idx=np.flatnonzero(np.diff(np.concatenate([[0],v.astype(int),[0]])))
        for i,j in zip(idx[::2],idx[1::2]):
            if j-i>3: sc.add(q[i:j],R,col,fuzz=fuzz*(.25+.75*b/nb),seed=seed*97+b*31+i,S=np.arange(i,j)*(6.2832*Rb/K)/R)
def aiguille(sc,a,b,r,col=BOIS,pointe=90,bout=True,capuchon=None):
    """aiguille en bois de a (talon) à b (pointe)"""
    a,b=np.array(a,float),np.array(b,float); L=np.linalg.norm(b-a); t=np.unique(np.concatenate([np.linspace(0,1-pointe/L,24),1-pointe/L*np.linspace(1,0,26)])); p=a+(b-a)*t[:,None]; d=(1-t)*L; R=r*np.where(d<pointe,np.sqrt(np.clip(d/pointe,0,1))*.35+np.clip(d/pointe,0,1)*.65,1); R=np.maximum(R,r*.10)
    sc.add(p,R,col,mat=1,S=t*L/r)
    if capuchon is not None: u=(b-a)/L; th=np.linspace(-1,1,16); q=a+u*(th[:,None]*r*2.1); sc.add(q,r*2.1*np.sqrt(np.maximum(1-th**2,.02)),capuchon,mat=2)
