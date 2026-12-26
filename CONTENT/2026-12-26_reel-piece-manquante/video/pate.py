"""Pâte à modeler procédurale : lettres en pâte (relief éclairé, empreintes), détourage du magenta, puzzle découpé, variantes image par image."""
import numpy as np, json, os
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__)); IMG=os.path.join(H,'../work/img'); OUT=os.path.join(H,'assets'); os.makedirs(OUT,exist_ok=True)
L=np.array([-.50,-.62,.60]); L/=np.linalg.norm(L)
def hexa(c): return np.array([int(c[i:i+2],16) for i in (1,3,5)],float)/255
def bruit(rng,shape,sig):
    n=nd.gaussian_filter(rng.standard_normal(shape),sig,mode='wrap'); return n/(n.std()+1e-9)
def relief(h):
    gy,gx=np.gradient(h); n=np.stack([-gx,-gy,np.ones_like(h)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
    d=np.clip(n@L,0,1); hv=L+np.array([0,0,1]); hv/=np.linalg.norm(hv); s=np.clip(n@hv,0,1); return d,s
def empreintes(rng,shape,size,n,amp):
    H_,W=shape; yy,xx=np.mgrid[:H_,:W]; f=np.zeros(shape)
    for _ in range(n):
        cx,cy=rng.uniform(.1,.9)*W,rng.uniform(.1,.9)*H_; r=size*rng.uniform(.16,.26); a=rng.uniform(0,3.14)
        u=(xx-cx)*np.cos(a)+(yy-cy)*np.sin(a); v=-(xx-cx)*np.sin(a)+(yy-cy)*np.cos(a)
        w=np.exp(-((u/r)**2+(v/(r*1.35))**2)*1.6); rad=np.hypot(u,(v+r*.8)*.8)
        f+=amp*np.sin(2*np.pi*rad/(size*.030))*w - amp*2.2*w
    return f
def lettre(mask,size,col,seed,fp=2):
    rng=np.random.default_rng(seed); m=mask.astype(float)/255
    yy,xx=np.mgrid[:m.shape[0],:m.shape[1]].astype(float); a=size*.011
    m=nd.map_coordinates(m,[yy+a*bruit(rng,m.shape,size*.10),xx+a*bruit(rng,m.shape,size*.10)],order=1)
    m=nd.gaussian_filter(m,size*.020); b=m>.47; d=nd.distance_transform_edt(b); R=size*.085
    x=np.clip(d/R,0,1); h=R*.80*np.sqrt(1-(1-x)**2)                       # bord roulé, dessus plat : une galette de pâte
    h=nd.gaussian_filter(h,size*.017)
    h+=size*.0052*bruit(rng,m.shape,size*.075)+size*.0007*bruit(rng,m.shape,size*.014)+nd.gaussian_filter(empreintes(rng,m.shape,size,fp,size*.0011),size*.004)
    df,sp=relief(h); plat=L[2]
    c=hexa(col); sh=1+.62*(df-plat); sh=np.where(sh>1,1+(sh-1)*.55,sh)*(.86+.14*x)
    base=c[None,None]*sh[...,None]; omb=(1-sh).clip(0,1)[...,None]
    base=base+omb*(c**1.5)*.35
    base+=(np.clip(sp,0,1)**14*.10)[...,None]*np.array([1,.97,.92])
    al=np.clip((nd.gaussian_filter(b.astype(float),1.1)-.25)/.5,0,1)
    return np.clip(base,0,1),al
def avec_ombre(rgb,al,off,flou,force=.42,contact=True):
    s=nd.shift(al,(off,off*.8),order=1); s=nd.gaussian_filter(s,flou)*force
    if contact: s=np.maximum(s,nd.gaussian_filter(nd.shift(al,(off*.25,off*.2),order=1),max(1,flou*.3))*force*.9)
    A=al+s*(1-al); col=np.array([.30,.16,.14]); C=(rgb*al[...,None]+col*(s*(1-al))[...,None])/np.maximum(A,1e-6)[...,None]
    return Image.fromarray((np.dstack([C,A]).clip(0,1)*255).astype('uint8'),'RGBA')
def mot(nom,texte,size,col,police='TitanOne',inter=-.01,seed=0,var=3):
    """une ligne -> un PNG par lettre et par variante ; renvoie la mise en page"""
    S=2; f=ImageFont.truetype(f'{H}/fonts/{police}.ttf',size*S); pad=int(size*.30)*S; x=0; res=[]
    asc,desc=f.getmetrics(); hh=asc+desc+2*pad
    cols=col if isinstance(col,list) else [col]
    for i,ch in enumerate(texte):
        w=f.getlength(ch)
        if ch!=' ':
            im=Image.new('L',(int(w)+2*pad,hh),0); ImageDraw.Draw(im).text((pad,pad),ch,font=f,fill=255)
            for v in range(var):
                r=np.random.default_rng(seed*991+i*37+v)
                rgb,al=lettre(np.asarray(im),size*S,cols[i%len(cols)],seed*1000+i*10+v)
                p=avec_ombre(rgb,al,size*S*.050,size*S*.030).resize((im.width//S,hh//S),Image.LANCZOS)
                p.save(f'{OUT}/t_{nom}_{i}_{v}.png')
            res.append({'i':i,'x':round((x-pad)/S,1),'w':im.width//S,'h':hh//S})
        x+=w+inter*size*S
    return {'l':round(x/S,1),'top':pad//S,'asc':asc//S,'let':res,'var':var}
def cle(nom):
    a=np.asarray(Image.open(f'{IMG}/{nom}.jpg').convert('RGB')).astype(float)/255
    bg=np.median(a[:20].reshape(-1,3),0); m=np.minimum(a[...,0],a[...,2])-a[...,1]
    al=1-np.clip((m-.14)/(.52-.14),0,1); al=nd.gaussian_filter(al,.6); al=np.clip((al-.30)/.66,0,1)
    k=np.maximum(al,.05)[...,None]; c=np.clip((a-(1-al[...,None])*bg)/k,0,1)
    ex=np.clip(np.minimum(c[...,0],c[...,2])-c[...,1]-.02,0,1); bord=nd.binary_dilation(al<.98,iterations=3)
    c[...,0]-=ex*bord; c[...,2]-=ex*bord
    return c,al
def sprites(nom,noms,marge=24,larg=2,ombre=14):
    c,al=cle(nom); lab,n=nd.label(al>.4); tail=nd.sum(al>.4,lab,range(1,n+1)); gros=[i+1 for i in range(n) if tail[i]>6000]
    ob=nd.find_objects(lab); gros.sort(key=lambda g:(ob[g-1][1].start+ob[g-1][1].stop)/2 if nom!='accessoires' else ((ob[g-1][0].start>al.shape[0]*.5)*10000+ob[g-1][1].start))
    print(nom,len(gros),[tuple((s.start,s.stop) for s in ob[g-1]) for g in gros]); info={}
    for g,nm in zip(gros,noms):
        if not nm: continue
        s=ob[g-1]; y0,y1=max(0,s[0].start-marge),s[0].stop+marge; x0,x1=max(0,s[1].start-marge),s[1].stop+marge
        k=nd.binary_dilation(lab==g,iterations=3)[y0:y1,x0:x1]; A=al[y0:y1,x0:x1]*k; C=c[y0:y1,x0:x1]
        im=Image.fromarray((np.dstack([C,A])*255).astype('uint8'),'RGBA'); im=im.resize((im.width*larg,im.height*larg),Image.LANCZOS)
        im.save(f'{OUT}/s_{nm}.png'); info[nm]=im.size
    return info
