"""Fabrique tout ce que story.html charge : fonds (3 variantes qui respirent), personnages détourés, lettres en pâte."""
from pate import *
import sys
only=sys.argv[1:]
def veut(k): return not only or k in only
lay=json.load(open(f'{OUT}/lettres.json')) if os.path.exists(f'{OUT}/lettres.json') else {}
if veut('sprites'):
    sprites('tour',['tourA','tourB','tourC']); sprites('petit',['pas1','pas2','fier','curieux']); sprites('accessoires',['env','envO','tel','colis']); sprites('grand',['montre','surpris','marche',None])
    # le petit garde le même orange partout : moyenne du corps ramenée à celle de la planche de référence
    OR=lambda c:(c[...,0]>c[...,2]+45)&(c[...,1]<c[...,0]*.74)&(c[...,0]>110)
    q=np.asarray(Image.open(f'{IMG}/boite.jpg').convert('RGB')).astype(float)[800:950,90:280].reshape(-1,3); ref=q[OR(q)].mean(0)
    for n in ('pas1','pas2','fier','curieux','tourA','tourB','tourC'):
        im=Image.open(f'{OUT}/s_{n}.png'); p=np.asarray(im).astype(float); c=p[...,:3]
        k=(ref/c[OR(c)&(p[...,3]>200)].mean(0))**.55; w=nd.gaussian_filter(((c[...,0]>c[...,2]+58)&(c[...,1]<c[...,0]*.72)&(c[...,0]>90)).astype(float),2)[...,None]
        p[...,:3]=np.clip(c*(1+(k-1)*w),0,255); Image.fromarray(p.astype('uint8'),'RGBA').save(f'{OUT}/s_{n}.png'); print(n,k.round(2))
    im=Image.open(f'{OUT}/s_tel.png'); p=np.asarray(im).astype(float); r_,g_,b_=p[...,0],p[...,1],p[...,2]; bl=b_>r_*1.12   # reflets magenta du fond sur le téléphone
    p[...,1]=np.where(bl,np.maximum(g_,b_*.73),g_); p[...,0]=np.where(bl,np.minimum(r_,b_*.47),r_); Image.fromarray(p.clip(0,255).astype('uint8'),'RGBA').save(f'{OUT}/s_tel.png')
def signature(a):
    """trois.jpg : la signature générée ressemble à un mot ; on la remplace par une simple vague de pâte"""
    red=(a[...,0]>a[...,1]*1.45)&(a[...,0]>120)
    lab,n=nd.label(nd.binary_dilation(red,iterations=6)); hh,ww=red.shape; out=a.copy(); S=[]
    for i,s in enumerate(nd.find_objects(lab)):
        y0,y1,x0,x1=s[0].start,s[0].stop,s[1].start,s[1].stop
        if y0/hh>.575 and y1/hh<.64 and 40<x1-x0<120 and y1-y0<60: S.append((y0,y1,x0,x1))
    print('signatures',S)
    im=Image.fromarray(a.astype('uint8')); 
    for y0,y1,x0,x1 in S:
        pad=4; y0-=pad;y1+=pad;x0-=pad;x1+=pad; col=np.median(np.concatenate([a[y0-3:y0,x0:x1].reshape(-1,3),a[y0:y1,x0-2:x0].reshape(-1,3)]),0); 
        m=np.zeros((hh,ww)); m[y0:y1,x0:x1]=1; m=nd.gaussian_filter(m,1.2)[...,None]; g=np.random.default_rng(1).normal(0,2,(hh,ww,1)); 
        cur=np.asarray(im).astype(float); cur=cur*(1-m)+(col+g)*m; im=Image.fromarray(cur.clip(0,255).astype('uint8')); K=4
        ov=Image.new('L',(ww*K,hh*K),0); d=ImageDraw.Draw(ov); t=np.linspace(0,1,60); xs=x0+8+t*(x1-x0-16); ys=(y0+y1)/2+5*np.sin(t*15)*(1-.5*t)
        d.line([(x*K,y*K) for x,y in zip(xs,ys)],fill=255,width=int(3.6*K),joint='curve'); o=np.asarray(ov.resize((ww,hh),Image.LANCZOS)).astype(float)/255
        cur=np.asarray(im).astype(float); sh=nd.shift(o,(2,2),order=1)[...,None]*.3; cur=cur*(1-sh); cur=cur*(1-o[...,None])+np.array([205,98,70])*o[...,None]; im=Image.fromarray(cur.clip(0,255).astype('uint8'))
    return np.asarray(im).astype(float)
def fond(nom,src,largeur=1300,var=3,prep=None):
    im=Image.open(src).convert('RGB')
    if prep: im=Image.fromarray(prep(np.asarray(im).astype(float)).astype('uint8'))
    im=im.resize((largeur,round(im.height*largeur/im.width)),Image.LANCZOS); a=np.asarray(im).astype(float); a=np.clip(a+.45*(a-nd.gaussian_filter(a,(1.6,1.6,0))),0,255)
    yy,xx=np.mgrid[:a.shape[0],:a.shape[1]].astype(float); sm=16
    for v in range(var):
        r=np.random.default_rng(hash(nom)%1000+v if False else sum(map(ord,nom))+v); 
        if v:
            q=(a.shape[0]//8+2,a.shape[1]//8+2); mk=lambda:nd.zoom(bruit(r,q,5),(a.shape[0]/q[0],a.shape[1]/q[1]),order=1)*.85
            dy,dx=mk(),mk(); b=np.dstack([nd.map_coordinates(a[...,k],[yy+dy,xx+dx],order=1,mode='nearest') for k in range(3)])
        else: b=a
        b=b*(1+(-.008,.0,.008)[v%3])+r.normal(0,2.2,a.shape[:2])[...,None]
        Image.fromarray(b.clip(0,255).astype('uint8')).save(f'{OUT}/f_{nom}_{v}.jpg',quality=90)
if veut('fonds'):
    for n in ('bureau_a','boite','oeil','carte','nuage','micro','coffret','gros'): fond(n,f'{IMG}/{n}.jpg')
    fond('trois',f'{IMG}/trois.jpg',1500,prep=signature)
    for n in ('plein','trou','nu','vide'): fond('mur_'+n,f'{OUT}/mur_{n}.jpg',1536)
if veut('jaune'):   # mur jaune soleil et mur vert d'eau tirés du mur bleu nu
    a=np.asarray(Image.open(f'{OUT}/mur_nu.jpg').convert('RGB')).astype(float); g=a.mean(-1,keepdims=True); sol=(np.arange(a.shape[0])/a.shape[0]>.7655)[:,None]
    bleu=np.clip((a[...,2]-a[...,0]-14)/40,0,1); bleu=nd.gaussian_filter(bleu,1.2)[...,None]; lum=g/np.median(g[200:900])
    for nom,c in (('jaune',(247,205,104)),('eau',(126,196,178)),('lilas',(196,176,232))):
        o=a*(1-bleu)+np.clip(np.array(c)*lum,0,255)*bleu; Image.fromarray(o.astype('uint8')).save(f'{OUT}/_x.png'); fond('mur_'+nom,f'{OUT}/_x.png',1300)
    os.remove(f'{OUT}/_x.png')
T={ 'h1':('1 PIÈCE EN MOINS',905,'#4F2A23'),'h2':('3 CLIENTS EN PLUS',850,'#CF4A24'),
    'm1':('5 MAILS',620,'#2B6E9C'),'m2':('5 MESSAGES',760,'#2B6E9C'),
    'r1':('1 SUR 1 000',820,'#E06A45'),'r2':('1 SUR 2',760,'#E06A45'),'c3':('3 CLIENTS',880,'#FFF1DC'),'c4':('SIGNÉS',700,'#F6C44F'),
    'k1':('1 PIÈCE EN MOINS',905,'#2F7FB3'),'t1':('À TON TOUR',820,'#4F2A23'),
    'u0':('TROP VU,',700,'#FFF1DC'),'q1':('1 PIÈCE',780,'#4F2A23'),'q2':('EN MOINS',800,'#4F2A23'),'q3':('3 CLIENTS',850,'#CF4A24'),'q4':('EN PLUS',740,'#CF4A24'),
    'u':("ÇA S'USE",720,'#FFF1DC'),'pz':('PUZZLE',860,['#E06A45','#5FA873','#F6C44F','#A98FDC','#EE8FA2','#FFF1DC']),
    'n1':('1',0,'#E06A45'),'n2':('2',0,'#E06A45'),'n3':('3',0,'#E06A45') }
for k,(tx,w,c) in T.items():
    if not (veut('lettres') or k in only): continue
    f=ImageFont.truetype(f'{H}/fonts/TitanOne.ttf',100); s=200 if not w else int(100*w/(sum(f.getlength(x) for x in tx)))
    lay[k]=mot(k,tx,s,c,seed=sum(map(ord,k))); lay[k]['size']=s; print(k,s)
json.dump(lay,open(f'{OUT}/lettres.json','w'))
