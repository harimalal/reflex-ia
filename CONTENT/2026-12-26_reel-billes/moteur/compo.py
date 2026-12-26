# Assemble les images d'un plan en vidéo 1080p sans surcouche (agrandissement + détail des plaques HD + zoom lent). python compo.py brouillon|final <plan> <sortie.mp4>
import sys,os,json,subprocess,numpy as np; from PIL import Image,ImageFilter; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import montage as M
Q,nom,OUT=sys.argv[1:4]; ICI=os.path.dirname(os.path.abspath(__file__)); d=f'{ICI}/../work/img-{Q}/{nom}'
_,dur,n,off,zoom,foyer=next(p for p in M.PLANS if p[0]==nom); W,H=(1080,1920) if Q=='final' else (540,960)
up=lambda im: np.asarray(im.convert('RGB').resize((W,H),Image.LANCZOS),dtype=np.float32)
op=lambda f: Image.open(f).convert('RGB')
def flou(a,r): return np.asarray(Image.fromarray(np.clip(a,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)),dtype=np.float32)
PL=[]; cad=None; base=None
if os.path.exists(d+'/hdA.png'):
    for L in 'AB': lr=up(op(f'{d}/plaque{L}.png')); PL.append((lr,np.asarray(op(f'{d}/hd{L}.png'),dtype=np.float32)-lr))
if os.path.exists(d+'/cadre.json'):
    cad=json.load(open(d+'/cadre.json')); base=op(d+'/plaqueA.png'); rx,ry=base.size; x0,x1,y0,y1=cad; bo=(x0,ry-y1); g=14
    m=np.ones((y1-y0,x1-x0),np.float32); r=np.linspace(0,1,g)
    if x0>0: m[:,:g]*=r
    if x1<rx: m[:,-g:]*=r[::-1]
    if y1<ry: m[:g]*=r[:,None]
    if y0>0: m[-g:]*=r[::-1][:,None]
    masque=Image.fromarray((m*255).astype(np.uint8))
def image(f):
    while not os.path.exists(f'{d}/{f:04d}.png'): f-=1
    im=op(f'{d}/{f:04d}.png')
    if cad: b=base.copy(); b.paste(im,bo,masque); im=b
    a=up(im); reste=1.0
    for lr,det in PL:   # là où l'image n'a pas bougé par rapport à la plaque, on lui rend le détail haute définition
        e=flou(np.abs(a-lr).max(2)*6,3)/6; w=np.clip(1-(e-2.5)/4,0,1)[...,None]*reste; a=a*(1-w)+(lr+det)*w; reste=reste*(1-w)   # (et sa teinte exacte : pas de couture au bord du cadre)
    if Q=='final':   # accentuation légère des seules zones agrandies
        a=a+.45*(a-np.asarray(Image.fromarray(np.clip(a,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1)),dtype=np.float32))*(reste if isinstance(reste,np.ndarray) else 1.0)
    return Image.fromarray(np.clip(a+.5,0,255).astype(np.uint8))
N=round(M.DEB[nom]*30+dur*30)-round(M.DEB[nom]*30)
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','11' if Q=='final' else '20','-pix_fmt','yuv444p' if Q=='final' else 'yuv420p',OUT],stdin=subprocess.PIPE)
cache=(-1,None)
for i in range(N):
    f=max(0,min(n-1,i-round(off*30)))
    if cache[0]!=f: cache=(f,image(f))
    k=i/max(1,N-1); z=zoom[0]+(zoom[1]-zoom[0])*k; im=cache[1]
    if z>1.0001: w,h=W/z,H/z; x,y=(W-w)*foyer[0],(H-h)*foyer[1]; im=im.transform((W,H),Image.AFFINE,(1/z,0,x,0,1/z,y),Image.BICUBIC)
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait(); print(nom,N,'images',OUT)
