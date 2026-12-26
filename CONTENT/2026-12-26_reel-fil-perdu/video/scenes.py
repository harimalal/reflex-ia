"""Les douze plans du n°40. Chaque plan est une fonction du temps local (s)."""
import sys
from laine import *; from glyphes import *; from papier import *
ease=lambda x:(lambda u:u*u*(3-2*u))(min(1,max(0,x)))
def fil(sc,pts,R,col,n=700,amp=0,lon=30,ph=0,z=None,seed=5,fuzz=1.3,plat=True):
    p=lisse(pts,n)
    if plat: p=pose(np.column_stack([p[:,:2],np.zeros(n)]),R,z0=R if z is None else z)
    if not (isinstance(amp,int) and amp==0): p=frise(p,amp,lon,ph)
    sc.add(p,R,col,fuzz=fuzz,seed=seed); return p
def raye(nr,nc,bandes):
    """bandes = [(rangs, couleur[, motif, couleur2])] de bas en haut"""
    N0=nr; nr=nr+40; c=uni(nr,nc,CREME); r=0
    for b in bandes:
        h,k=b[0],lin(b[1]); c[r:r+h]=k
        if len(b)>2:
            k2=lin(b[3]); m=h//2
            for i in range(nc):
                if b[2]=='pois' and i%4==1: c[r+m,i]=k2; c[r+m,min(i+1,nc-1)]=k2
                if b[2]=='zig': c[min(r+1+abs(i%8-4),r+h-1),i]=k2; c[min(r+2+abs(i%8-4),r+h-1),i]=k2
                if b[2]=='blocs' and (i//4)%2==0: c[r+1:r+h-1,i]=k2
                if b[2]=='damier' and (i//2)%2==0: c[r+m-1:r+m+1,i]=k2
                if b[2]=='damier' and (i//2)%2==1: c[r+m+1:r+m+3,i]=k2
        r+=h
        if r>=N0: break
    return c[:N0]
def ficelle(sc,a,b,R=5,col='#b98a52',pend=30,z=40):
    a,b=np.array(a,float),np.array(b,float); m=(a+b)/2+[0,pend]; p=lisse([a,m,b],60); sc.add(np.column_stack([p,np.full(60,z)]),R,lin(col),fuzz=.7,seed=77)
def pendu(sc,texte,x,y,W,H,taille,att,rot=0,z=40,**k):
    """étiquette en carton nouée au tricot en `att`"""
    a,r,W=carton(texte,W,H,taille,**k); w=W; trou=k.get('trou','g'); c=min(W,H)*.16
    ox,oy=(-W/2+c*.95,0) if trou=='g' else (0,-H/2+c*.8); hx,hy=x+ox*np.cos(rot)-oy*np.sin(rot),y+ox*np.sin(rot)+oy*np.cos(rot)
    sc.tex(a,(x,y),w*a.shape[1]/(a.shape[1]-12),rot=rot,z=z,ep=4,relief=r); d=np.array([hx-att[0],hy-att[1]]); n=np.array([-d[1],d[0]])/max(1,np.hypot(*d))*9
    for sg in (1,-1): p=lisse([[att[0],att[1],z*.6],[(hx+att[0])/2+n[0]*sg,(hy+att[1])/2+n[1]*sg+8,z+14],[hx+sg*3,hy,z+9]],40); sc.add(p,4.2,lin('#efe0c0'),fuzz=.6,seed=70+sg)
# ---- 1. l'accroche
def panneau_accroche(mot='PERD',q='LE FIL?',bas=11):
    c=uni(37+bas,42,CREME); poser(c,'TON IA',24+bas,ROUGE); poser(c,mot,12+bas,ROUGE); poser(c,q,bas,ROUGE); return c
def p1(t,st=None):
    s=Scene(('#2f6fc0',),rot=-.022,cy=950); c=panneau_accroche(); w=23.;h=.82;x0=57;y0=1216; av=5.6+t*1.6; fin=max(0,t-2.45)*11
    fr={}; pos={}
    for r in range(0,20): # la maille file en escalier depuis la droite
        k=42-max(0,(av-r*.60) if r<11 else fin-(r-11)*.6)*(6.2+2.2*np.sin(r*2.1)); fr[r]=(-1,k); pos[r]=k
    fr={r:f for r,f in fr.items() if f[1]<41.9}; r0=min([r for r in range(20) if pos[r]>.3]+[19])
    def defo(p,r,k):
        a=np.exp(-r/5.); p[:,1]+=a*(8*np.sin(k*.42+r*.6+t*3)); p[:,2]+=a*6*(1+np.sin(k*.3)); p[:,1]+=3*np.sin(k*.18)
        if r in fr: e=np.exp(-np.maximum(fr[r][1]-k,0)/2.5); p[:,1]+=e*13; p[:,0]+=e*8
        return p
    b=tricot(s,c,x0,y0,w,h,fronts=fr,defo=defo,seed=1,aig=dict(r=15,z=16)); ya=y0-(48-.5)*h*w-.30*w; aiguille(s,(-140,ya+3,16),(1052,ya-3,16),15)
    R=.248*w; tire=t*900; bal=lambda i:np.array([14*np.sin(t*5+i),10*np.cos(t*4+i*2)])
    # chaque rang ouvert laisse pendre sa boucle ; le plus bas file hors champ
    B=[b[r] for r in sorted(b)]
    for i in range(len(B)-1):
        a,z=B[i],B[i+1]; m=[(a[0]+z[0])/2+70+14*i,max(a[1],z[1])+60+18*np.sin(i*2.)]; fil(s,[a[:2],a[:2]+[30,18],m+bal(i),z[:2]+[34,22],z[:2]],R,CREME,n=160,amp=R*.55,lon=w*1.6,ph=i,seed=40+i,z=R*2.4)
    a=B[0]; P=[a[:2],a[:2]+[16,30],[a[0]+20,a[1]+95],[250,1375],[110,1480],[330,1590],[720,1540],[930,1630],[760,1760],[430,1690],[170,1780],[260,1900],[640,1840],[860,1900],[1130,1850]]
    fil(s,np.array([np.array(p)+(bal(i) if i>2 else 0) for i,p in enumerate(P)]),R,CREME,n=1200,amp=lambda u:R*(1.25-.55*u)*np.minimum(1,u*25),lon=w*1.35,ph=-tire/w*4)
    a=B[-1]; Q=[a[:2],a[:2]+[50,40],[990,1290],[880,1420],[960,1540],[820,1680],[560,1610],[380,1720],[520,1850],[300,1880],[90,1700],[-60,1730]]
    fil(s,np.array([np.array(p)+(bal(i+4) if i>1 else 0) for i,p in enumerate(Q)]),R,ROUGE,n=1000,amp=lambda u:R*(1.1-.4*u)*np.minimum(1,u*20),lon=w*1.5,ph=2-tire/w*3,seed=9,z=R*2.2)
    if st: soustitre(s,*st,y=1500)
    return s
# ---- 2. la consigne du début, sur les aiguilles
def p2(t,st=('cinq cents euros, maximum.','maximum.')):
    nc=37;w=33.;h=.82; c=uni(40,nc,BLEU); poser(c,'MAX',6,CREME); poser(c,'500 €',18,CREME); c[0:2]=MOUT
    av=27+t*2.6; n=int(av); f=(av-n)*nc; fr=nc-f; s=Scene(('#e7aa2b',),rot=.075,cy=960,cx=545); x0=-95;y0=1330
    tricot(s,c,x0,y0,w,h,r1=n,seed=2); za=26
    ya=y0-(n+.5)*h*w; r=17; k=.05 # deux aiguilles en V ouvert
    inc=lambda sg:(lambda p,rr,u:p)
    tricot(s,c,x0,y0,w,h,r0=n,r1=n+1,fronts={n:(-1,fr)},aig=dict(r=r,z=za),seed=2,mou=.0)
    tricot(s,c,x0,y0,w,h,r0=n,r1=n+1,fronts={n:(1,fr)},seed=2,mou=0.)
    tricot(s,c,x0,y0,w,h,r0=n+1,r1=n+2,fronts={n+1:(1,fr)},aig=dict(r=r,z=za+20),seed=2,mou=0.)
    xf=x0+fr*w; aiguille(s,(-200,ya-.30*w,za),(xf+62,ya-.30*w-8,za-4),r); yb=ya-h*w-.30*w; aiguille(s,(1300,yb-4,za+20),(xf-96,yb+38,za+24),r)
    a=[xf+4,yb-10]; fil(s,[a,[xf+40,yb-60],[xf+150,yb-150+20*np.sin(t*4)],[820,190],[930,60],[1010,-120]],.23*w,BLEU if (n+1)<30 else BLEU,n=300,z=za+30,plat=False) if 0 else s.add(lisse([[a[0],a[1],za+34],[xf+30,yb-54,za+52],[xf+130,yb-150+16*np.sin(t*4),60],[xf+330,yb-300,60],[xf+520,yb-560,60]],300),.23*w,BLEU,seed=5,fuzz=1.3)
    pendu(s,'toi, au début',700,1385,400,108,52,(520,1296),rot=.07,z=58)
    if st: soustitre(s,*st,y=1560)
    return s
# ---- 3. la contradiction
def echarpe(nr,nc,haut='900 €'):
    B=[(2,MOUT),(14,BLEU),(2,CREME),(6,ROSE,'blocs',NUIT),(2,CREME),(7,MOUT,'zig',BLEU),(2,CREME),(5,ROUGE),(2,MOUT),(4,BLEU,'pois',CREME),(2,CREME),(15,ROUGE),(2,CREME),(7,NUIT,'zig',ROSE),(3,CREME),(8,BLEU),(3,MOUT),(8,ROSE,'blocs',CREME)]
    c=raye(nr,nc,B); poser(c,'500 €',5,CREME); poser(c,haut,50,CREME) if haut else 0; return c
def effiloche(av,n,nc,sens=-1,pas=.62,vit=8.):
    fr={}
    for r in range(n):
        k=max(0,av-r*pas)*(vit+2.6*np.sin(r*2.1))
        if k>.15: fr[r]=(sens,nc-k if sens<0 else k)
    return fr
def p3(t,st=("elle t'en propose neuf cents.",'neuf')):
    nc=31;w=24.;h=.82; s=Scene(('#efe2c6',),rot=.035,cx=560); c=echarpe(80,nc); x0=100;y0=1395; fr=effiloche(3.6+t*1.2,8,nc)
    def defo(p,r,k):
        a=np.exp(-r/5.); p[:,1]+=a*9*np.sin(k*.5+r*.7); p[:,2]+=a*6; p[:,0]+=9*np.sin(r*.09+.6)
        if r in fr: e=np.exp(-np.maximum(fr[r][1]-k,0)/2.5); p[:,1]+=e*12; p[:,0]+=e*8
        return p
    b=tricot(s,c,x0,y0,w,h,fronts=fr,defo=defo,seed=3); R=.248*w; B=[b[r] for r in sorted(b)]
    for i in range(len(B)-1): a,z=B[i],B[i+1]; fil(s,[a[:2],a[:2]+[34,14],[(a[0]+z[0])/2+80,max(a[1],z[1])+44+20*np.sin(i*2.)],z[:2]+[36,20],z[:2]],R,[BLEU,CREME,BLEU][i%3],n=160,amp=R*.5,lon=w*1.6,ph=i,seed=40+i,z=R*2.4)
    a=B[0]; fil(s,[a[:2],a[:2]+[20,36],[330,1600],[180,1700],[420,1790],[760,1650],[930,1700],[860,1850],[1120,1900]],R,BLEU,n=900,amp=lambda u:R*(1.2-.5*u)*np.minimum(1,u*25),lon=w*1.35,ph=-t*40)
    pendu(s,'elle, plus tard',772,520,330,100,46,(590,455),rot=.16,z=36,fondc='#c98f55'); pendu(s,'toi',905,1180,190,100,52,(822,1120),rot=.12,z=36)
    if st: soustitre(s,*st,y=1560,x=500)
    return s
# ---- 4. elle relit tout : vue rasante, une vague remonte les rangs
def p4(t,st=('elle relit tout,','tout')):
    nc=29;w=25.;h=.82; o=8+t*15; s=Scene(('#1c2c4c',),zoom=2.3,tilt=.60,cx=505,cy=1420-(o+3)*h*w,rot=-.12,dof=520,focus=0,soleil=(-.75,-.45,.50)); c=np.concatenate([echarpe(68,nc),echarpe(68,nc,haut=None)])
    go=lambda r,u:2.3*np.exp(-((r-o-.12*(u-14))/1.6)**2)
    tricot(s,c,142,1420,w,h,seed=3,gonfle=go,r0=max(0,int(o)-20),r1=min(110,int(o)+80)); s.focus=float(s.P([[505,1420-o*h*w,8]])[0][0,2]/s.ss)
    a,r,W=carton('à chaque message',600,120,60,trou='',al='c',fondc='#f3e3c4'); s.sur.append((a,(500,330),W,-.05,r))
    if st: soustitre(s,*st,y=1500)
    return s
# ---- 5. la place limitée : un cadre de bois
def cadre(s,x0,y0,x1,y1,r=30,z=44,col='#c98a4a'):
    for a,b in (((x0,y0-70),(x0,y1+70)),((x1,y0-70),(x1,y1+70))): s.add(np.column_stack([np.linspace(a[0],b[0],30),np.linspace(a[1],b[1],30),np.full(30,z)]),r,lin(col),mat=1)
    for y in (y0,y1): s.add(np.column_stack([np.linspace(x0-80,x1+80,40),np.full(40,y),np.full(40,z+r*.9)]),r,lin(col),mat=1)
    for x in (x0,x1):
        for y in (y0,y1):
            for sg in (1,-1): p=lisse([[x-38,y-38*sg,z+8],[x-16,y-15*sg,z+r*2.1],[x+16,y+15*sg,z+r*2.1],[x+38,y+38*sg,z+8]],50); s.add(p,8,CREME,seed=60+sg,fuzz=1); s.add(p+[13,-9*sg,0],8,CREME,seed=62+sg)
def p5(t,st=('sa place est limitée.','limitée.')):
    nc=29;w=25.;h=.82; s=Scene(('#eaa08d',),cx=530,cy=975,rot=-.11); c=echarpe(80,nc,haut=None); d=t*3.; x0=150;y0=1440+d*h*w*1.; fr=effiloche(3.0+t*1.6,14,nc,pas=.55,vit=6.); r0=0
    def defo(p,r,k):
        a=np.exp(-r/7.); p[:,1]+=a*12*np.sin(k*.5+r*.7); p[:,2]+=a*5; p[:,0]+=6*np.sin(r*.11)
        if r in fr: e=np.exp(-np.maximum(fr[r][1]-k,0)/2.5); p[:,1]+=e*12; p[:,0]+=e*8
        return p
    b=tricot(s,c,x0,y0,w,h,fronts=fr,defo=defo,seed=3); R=.248*w; B=[b[r] for r in sorted(b)]
    for i in range(len(B)-1): a,z=B[i],B[i+1]; fil(s,[a[:2],a[:2]+[34,14],[(a[0]+z[0])/2+80,max(a[1],z[1])+44+20*np.sin(i*2.)],z[:2]+[36,20],z[:2]],R,[BLEU,CREME,BLEU][i%3],n=160,amp=R*.5,lon=w*1.6,ph=i,seed=40+i,z=R*2.4)
    a=B[0]; fil(s,[a[:2],a[:2]+[20,36],[620,1500],[850,1480],[960,1600],[860,1720],[500,1740],[240,1960]],R,BLEU,n=900,amp=lambda u:R*(1.2-.5*u)*np.minimum(1,u*25),lon=w*1.35,ph=-t*40)
    cadre(s,92,300,932,1150); a,r,W=carton('SA PLACE',330,108,56,trou='',al='c',fondc='#f3e3c4'); s.tex(a,(512,300),W,rot=-.02,z=112,ep=4,relief=r)
    if st: soustitre(s,*st,y=1590)
    return s
# ---- 5 bis. plus c'est long, moins elle lit bien : le rang du début pâlit et se relâche
def p51(t,st=('moins elle lit bien.','moins')):
    nc=41;w=29.;h=.84;nr=84; k=ease(.45+t*.45); c=raye(nr,nc,[(9,MOUT),(3,CREME),(8,ROSE,'blocs',NUIT),(3,CREME),(19,BLEU),(3,CREME),(9,MOUT,'zig',BLEU),(3,CREME),(8,ROUGE),(3,CREME),(8,ROSE,'blocs',NUIT),(8,BLEU)]); poser(c,'500 €',28,CREME)
    terne=lin('#aab3bf'); g=np.exp(-(np.abs(np.arange(nr)-32)/13.)**4)[:,None,None].astype(F32); c=c*(1-.78*k*g)+terne*.78*k*g
    s=Scene(('#1c2c4c',),zoom=1.12,rot=.05,cx=520,cy=960); rg=np.random.default_rng(2); A=rg.normal(0,1,(nr+2,nc+3)); B=rg.normal(0,1,(nr+2,nc+3)); X=np.arange(nc+3)
    def defo(p,r,u):
        e=k*np.exp(-((r-32)/12.)**2); p[:,0]+=e*5*np.interp(u,X,A[r]); p[:,1]+=e*(5.5*np.interp(u,X,B[r])+24*np.sin(u*.2+1)); p[:,2]+=e*5*np.interp(u,X,A[r+1]); return p
    for i,(r0,r1) in enumerate(((0,19),(19,46),(46,nr))): tricot(s,c,520-nc*w/2,1790,w,h,r0=r0,r1=r1,defo=defo,seed=9,R=.248*w*(1-(.22*k if i==1 else 0)))
    if st: soustitre(s,*st,y=1530)
    return s
# ---- 6. résumé ou coupé
def p6(t,st=('résumé, ou coupé.','coupé.')):
    s=Scene(('#e7aa2b','#2f6fc0',930)); R=15; pelote(s,(330,560),205,R,BLEU,seed=4,tours=132,tourne=t*.5)
    a=[500,690]; fil(s,[a,[620,760],[800,740],[900,830],[1130,800]],R,BLEU,n=400,z=R*1.2,plat=True)
    pendu(s,'certaines\n*applis*',730,470,400,220,60,(510,470),rot=-.05,z=120,trou='g',fondc='#f3e3c4')
    # coupé : très gros plan du brin tranché
    Rb=62; g=60+30*ease(t*2); y=1215
    for sg in (-1,1):
        x=540+sg*g; u=np.linspace(0,1,260)[:,None]; p=lisse([[x,y+sg*16,Rb],[x+sg*150,y+sg*6,Rb],[x+sg*380,y-sg*46,Rb],[x+sg*760,y+sg*30,Rb]],300); rr=Rb*np.concatenate([np.linspace(.80,1,30),np.ones(270)]); s.add(p,rr,CREME,seed=80+sg,fuzz=1.6,S=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))])/Rb+sg*1.3)
        rg=np.random.default_rng(5+sg)
        for i in range(74): # bout effiloché
            a0=rg.uniform(-1,1); L=rg.uniform(30,92); q=lisse([[x+sg*34,y+sg*14+a0*Rb*.72,Rb*(1.0+.55*np.sqrt(1-a0*a0))],[x-sg*L*.4,y+sg*14+a0*Rb*.95+rg.normal(0,5),Rb*1.1],[x-sg*L,y+sg*14+a0*Rb*1.25+rg.normal(0,16),Rb*rg.uniform(.6,1.3)]],26); s.add(q,np.linspace(5.4,1.6,26),CREME*rg.uniform(.86,1.04),mat=0,fuzz=.5,seed=300+i)
    a_,r_,W=carton('*d\'autres*',330,120,62,trou='',al='c',fondc='#f3e3c4'); s.tex(a_,(300,1390),W,rot=-.05,z=20,ep=4,relief=r_)
    if st: soustitre(s,*st,y=1545)
    return s
# ---- 7. un sujet, une conversation
def p7(t,st=('Un : un sujet, une conversation.','conversation.')):
    s=Scene(('#8fbfe6',),rot=-.03); w=23.;h=.82
    for i,(m,cf,cl,x,y,ro) in enumerate((('DEVIS',ROUGE,CREME,60,560,0),('SPORT',BLEU,CREME,245,945,0),('MENU',MOUT,NUIT,60,1330,0))):
        nc=31;c=uni(14,nc,cf);c[0]=cl;c[13]=cl;poser(c,m,2,cl); e=ease(t*2.2+1-i*.3) if t<1 else 1
        tricot(s,c,x+(1-e)*900*(1 if i%2 else -1),y,w,h,seed=20+i,defo=lambda p,r,k:np.column_stack([p[:,0],p[:,1]+5*np.sin(k*.25+i),p[:,2]]))
        bx=(955,95,950)[i]; by=y-60; R=.248*w; X=x+nc*w if i!=1 else x; sg=1 if i!=1 else -1
        by=(455,840,1225)[i]; bx=(895,135,895)[i]
        pelote(s,(bx,by),78,R*1.05,cf,seed=30+i,tours=110,tourne=t); fil(s,[[X,y-14],[X+sg*40,y+4],[X+sg*110,y-6],[bx+sg*8,by+66]],R,cf,n=120,z=R*2,seed=33+i)
    if st: soustitre(s,*st,y=1545)
    return s
# ---- 8. on embobine l'essentiel
def p80(t,st=('Deux : avant de repartir,','Deux')):
    s=Scene(('#23614a',),soleil=(-.62,-.60,.60),rot=.05); nc=31;w=31.;h=.82; c=uni(26,nc,CREME); c[0:9]=MOUT; c[9:11]=CREME; c[11:18]=BLEU; c[18:20]=CREME; c[20:]=ROSE
    for i in range(nc): c[13:16,i]=CREME if (i//4)%2 else BLEU
    pos=nc*(1-(t*.9+.35)%1); r0=int(t*.9+.35); b=tricot(s,c,58,640,w,h,r0=r0,fronts={r0:(-1,pos)},seed=6,defo=lambda p,r,k:np.column_stack([p[:,0],p[:,1]+7*np.sin(k*.3)*np.exp(-r/5.),p[:,2]])); a=b[r0]; R=.248*w
    fil(s,[a[:2],a[:2]+[24,60],[a[0]+130+12*np.sin(t*5),a[1]+190],[870,1010+10*np.sin(t*4)],[790,1130],[640,1090]],R,MOUT,n=500,amp=lambda u:R*(1.2-.9*u)*np.minimum(1,u*20),lon=w*1.4,ph=-t*30,z=R*1.5)
    pelote(s,(480,1230),215+12*t,R*1.35,MOUT,seed=6,tours=165,tourne=t*2.2)
    if st: soustitre(s,*st,y=1560)
    return s
# ---- 8 bis. la phrase à copier
def p8(t,st=('dans une nouvelle conversation.','nouvelle')):
    s=Scene(('#23614a',),soleil=(-.62,-.60,.60)); R=17
    pelote(s,(560,1240),300,R,MOUT,seed=6,tours=176,tourne=t*.25); s.add(lisse([[740,1430,300],[880,1520,120],[980,1700,R],[760,1800,R],[1130,1870,R]],300),R,MOUT,seed=8)
    a,r,W=carton("« *Résume* ce qu'on\na décidé, pour\nrepartir dans une\n*nouvelle*\n*conversation.* »",800,640,86,trou='',al='g',fondc='#f6ead0',inter=1.3); s.tex(a,(505,615),W,rot=-.03,z=26,ep=5,relief=r)
    if st: soustitre(s,*st,y=1560)
    return s
# ---- 9. on repart : le résumé devient le premier rang
def p9(t,st=('Tu copies, tu colles.','colles.')):
    s=Scene(('#f1b9a6',),rot=-.10); nc=24;w=38.;h=.82; c=uni(20,nc,CREME); c[0:4]=MOUT; c[4:]=BLEU; av=5+t*4; n=int(av); fr=nc-(av-n)*nc; x0=150;y0=1300;r=17;za=26
    c[7]=[CREME if i%4 in(1,2) else BLEU for i in range(nc)]
    tricot(s,c,x0,y0,w,h,r1=n,seed=5); ya=y0-(n+.5)*h*w
    tricot(s,c,x0,y0,w,h,r0=n,r1=n+1,fronts={n:(-1,fr)},aig=dict(r=r,z=za),seed=5,mou=0.); tricot(s,c,x0,y0,w,h,r0=n,r1=n+1,fronts={n:(1,fr)},seed=5,mou=0.); tricot(s,c,x0,y0,w,h,r0=n+1,r1=n+2,fronts={n+1:(1,fr)},aig=dict(r=r,z=za+20),seed=5,mou=0.)
    xf=x0+fr*w; aiguille(s,(-250,ya-.30*w,za),(xf+62,ya-.30*w-8,za-4),r); yb=ya-h*w-.30*w; aiguille(s,(1400,yb-4,za+20),(xf-96,yb+38,za+24),r)
    pelote(s,(330,560),190,11,MOUT,seed=6,tours=150,tourne=-t*1.4); fil(s,[[400,730],[520,800],[760,700],[960,800],[1010,1000],[985,1180],[1060,1290],[x0+nc*w,y0-10]],9.4,MOUT,n=500,z=9.4*1.1,amp=3,lon=60)
    pendu(s,'résumé',690,470,270,110,56,(500,500),rot=.10,z=130,fondc='#f3e3c4')
    pendu(s,'nouvelle conversation',420,1410,520,100,50,(196,1318),rot=.0,z=50)
    if st: soustitre(s,*st,y=1590)
    return s
# ---- 10. le projet : une base commune, trois conversations
def p10(t,st=('mets-le dans un projet.','projet.')):
    s=Scene(('#efe2c6',)); w=17.2;h=.84;nc=54;x0=52;y0=1330; c=uni(19,nc,VERT); c[0:2]=MOUT;c[17:19]=MOUT; poser(c,'500 € MAX',5,CREME)
    tricot(s,c,x0,y0,w,h,seed=8); top=y0-19*h*w; R=.248*w
    for i,(cf,mo,cl) in enumerate(((BLEU,'zig',CREME),(CREME,'pois',ROUGE),(ROSE,'damier',NUIT))):
        n=int(min(34,8+t*10+[6,0,12][i])); g=raye(40,16,[(4,cf),(7,cf,mo,cl),(3,cf),(7,cf,mo,cl),(3,cf),(7,cf,mo,cl),(9,cf)]); X=x0+(1+18*i)*w; tricot(s,g,X,top,w,h,r1=n,seed=50+i,aig=dict(r=11,z=13)); ya=top-(n-.5)*h*w-.30*w; aiguille(s,(X-26,ya+3,13),(X+16*w+34,ya-3,13),11,pointe=60)
        s.add(lisse([[X+16*w,ya+20,12],[X+16*w+20,ya-60,20],[X+16*w-30+40*np.sin(t*3+i),ya-190,30],[X+16*w-20,-200,30]],160),R,cf,seed=55+i)
    pendu(s,'les instructions du projet',490,1395,660,100,50,(150,1325),rot=-.02,z=34)
    if st: soustitre(s,*st,y=1555)
    return s
# ---- 11. la réponse à l'accroche
def p11(t,st=None):
    s=Scene(('#2f6fc0',),rot=-.022,cy=950); w=23.;h=.82; c=uni(48,42,CREME); poser(c,'TON IA',35,ROUGE); poser(c,'TIENT',23,ROUGE); poser(c,'LE FIL',11,ROUGE); c[0:4]=MOUT; c[5]=[MOUT if i%4 in(1,2) else CREME for i in range(42)]
    x0=57;y0=1216; tricot(s,c,x0,y0,w,h,seed=1,aig=dict(r=15,z=16),defo=lambda p,r,k:np.column_stack([p[:,0],p[:,1]+3*np.sin(k*.18),p[:,2]])); ya=y0-(48-.5)*h*w-.30*w; aiguille(s,(-140,ya+3,16),(1052,ya-3,16),15)
    pelote(s,(800,1735),125,8,MOUT,seed=6,tours=165,tourne=.5*ease(t)); fil(s,[[x0+4,y0-4],[30,1260],[40,1360],[110,1500],[90,1610],[260,1760],[520,1800],[700,1770]],6,MOUT,n=500,z=7,amp=2,lon=50)
    pendu(s,'elle, cette fois : *480 €*',560,1385,520,116,58,(280,1215),rot=.05,z=40,fondc='#f3e3c4')
    if st: soustitre(s,*st,y=1520)
    return s
# ---- 12. l'appel, écrit d'un seul fil
def p12(t,st=('je t\'envoie la phrase.','phrase.')):
    s=Scene(('#e7aa2b',),rot=-.03); R=50; e=lambda d:ease((t-d)*2.6)
    def bout(p,sg,graine): # extrémité effilochée
        rg=np.random.default_rng(graine); q=p[0] if sg<0 else p[-1]; d=(p[0]-p[6]) if sg<0 else (p[-1]-p[-7]); d=d[:2]/np.hypot(*d[:2]); n=np.array([-d[1],d[0]])
        for i in range(60):
            a0=rg.uniform(-1,1); L=rg.uniform(16,58); o=q[:2]-d*22+n*a0*R*.72; m=lisse([[*o,R*(1+.5*np.sqrt(1-a0*a0))],[*(o+d*(22+L*.5)+n*a0*R*.12),R*1.1],[*(o+d*(22+L)+n*(a0*R*.35+rg.normal(0,9))),R*rg.uniform(.5,1.3)]],20); s.add(m,np.linspace(4.6,1.5,20),ROUGE*rg.uniform(.85,1.1),fuzz=.4,seed=900+i)
    def cordon(P,g,k,b=(1,1),z=R): 
        if k<=.02: return
        p=lisse(P,500); p=np.column_stack([p,np.full(500,z)])[:max(12,int(500*k))]; s.add(p,R,ROUGE,seed=g,fuzz=1.6)
        if b[0]: bout(p,-1,g)
        if b[1]: bout(p,1,g+1)
    cordon([[170,1130],[166,880],[168,640],[178,480],[232,408],[290,412],[345,404]],120,e(-.4)); cordon([[236,750],[285,756],[325,750]],122,e(-.1),z=R*1.0)
    cordon([[545,1130],[550,900],[541,640],[546,404]],124,e(.1))
    cordon([[735,404],[742,640],[732,900],[744,1050],[806,1112],[900,1110],[1010,1096],[1060,1150],[1120,1330],[1230,1500]],126,e(.3),b=(1,0))
    a,r,W=carton('en commentaire',470,112,56,trou='',al='c',fondc='#f3e3c4'); s.tex(a,(440,1310),W,rot=-.02,z=10,ep=4,relief=r)
    if st: soustitre(s,*st,y=1500)
    return s
def main():
    for a in sys.argv[2:]:
        n,t=a.split('@'); import time; t0=time.time(); globals()['p'+n](float(t)).rendre(f'{sys.argv[1]}/{n}@{t}.png'); print(a,round(time.time()-t0,1),'s')
if __name__=='__main__': main()
