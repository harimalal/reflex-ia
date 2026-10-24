import cv2, numpy as np, json, sys, os
ASP=os.environ.get('ASP','34'); A=0.75 if ASP=='34' else 0.8; OH=1440 if ASP=='34' else 1350
import importlib
S=importlib.import_module(os.environ.get('CFG','cfg')).S
K=int(os.environ.get('K','4')); SUF=os.environ.get('SUF','edsr4')
def clean(n):
    c=S[n]; img=cv2.imread(f'up/s{n}_{SUF}.png'); H,W=img.shape[:2]
    dx,dy=c['dx'],c['dy']
    R=lambda r:(int((r[0]+dx)*K),int((r[1]+dy)*K),int((r[2]+dx)*K),int((r[3]+dy)*K))
    # 0) coins arrondis de la planche : on les comble avec le fond voisin
    cb=int(16*K); corners=[(0,0),(W-cb,0),(0,H-cb),(W-cb,H-cb)] if c.get('corners',True) else []
    gap=(img.min(axis=2)>=244).astype(np.uint8)
    cm=np.zeros((H,W),np.uint8)
    for (x0,y0) in corners: cm[y0:y0+cb,x0:x0+cb]=gap[y0:y0+cb,x0:x0+cb]
    cm=cv2.dilate(cm,np.ones((3*K//2,3*K//2),np.uint8))*255
    img=cv2.inpaint(img,cm,4,cv2.INPAINT_TELEA)
    # 0b) zones « top_only » : le fond est prolongé vers le bas depuis la ligne située au-dessus (évite d'étaler l'ombre d'un objet voisin)
    for r in c.get('vcopy',[]):
        x0,y0,x1,y1=R(r)
        ref=img[y0-3*K:y0-K, x0:x1].astype(np.float32).mean(axis=0)
        ref=cv2.GaussianBlur(ref[None,:,:],(0,0),sigmaX=40*K/4)[0]
        band=np.repeat(ref[None,:,:],y1-y0,axis=0)
        m=np.zeros((H,W),np.float32); m[y0:y1,x0:x1]=1; m=cv2.GaussianBlur(m,(0,0),4)[y0:y1,x0:x1]
        img[y0:y1,x0:x1]=(img[y0:y1,x0:x1]*(1-m[...,None])+band*m[...,None]).astype(np.uint8)
    # 1) texte sur fond : inpainting basse résolution
    mask=np.zeros((H,W),np.uint8)
    for r in c['bg']:
        x0,y0,x1,y1=R(r); mask[max(y0,0):y1,max(x0,0):x1]=255
    if mask.any():
        small=cv2.resize(img,(W//8,H//8),interpolation=cv2.INTER_AREA); ms=cv2.resize(mask,(W//8,H//8),interpolation=cv2.INTER_NEAREST)
        fill=cv2.inpaint(small,ms,6,cv2.INPAINT_TELEA)
        fill=cv2.GaussianBlur(cv2.resize(fill,(W,H),interpolation=cv2.INTER_CUBIC),(0,0),6)
        soft=cv2.GaussianBlur(mask,(0,0),5).astype(np.float32)/255
        img=(img*(1-soft[...,None])+fill*soft[...,None]).astype(np.uint8)
    # 2) texte sur aplat : couleur échantillonnée
    for f in c['flat']:
        x0,y0,x1,y1=R(f['rect']); rx0,ry0,rx1,ry1=R(f['ref'])
        col=np.median(img[ry0:ry1,rx0:rx1].reshape(-1,3),axis=0)
        m=np.zeros((H,W),np.float32); m[y0:y1,x0:x1]=1; m=cv2.GaussianBlur(m,(0,0),2.5)
        img=(img*(1-m[...,None])+col*m[...,None]).astype(np.uint8)
    # 3) liseré de bord (bordure claire de la planche, pixels de remplissage) : on prolonge la colonne intérieure
    l,r,t,b=c.get('edge',(5,9,3,6))
    if l: img[:, :l*K]=img[:, l*K+10:l*K+11]
    if r: img[:, W-r*K:]=img[:, W-r*K-11:W-r*K-10]
    if t: img[:t*K]=img[t*K:t*K+1]
    if b: img[H-b*K:]=img[H-b*K-1:H-b*K]
    Wn=int(round(H*A/K))*K; pl=(Wn-W)//2; pr=Wn-W-pl
    if pl>0: img=cv2.copyMakeBorder(img,0,0,pl,pr,cv2.BORDER_REPLICATE)
    elif pl<0: img=img[:, -pl:W+pl]
    cv2.imwrite(f'plates/p{n}_{ASP}.png',img)
    return Wn,H,pl/K
def snap(n,items):
    g=cv2.imread(f'src/s{n}.png',0).astype(np.float32); h,w=g.shape; out=[]
    for it in items:
        x0=int(max(it['x']-2,0)); x1=int(min(it['x']+it['w']+2,w)); y0=int(max(it['yc']-9,0)); y1=int(min(it['yc']+9,h))
        reg=g[y0:y1,x0:x1]
        if reg.size==0: out.append(it); continue
        bg=np.median(reg); m=np.abs(reg-bg)>55
        if m.sum()>=25:
            ys=np.nonzero(m)[0]; it=dict(it,yc=float(y0+ys.mean()+0.5))
        out.append(it)
    return out
def html(n,W,H,pad):
    c=S[n]; s=1080/(W/K); dx,dy=c['dx']+pad,c['dy']
    c=dict(c,items=snap(n,c['items']))   # snap lit la source (repère local sans décalage)
    items=[dict(t=i['t'],x=(i['x']+dx)*s,yc=(i['yc']+dy)*s,w=i['w']*s,wt=i['wt'],col=i['col'],al=i['al']) for i in c['items']]
    px,py,pw,ph=c['pill']; pill=dict(x=(px+dx)*s,y=(py+dy)*s,w=pw*s,h=ph*s)
    chip=None
    if c.get('chip'): cx,cy,cw,ch=c['chip'][:4]; chip=dict(x=(cx+dx)*s,y=(cy+dy)*s,w=cw*s,h=ch*s,t=c['chip'][4])
    dark=' dk' if n==8 else ''
    return f'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0;padding:0}}body{{background:#ccc}}
.s{{position:relative;width:1080px;height:{OH}px;overflow:hidden;font-family:'Inter Display','Inter','Helvetica Neue',Arial,sans-serif}}
.s>img{{position:absolute;left:0;top:0;width:1080px;height:auto}}
.a{{position:absolute;white-space:nowrap;line-height:1}}
.pill{{position:absolute;background:#fff;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#0b0b14;box-shadow:0 5px 16px rgba(20,20,60,.08);white-space:nowrap}}
.pill i{{display:inline-block;width:.53em;height:.53em;border-radius:50%;background:#e5383b;margin:0 .12em .1em}}
.chip{{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:14px;background:rgba(255,255,255,.78);color:#0b0b14;font-weight:700;box-shadow:0 4px 14px rgba(20,20,60,.06)}}
.dk .chip{{background:rgba(255,255,255,.04);border:2px solid rgba(255,255,255,.35);color:#fff;box-shadow:none}}
.hl{{padding:0 .14em;color:inherit}}
.hlbox{{position:absolute;background:rgba(255,217,59,.58);border-radius:.2em .34em .24em .38em;z-index:1}}
.dk .hlbox{{background:#FFD93B}}
.a{{z-index:2}}.dk .hl{{color:#0b0b14}}
</style></head><body><div class="s{dark}"><img src="plates/p{n}_{ASP}.png" alt=""></div>
<script>
var S={s},ITEMS={json.dumps(items,ensure_ascii=False)},PILL={json.dumps(pill)},CHIP={json.dumps(chip)};
var root=document.querySelector('.s');
var p=document.createElement('div');p.className='pill';p.style.cssText='left:'+PILL.x+'px;top:'+PILL.y+'px;width:'+PILL.w+'px;height:'+PILL.h+'px;font-size:'+(PILL.h*.5)+'px';p.innerHTML='REFLEX<i></i>IA';root.appendChild(p);
if(CHIP){{var ch=document.createElement('div');ch.className='chip';ch.style.cssText='left:'+CHIP.x+'px;top:'+CHIP.y+'px;width:'+CHIP.w+'px;height:'+CHIP.h+'px;font-size:'+(CHIP.h*.56)+'px';ch.textContent=CHIP.t;root.appendChild(ch);}}
ITEMS.forEach(function(it){{var e=document.createElement('div');e.className='a';e.innerHTML=it.t;e.style.fontWeight=it.wt;e.style.color=it.col;e.style.fontSize='100px';root.appendChild(e);
 var w=e.getBoundingClientRect().width,fs=100*it.w/w;e.style.fontSize=fs+'px';var ww=e.getBoundingClientRect().width;
 e.style.top=(it.yc-.6*fs)+'px';e.style.left=(it.al=='c'?it.x-ww/2:it.x)+'px';
 var sp=e.querySelector('.hl');if(sp){{var r=sp.getBoundingClientRect(),rr=root.getBoundingClientRect(),b=document.createElement('div');b.className='hlbox';b.style.left=(r.left-rr.left)+'px';b.style.width=r.width+'px';b.style.fontSize=fs+'px';b.style.top=(it.yc-.58*fs)+'px';b.style.height=(1.16*fs)+'px';root.insertBefore(b,e);}}}});
document.fonts.ready.then(function(){{window.__ok=1}});
</script></body></html>'''
if __name__=='__main__':
    for n in map(int,sys.argv[1:]):
        W,H,pad=clean(n); open(f'slide{n}_{ASP}.html','w').write(html(n,W,H,pad)); print(n,'ok',W,H,pad)
