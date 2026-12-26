"""Rubans tissés (sous-titres) et étiquettes en carton, peints avec PIL puis éclairés par le moteur."""
from laine import *
from PIL import Image, ImageDraw, ImageFont
POL={'inter':'/usr/share/fonts','sh':D+'/fonts/Shantell700.ttf'}
_c={}
def police(n,t):
    if (n,t) not in _c:
        if n=='tis':
            f=subprocess.check_output(['fc-match','-f','%{file}|%{index}','Inter Display:style=ExtraBold']).decode().split('|'); _c[(n,t)]=ImageFont.truetype(f[0],t,index=int(f[1])&0xffff)
            try: _c[(n,t)].set_variation_by_name('ExtraBold')
            except Exception: pass
        else: _c[(n,t)]=ImageFont.truetype(POL['sh'],t)
    return _c[(n,t)]
def _lin(im): a=np.asarray(im,F32)/255.; a[...,:3]=a[...,:3]**2.2; a[...,:3]*=a[...,3:]; return a
_r={}
def ruban(texte,fort=None,taille=58,fondc='#f6ecd6',encre='#1c2c4c',accent='#c8322a'):
    """ruban de coton tissé ; `fort` = mot tissé en couleur. Renvoie (rgba, relief, largeur)"""
    k=(texte,fort,taille,fondc,encre,accent)
    if k in _r: return _r[k]
    q=2; f=police('tis',taille*q); lg=sum(0 for _ in ()); d=ImageDraw.Draw(Image.new('L',(8,8))); esp=d.textlength(' ',font=f); mots=texte.split(' ')
    W=int(sum(d.textlength(m,font=f) for m in mots)+esp*(len(mots)-1)+taille*q*1.25); H=int(taille*q*1.62)
    im=Image.new('RGBA',(W,H),fondc); d=ImageDraw.Draw(im); x=taille*q*.62
    for m in mots: d.text((x,H*.5),m,font=f,fill=accent if fort and m.strip('.,:?!«»')==fort.strip('.,:?!«»') else encre,anchor='lm'); x+=d.textlength(m,font=f)+esp
    a=np.asarray(im,F32)/255.; yy,xx=np.mgrid[0:H,0:W]
    # chaque duite (3 px) se décale un peu : bord de lettre « tissé »
    dec=np.random.default_rng(4).integers(-1,2,H//3+1); 
    for j in range(H//3+1): a[j*3:j*3+3]=np.roll(a[j*3:j*3+3],dec[j],1)
    lum=a[...,:3].mean(-1); enc=(lum<.75).astype(F32); rel=(np.abs((yy%6)-3)/3*.5+np.abs(((xx+yy*2)%8)-4)/4*.5)*.9+cv2.GaussianBlur(enc,(0,0),2)*1.6
    b=4*q; li=((yy>b)&(yy<b+2*q))|((yy<H-b)&(yy>H-b-2*q)); a[li&(yy>=0),:3]=a[li&(yy>=0),:3]*.55+np.array([int(accent[i:i+2],16)/255 for i in (1,3,5)])*.45
    a[...,:3]=(a[...,:3]*(.93+.07*(np.abs((yy%6)-3)/3))[...,None])**2.2
    # bouts coupés en dents
    dent=(np.abs((yy/(H/7))%1-.5)*2*taille*q*.16).astype(int); a[...,3]=((xx>dent)&(xx<W-1-dent)).astype(F32); a=np.pad(a,((4,4),(4,4),(0,0))); a[...,:3]*=a[...,3:]
    _r[k]=(a.astype(F32),np.pad(rel,4).astype(F32),W/q); return _r[k]
def soustitre(sc,texte,fort=None,y=1500,taille=58,rot=-.012,x=510,**k):
    a,r,w=ruban(texte,fort,taille,**k); w0=w
    if w>880: w=880
    sc.sur.append((a,(x,y),w,rot,r))
def carton(texte,W,H,taille,fondc='#d9b27c',encre='#2a1c14',trou='g',al='g',accents={},inter=1.18,accent='#b3261e'):
    """étiquette en carton, coins coupés et œillet ; texte = lignes. accents : {mot: couleur}"""
    k=(texte,W,H,taille,fondc,trou,al,inter)
    if k in _r: return _r[k]
    q=2; f=police('sh',taille*q); mx=max(f.getlength(l.replace('*','')) for l in texte.split('\n'))/q; W=int(mx+(taille*.9+min(H,W or H)*.16+34 if trou=='g' else taille*1.3)); im=Image.new('RGBA',(W*q,H*q),(0,0,0,0)); d=ImageDraw.Draw(im); c=min(W,H)*.16*q; w,h=W*q-1,H*q-1
    if trou=='g': pol=[(c,0),(w,0),(w,h),(c,h),(0,h-c),(0,c)]; t=(c*.95,h/2)
    elif trou=='h': pol=[(c,0),(w-c,0),(w,c),(w,h),(0,h),(0,c)]; t=(w/2,c*.8)
    else: pol=[(0,0),(w,0),(w,h),(0,h)]; t=None
    d.polygon(pol,fill=fondc)
    lig=texte.split('\n'); f=police('sh',taille*q); lh=taille*q*inter; x0=(c*.95+34*q if trou=='g' else w/2 if al=='c' else taille*q*.8); y=h/2-lh*(len(lig)-1)/2+(c*.45 if trou=='h' else 0)
    for l in lig:
        x=x0-(d.textlength(l.replace('*',''),font=f)/2 if al=='c' else 0)
        for i,b in enumerate(l.split('*')): d.text((x,y),b,font=f,fill=accent if i%2 else encre,anchor='lm'); x+=d.textlength(b,font=f)
        y+=lh
    if t: r=11*q; d.ellipse([t[0]-r*1.9,t[1]-r*1.9,t[0]+r*1.9,t[1]+r*1.9],fill='#8f5a2c'); d.ellipse([t[0]-r,t[1]-r,t[0]+r,t[1]+r],fill=(0,0,0,0))
    a=_lin(im); rg=np.random.default_rng(8); n=cv2.GaussianBlur(rg.normal(0,1,a.shape[:2]).astype(F32),(0,0),1.6); n/=n.std(); f2=cv2.GaussianBlur(rg.normal(0,1,a.shape[:2]).astype(F32),(0,0),sigmaX=9,sigmaY=1); f2/=f2.std(); a[...,:3]*=(1+.05*n+.05*f2)[...,None]
    a=np.pad(a,((6,6),(6,6),(0,0))); _r[k]=(a.astype(F32),np.pad(n*.35,6).astype(F32),W); return _r[k]
