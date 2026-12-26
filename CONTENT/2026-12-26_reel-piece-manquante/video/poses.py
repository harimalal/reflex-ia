"""Étape 2 : poses 2 et 3 recalées sur la pose 1 (même cadre, mêmes couleurs), clients du nuage découpés un à un, bonbon, ondes du micro, saut final."""
from pate import *
import re,sys
src=open(H+'/assets.py').read(); a=src.index('def signature'); b=src.index("if veut('fonds')"); exec(src[a:b])
only=sys.argv[1:]; veut=lambda k:not only or k in only
lit=lambda n:np.asarray(Image.open(f'{IMG}/{n}.jpg').convert('RGB')).astype(float)
def recale(ref,im):
    """translation entière au quart de pixel + gain couleur, mesurés sur ce qui n'a pas bougé"""
    g=lambda x:nd.gaussian_filter(x.mean(-1),1.2); A,B=g(ref),g(im); ga=nd.gaussian_gradient_magnitude(A,1); best=(1e9,0,0)
    w=(ga>np.percentile(ga,70)); 
    for st,rg in ((2,8),(1,2),(.25,.75)):
        _,cy,cx=best
        for dy in np.arange(cy-rg,cy+rg+.01,st):
            for dx in np.arange(cx-rg,cx+rg+.01,st):
                d=np.abs(nd.shift(B,(dy,dx),order=1,mode='nearest')[::2,::2]-A[::2,::2]); e=np.minimum(d,14)[w[::2,::2]].mean()
                if e<best[0]: best=(e,dy,dx)
    o=np.dstack([nd.shift(im[...,k],best[1:],order=1,mode='nearest') for k in range(3)])
    same=nd.gaussian_filter(np.abs(o-ref).max(-1),3)<16
    lo=[nd.gaussian_filter(np.where(same,x,0),40)/(nd.gaussian_filter(same.astype(float),40)+1e-3) for x in (ref/ (o+1)).transpose(2,0,1)]
    k=np.clip(np.dstack(lo),.9,1.1); return np.clip(o*k,0,255),best
def sig(y0,y1):
    global signature_y; return y0,y1
def signe(a,y0f,y1f):
    s=src[src.index('def signature'):src.index('def fond(')].replace('y0/hh>.575 and y1/hh<.64',f'y0/hh>{y0f} and y1/hh<{y1f}'); d={**globals()}; exec(s,d); return d['signature'](a)
def ecrit(a,nom): Image.fromarray(a.clip(0,255).astype('uint8')).save('/tmp/n38_%s.png'%nom); return '/tmp/n38_%s.png'%nom
if veut('poses'):
    for base,l,larg in (('bureau_a','bc',1300),('boite','bc',1300),('trois','bc',1500),('gros','bc',1300),('oeil','bc',1300),('nuage','b',1300),('carte','b',1300)):
        r=lit(base)
        for s in l:
            n=(base[:-2] if base.endswith('_a') else base)+'_'+s; o,b=recale(r,lit(n)); print(n,'décalage',b,flush=True)
            if base=='trois': o=signe(o,.335 if s=='b' else .575,.42 if s=='b' else .64)
            p=ecrit(o,n); fond(n,p,larg); os.remove(p)
if veut('nuage'):
    plein=lit('nuage'); vide,b=recale(plein,lit('nuage_vide')); print('vide',b); p=ecrit(vide,'v'); fond('nuage_vide',p,1300); os.remove(p)
    d=nd.gaussian_filter(np.abs(plein-vide).max(-1),1.0); hh,ww=d.shape; m=np.zeros_like(d); y0,y1=int(.40*hh),int(.60*hh); m[y0:y1]=d[y0:y1]>17
    m=nd.binary_fill_holes(nd.binary_closing(m,iterations=3)); lab,n=nd.label(nd.binary_opening(m,iterations=3)); t=nd.sum(m,lab,range(1,n+1)); print('clients',[int(x) for x in t if x>1500])
    X=[round(x*ww/613) for x in (30,152,258,372,480,574)]   # bornes entre les cinq
    X=[round(v) for v in (0.070*ww,.250*ww,.425*ww,.598*ww,.780*ww,.915*ww)]; info=[]
    for i in range(5):
        mi=np.zeros_like(d); mi[:,X[i]:X[i+1]]=m[:,X[i]:X[i+1]]; l,n=nd.label(mi); k=np.argmax(nd.sum(mi,l,range(1,n+1)))+1; mi=nd.binary_dilation(l==k,iterations=1)
        ys,xs=np.where(mi); Y0,Y1,A0,A1=ys.min()-8,ys.max()+8,xs.min()-8,xs.max()+8; al=nd.gaussian_filter(mi.astype(float),1.1)[Y0:Y1,A0:A1]
        im=Image.fromarray(np.dstack([plein[Y0:Y1,A0:A1],al*255]).clip(0,255).astype('uint8'),'RGBA'); im=im.resize((im.width*2,im.height*2),Image.LANCZOS); im.save(f'{OUT}/s_cli{i}.png')
        cc=plein[Y0:Y1,A0:A1]; r_,g_,b_=cc[...,0],cc[...,1],cc[...,2]; hY,hX=cc.shape[:2]; yy,xx=np.mgrid[:hY,:hX]
        k2=[b_>r_+22,(r_>b_+92),((b_>g_+20)|((b_>g_+7)&(yy<hY*.26))),(g_>r_+14),(r_>g_+58)][i]&(d[Y0:Y1,A0:A1]>12)
        dark=(cc.max(-1)<95); k2|=dark&nd.binary_dilation(k2,iterations=5)
        if i==0: k2|=(d[Y0:Y1,A0:A1]>14)&(yy<hY*.40)&(r_>b_+18)&(r_>205)
        if i==1: k2|=(yy<hY*.09)&(cc.max(-1)<170)&(np.abs(xx-hX/2)<hX*.12)
        if i==2: k2|=(cc.min(-1)>188)&(yy>hY*.20)&(yy<hY*.50)&(np.abs(xx-hX*.52)<hX*.40)
        if i==1: k2&=~((yy<hY*.40)&((xx<hX*.27)|(xx>hX*.80)))
        if i==0: k2&=~((yy>hY*.45)&(xx>hX*.885))
        k2=nd.binary_opening(k2,iterations=1); k2=nd.binary_fill_holes(nd.binary_closing(np.pad(k2,20),iterations=9))[20:-20,20:-20]; k2=nd.binary_opening(k2,iterations=2); l2,n2=nd.label(k2); k2=l2==np.argmax(nd.sum(k2,l2,range(1,n2+1)))+1
        al2=nd.gaussian_filter(nd.binary_erosion(k2).astype(float),.9); im=Image.fromarray(np.dstack([cc,al2*255]).clip(0,255).astype('uint8'),'RGBA'); im.resize((im.width*2,im.height*2),Image.LANCZOS).save(f'{OUT}/s_vol{i}.png')
        info.append([A0*1080/ww,Y0*1080/ww,(A1-A0)*1080/ww,(Y1-Y0)*1080/ww])
    json.dump(info,open(f'{OUT}/clients.json','w')); print(info)
if veut('coffret'):
    r=lit('coffret'); o,b=recale(r,lit('coffret_plein')); print('coffret',b); p=ecrit(o,'c'); fond('coffret_plein',p,1300); os.remove(p)
    hh,ww=r.shape[:2]; cy,cx=int(.5*hh),int(.503*ww); R=int(.115*ww); c=o[cy-R:cy+R,cx-R:cx+R]; red=(c[...,0]>c[...,1]*1.75)&(c[...,0]>150)&(c[...,2]<c[...,1]*1.02+12); red&=(np.arange(2*R)<R*1.66)[None]; red=nd.binary_opening(red,iterations=4); l,n=nd.label(red); red=l==np.argmax(nd.sum(red,l,range(1,n+1)))+1; red=nd.binary_fill_holes(nd.binary_closing(np.pad(red,20),iterations=14))[20:-20,20:-20]; ys,xs=np.where(red); mx,my=xs.mean(),ys.mean(); sx,sy=2*xs.std(),2*ys.std(); yy,xx=np.mgrid[:2*R,:2*R]; print('ellipse',mx,my,sx,sy); red=((xx-mx)/sx)**2+((yy-my)/sy)**2<1.0
    al=nd.gaussian_filter(red.astype(float),1.0); ys,xs=np.where(red); print('bonbon',xs.min(),xs.max(),ys.min(),ys.max(),R)
    im=Image.fromarray(np.dstack([c,al*255]).clip(0,255).astype('uint8'),'RGBA').resize((R*6,R*6),Image.LANCZOS); im.save(f'{OUT}/s_bonbon.png'); json.dump([cx*1080/ww,cy*1080/ww,2*R*1080/ww],open(f'{OUT}/bonbon.json','w'))
if veut('micro'):
    a_=lit('micro'); hh,ww=a_.shape[:2]; m=np.zeros((hh,ww),bool); s=ww/613
    for x0,x1 in ((66,222),(402,566)): m[int(285*s):int(535*s),int(x0*s):int(x1*s)]=1
    # mur derrière les ondes : interpolation verticale du mur, avec son grain
    y0,y1=int(285*s),int(535*s); t=np.linspace(0,1,y1-y0)[:,None,None]; lis=nd.gaussian_filter(a_,(6,4,0)); q1,q2,md=int(188*s),int(430*s),int(310*s); lis[y1+8,q1:md]=lis[y1+8,q1]; lis[y1+8,md:q2]=lis[y1+8,q2]; lis=nd.gaussian_filter(lis,(0,8,0)); g=lis[y0-8][None]*(1-t)+lis[y1+8][None]*t; gr=a_[y0-(y1-y0):y0]-nd.gaussian_filter(a_[y0-(y1-y0):y0],(12,12,0)); r=g+gr
    w=nd.gaussian_filter(m.astype(float),4)[y0:y1][...,None]; o=a_.copy(); mm=m[y0:y1][...,None]; o[y0:y1]=np.where(mm,a_[y0:y1]*(1-np.minimum(1,w*1.6))+r*np.minimum(1,w*1.6),a_[y0:y1]); p=ecrit(o,'m'); fond('micro_nu',p,1300); os.remove(p)
def orange(names):
    s=src[src.index("    # le petit garde"):src.index("    im=Image.open(f'{OUT}/s_tel.png')")]; s=re.sub(r"for n in \('pas1'.*?\):",f'for n in {names!r}:',s); exec('if 1:\n'+s,globals())
if veut('tour2'):
    print(sprites('tour2',['tourD','tourE',None,None]))
    c,al=cle('tour2'); 
    # le petit qui saute, seul ; le grand qui applaudit, avec le crâne de la pose du milieu (il était coupé)
    def coupe(x0,x1,y0,y1): return c[y0:y1,x0:x1].copy(),al[y0:y1,x0:x1].copy()
    p,q=coupe(975,1235,62,344); q*=nd.binary_dilation(nd.label(q>.4)[0]==np.argmax(np.bincount(nd.label(q>.4)[0].ravel())[1:])+1,iterations=3)
    im=Image.fromarray((np.dstack([p,q])*255).astype('uint8'),'RGBA'); im.resize((im.width*2,im.height*2),Image.LANCZOS).save(f'{OUT}/s_saut.png')
    y0,y1=300,712; p,q=coupe(1015,1205,y0,y1); P,Q=coupe(1015-421,1205-421,y0,y1)   # corps du milieu, même taille
    yy=np.arange(y0,y1)[:,None]; k=np.clip((yy-372)/8,0,1)*np.ones(q.shape)      # au-dessus de y=372 : le crâne du milieu
    org=(P[...,0]>P[...,1]-.02)|(Q<.8); idx=nd.distance_transform_edt(org,return_distances=False,return_indices=True); P=np.where(org[...,None],P[tuple(idx)],P)
    xx=np.arange(q.shape[1])[None,:]; lig=np.where(Q[92]>.5)[0]; cx,rx=(lig.min()+lig.max())/2,(lig.max()-lig.min())/2+.5; dome=(((xx-cx)/rx)**2+((yy-(y0+92))/68)**2)<1; Q=np.where(yy<y0+92,nd.gaussian_filter(dome.astype(float),1),Q); P[:40]*=np.linspace(1.07,1,40)[:,None,None]
    C=P*(1-k[...,None])+p*k[...,None]; A_=Q*(1-k)+q*k; im=Image.fromarray((np.dstack([C,A_])*255).clip(0,255).astype('uint8'),'RGBA'); im.resize((im.width*2,im.height*2),Image.LANCZOS).save(f'{OUT}/s_applaud.png')
    orange(('tourD','tourE','saut'))
    # clignement : les yeux fermés de tourE posés sur tourB (mêmes corps, bras gardés)
    B=np.asarray(Image.open(f'{OUT}/s_tourB.png')).astype(float); E=np.asarray(Image.open(f'{OUT}/s_tourE.png')).astype(float); f=lambda q:(lambda ys,xs:((xs[ys>ys.max()-60].min()+xs[ys>ys.max()-60].max())/2,ys.max()))(*np.where(q[...,3]>128)); (bx,by),(ex,ey)=f(B),f(E); dx,dy=round(bx-ex),round(by-ey)
    E2=np.zeros_like(B); hh,ww=B.shape[:2]; ys,xs=np.mgrid[:hh,:ww]; Y,X=np.clip(ys-dy,0,E.shape[0]-1),xs-dx; ok=(X>=0)&(X<E.shape[1]); E2=E[Y,np.clip(X,0,E.shape[1]-1)]*ok[...,None]
    w=np.zeros((hh,ww))
    for cy,rx,ry in ((.826,.088,.036),(.472,.082,.060)): w=np.maximum(w,np.clip((1-np.hypot((xs-bx)/(rx*1220),(ys-(by-cy*1220))/(ry*1220)))/.22,0,1))
    w=w[...,None]*(E2[...,3:]>250)*(B[...,3:]>250); B[...,:3]=B[...,:3]*(1-w)+E2[...,:3]*w; Image.fromarray(B.astype('uint8'),'RGBA').save(f'{OUT}/s_tourF.png')
if veut('tour2') or veut('env'):
    # liseré rouge (reflet du magenta) sous et à droite de l'enveloppe ouverte
    for n in ('envO','env','colis','marche','montre','surpris'):
        im=Image.open(f'{OUT}/s_{n}.png'); q=np.asarray(im).astype(float); a4=q[...,3]/255; r_,g_,b_=q[...,0],q[...,1],q[...,2]
        ins=nd.distance_transform_edt(a4>.5); bord=np.clip(1-(ins-6)/6,0,1)*(a4>0); coeur=(r_>g_+60) if n=='envO' else np.zeros_like(r_,bool)
        if n=='envO': l,_=nd.label(nd.binary_opening(coeur,iterations=9)); coeur=nd.binary_dilation(l>0,iterations=12)
        ex=np.clip(r_-np.maximum(g_*1.10,b_*(1.0 if n in('marche','montre','surpris') else 1.0)),0,255); mag=np.clip(np.minimum(r_,b_)-g_,0,255)
        w=bord*(~coeur); 
        if n in ('envO','colis'): 
            t=np.where((ins<13)&~coeur&(r_>g_*1.16),1.,0); t=nd.gaussian_filter(t,1.2); clair=np.array([238,222,198.]); lum=np.clip(g_/200,.78,1.05); idx=nd.distance_transform_edt((ins<13),return_distances=False,return_indices=True); near=q[...,:3][tuple(idx)]
            if n=='envO': q[...,:3]=q[...,:3]*(1-t[...,None])+near*.93*t[...,None]
        q[...,0]-=mag*w; q[...,2]-=mag*w
        q[...,3]=np.clip((nd.gaussian_filter((ins>2.2).astype(float),1.0))*255,0,255) if n=='envO' else q[...,3]
        Image.fromarray(q.clip(0,255).astype('uint8'),'RGBA').save(f'{OUT}/s_{n}.png')
if veut('bords'):   # frange violette du fond : la couleur du bord est reprise juste à l'intérieur
    for n in ('tourA','tourB','tourC','tourD','tourF','saut','applaud','pas1','pas2','fier','curieux','montre','surpris','marche','env','tel'):
        q=np.asarray(Image.open(f'{OUT}/s_{n}.png')).astype(float); ins=nd.distance_transform_edt(q[...,3]>128); idx=nd.distance_transform_edt(ins<7,return_distances=False,return_indices=True); C=nd.gaussian_filter(q[...,:3],(1.2,1.2,0))[tuple(idx)]
        w=np.clip((8-ins)/3,0,1)[...,None]; q[...,:3]=q[...,:3]*(1-w)+C*(.93+.07*np.clip(ins/7,0,1))[...,None]*w; q[...,3]=nd.gaussian_filter((ins>2).astype(float),.9)*255
        Image.fromarray(q.clip(0,255).astype('uint8'),'RGBA').save(f'{OUT}/s_{n}.png')
# ancre : milieu des pieds et hauteur source, pour que les poses d'un même personnage ne glissent pas
anc={}
for n in ('tourA','tourB','tourC','tourD','tourF','saut','applaud','pas1','pas2','fier','curieux','montre','surpris','marche'):
    if not os.path.exists(f'{OUT}/s_{n}.png'): continue
    q=np.asarray(Image.open(f'{OUT}/s_{n}.png'))[...,3]>128; ys,xs=np.where(q); y1=ys.max(); y0=ys.min(); b=ys>y1-(y1-y0)*.05; anc[n]=[round((xs[b].min()+xs[b].max())/2/q.shape[1],4),round(y1/q.shape[0],4),int(y1-y0)]
json.dump(anc,open(f'{OUT}/ancres.json','w')); print(anc)
