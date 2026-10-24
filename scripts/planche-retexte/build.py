import cv2, numpy as np, json, sys
from cfg import S
K=4
def clean(n):
    c=S[n]; img=cv2.imread(f'up2/s{n}_edsr4.png'); H,W=img.shape[:2]
    dx,dy=c['dx'],c['dy']
    R=lambda r:(int((r[0]+dx)*K),int((r[1]+dy)*K),int((r[2]+dx)*K),int((r[3]+dy)*K))
    # 0) coins arrondis de la planche : on les comble avec le fond voisin
    cb=int(16*K); corners=[(0,0)]+([(W-cb,0)] )+([(0,H-cb),(W-cb,H-cb)] if c['row']==2 else [])
    gap=(img.min(axis=2)>=244).astype(np.uint8)
    cm=np.zeros((H,W),np.uint8)
    for (x0,y0) in corners: cm[y0:y0+cb,x0:x0+cb]=gap[y0:y0+cb,x0:x0+cb]
    cm=cv2.dilate(cm,np.ones((3*K//2,3*K//2),np.uint8))*255
    img=cv2.inpaint(img,cm,4,cv2.INPAINT_TELEA)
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
    l,r,t,b=(7,7,3,0) if c['row']==1 else (3,3,3,3)
    if l: img[:, :l*K]=img[:, l*K:l*K+1]
    if r: img[:, W-r*K:]=img[:, W-r*K-1:W-r*K]
    if t: img[:t*K]=img[t*K:t*K+1]
    if b: img[H-b*K:]=img[H-b*K-1:H-b*K]
    cv2.imwrite(f'plates/p{n}.png',img)
    return W,H
def html(n,W,H):
    c=S[n]; s=1080/(W/K); dx,dy=c['dx'],c['dy']
    items=[dict(t=i['t'],x=(i['x']+dx)*s,yc=(i['yc']+dy)*s,w=i['w']*s,wt=i['wt'],col=i['col'],al=i['al']) for i in c['items']]
    px,py,pw,ph=c['pill']; pill=dict(x=(px+dx)*s,y=(py+dy)*s,w=pw*s,h=ph*s)
    dark=' dk' if n==8 else ''
    return f'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0;padding:0}}body{{background:#ccc}}
.s{{position:relative;width:1080px;height:1440px;overflow:hidden;font-family:'Inter Display','Inter','Helvetica Neue',Arial,sans-serif}}
.s>img{{position:absolute;left:0;top:0;width:1080px;height:auto}}
.a{{position:absolute;white-space:nowrap;line-height:1}}
.pill{{position:absolute;background:#fff;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#0b0b14;box-shadow:0 5px 16px rgba(20,20,60,.08);white-space:nowrap}}
.pill i{{display:inline-block;width:.53em;height:.53em;border-radius:50%;background:#e5383b;margin:0 .12em .1em}}
.hl{{background:#FFD93B;border-radius:.2em .34em .24em .38em;padding:.1em .14em .02em;color:#0b0b14;-webkit-box-decoration-break:clone;box-decoration-break:clone}}
</style></head><body><div class="s{dark}"><img src="plates/p{n}.png" alt=""></div>
<script>
var S={s},ITEMS={json.dumps(items,ensure_ascii=False)},PILL={json.dumps(pill)};
var root=document.querySelector('.s');
var p=document.createElement('div');p.className='pill';p.style.cssText='left:'+PILL.x+'px;top:'+PILL.y+'px;width:'+PILL.w+'px;height:'+PILL.h+'px;font-size:'+(PILL.h*.5)+'px';p.innerHTML='REFLEX<i></i>IA';root.appendChild(p);
ITEMS.forEach(function(it){{var e=document.createElement('div');e.className='a';e.innerHTML=it.t;e.style.fontWeight=it.wt;e.style.color=it.col;e.style.fontSize='100px';root.appendChild(e);
 var w=e.getBoundingClientRect().width,fs=100*it.w/w;e.style.fontSize=fs+'px';var ww=e.getBoundingClientRect().width;
 e.style.top=(it.yc-.6*fs)+'px';e.style.left=(it.al=='c'?it.x-ww/2:it.x)+'px';}});
document.fonts.ready.then(function(){{window.__ok=1}});
</script></body></html>'''
if __name__=='__main__':
    for n in map(int,sys.argv[1:]):
        W,H=clean(n); open(f'slide{n}.html','w').write(html(n,W,H)); print(n,'ok',W,H)
