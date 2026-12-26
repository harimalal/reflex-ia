import json,numpy as np
from PIL import Image,ImageFilter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import DecomposingRecordingPen
import os;H=os.path.dirname(os.path.abspath(__file__));V=H+'/../video'
if not os.path.exists(V+'/fonts/FrBlack.woff2'):
    for n,ax in {'FrBlack':dict(opsz=144,wght=900,SOFT=0,WONK=0),'FrBody':dict(opsz=14,wght=430,SOFT=0,WONK=0),'FrBold':dict(opsz=36,wght=700,SOFT=0,WONK=0)}.items():
        f=TTFont(V+'/fonts/fraunces.woff2'); g=instancer.instantiateVariableFont(f,ax,overlap=instancer.OverlapMode.REMOVE)
        g.flavor='woff2'; g.save(f'{V}/fonts/{n}.woff2')
f=TTFont(V+'/fonts/FrBlack.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();U=f['head'].unitsPerEm
out={}
for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789ÉÈÀÊ?!.,€:'’·–×= +":
    n=cm.get(ord(c))
    if not n: print('manque',c);continue
    p=DecomposingRecordingPen(gs);gs[n].draw(p);r=[]
    from fontTools.pens.basePen import decomposeQuadraticSegment as dq
    v=[]
    for op,a in p.value:
        if op=='qCurveTo': v+=[('qCurveTo',b) for b in dq(a)]
        else: v.append((op,a))
    for op,a in v: r.append([op[0] if op!='closePath' else 'Z',[ [round(x/U,4),round(y/U,4)] for x,y in a]])
    out[c]={'w':round(gs[n].width/U,4),'c':r}
# le 3 à sommet plat de Fraunces se lit 5 en relief : 3 rond pris dans Noto Serif Display
N=instancer.instantiateVariableFont(TTFont(H+'/../../2026-12-26_reel-journal-decembre/video/fonts/noto-serif-display-latin-standard-normal.woff2'),dict(wght=900,wdth=100),overlap=instancer.OverlapMode.REMOVE)
ng=N.getGlyphSet();nn=N.getBestCmap()[ord('3')];p=DecomposingRecordingPen(ng);ng[nn].draw(p);r=[];nu=N['head'].unitsPerEm
from fontTools.pens.boundsPen import BoundsPen
bp=BoundsPen(ng);ng[nn].draw(bp);b=bp.bounds;bq=BoundsPen(gs);gs[cm[ord('9')]].draw(bq);k=(bq.bounds[3]-bq.bounds[1])/U/((b[3]-b[1])/nu);dy=bq.bounds[1]/U-b[1]/nu*k
for op,a in p.value:
    for o,z in ([('q',b) for b in dq(a)] if op=='qCurveTo' else [(op[0] if op!='closePath' else 'Z',a)]): r.append([o,[[round(x/nu*k,4),round(y/nu*k+dy,4)] for x,y in z]])
out['3']={'w':round(ng[nn].width/nu*k,4),'c':r}
json.dump(out,open(V+'/glyphs.json','w'),separators=(',',':'));print(f['OS/2'].sCapHeight/U)
def key(src,dst,ch,ext):
    im=np.asarray(Image.open(f'{H}/img/{src}.jpg').convert('RGB')).astype(float)/255
    k=im[...,ch];o=[i for i in range(3) if i!=ch];m=np.maximum(im[...,o[0]],im[...,o[1]])
    d=k-m; a=1-np.clip((d-.10)/.42,0,1)
    rgb=im.copy(); rgb[...,ch]=np.minimum(k,m+(.16*np.clip((.3-m)/.12,0,1) if src=='surligneur' else 0))
    A=Image.fromarray((a*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
    a=np.asarray(A)/255.; a=np.clip((a-.15)/.8,0,1)
    x=np.dstack([rgb,a]); 
    if ext: s=x[:,-ext-6:-6]; x=np.hstack([x[:,:-6]]+[s[:,::-1],s]*9)
    # remplit la couleur sous les bords transparents
    im=Image.fromarray((x*255).clip(0,255).astype('uint8'),'RGBA'); c=im.convert('RGB'); 
    al=np.asarray(im)[...,3]; ys,xs=np.where(al>128)
    if src=='doigt': i=ys.argmax()
    else: i=(ys*1.0-xs*1.0).argmax()
    print(dst,im.size,'pointe',xs[i],ys[i]); im.save(f'{V}/tex/{dst}.png'); return
key('stylo','stylo',1,60);key('surligneur','surligneur',2,60);key('doigt','doigt',1,0)
bg=Image.new('RGB',(2100,900),(238,238,230));x=0
for n in('stylo','surligneur','doigt'):
    i=Image.open(f'{V}/tex/{n}.png');i.thumbnail((690,890));bg.paste(i,(x,0),i);x+=700
bg.save('/tmp/h.jpg')
