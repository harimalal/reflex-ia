"""Dessin final sans SVG : base raster agrandie 2x + texture sur le polo + R couronné. POLICE=<CinzelDecorative 700 .woff2> python3 dessin.py v8/h1-base.png"""
import sys,os,cv2,numpy as np,base64,subprocess,json,tempfile,re
src=sys.argv[1];racine=src.replace('-base.png','')
im=cv2.imread(src);im=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4)
im=cv2.addWeighted(im,1.35,cv2.GaussianBlur(im,(0,0),1.4),-.35,0);H,W=im.shape[:2]
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
polo=((hsv[...,0]>=98)&(hsv[...,0]<=128)&(hsv[...,1]>=70)&(hsv[...,2]>=25)).astype(np.uint8)*255
polo=cv2.morphologyEx(polo,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));polo=cv2.GaussianBlur(polo,(0,0),.8)
def uri(a):return 'data:image/png;base64,'+base64.b64encode(cv2.imencode('.png',a)[1].tobytes()).decode()
# motifs et blason repris de style.py, sans sa partie SVG
code=open('style.py').read();code=code[:code.index('def hsv(h)')]
g={};exec(code,g)
def recolore(c):
    if not c:return im
    h,s,v=c;t=hsv.copy().astype(np.float32);t[...,0]=h*180;t[...,1]=s*255;t[...,2]=np.clip(t[...,2]*v/.36,0,255)
    n=cv2.cvtColor(t.astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32);a=(polo/255.)[...,None]
    return (n*a+im*(1-a)).astype(np.uint8)
pages=[]
for nom,c in (('pique',None),('rayures',(.96,.70,.46)),('chevrons',(.43,.55,.40)),('losanges',(.62,.20,.20))):
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><defs>{g["motif"](nom)}<mask id="p" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}"><image href="{uri(polo)}" width="{W}" height="{H}"/></mask></defs>'
         f'<image href="{uri(recolore(c))}" width="{W}" height="{H}"/><g mask="url(#p)"><rect width="{W}" height="{H}" fill="url(#m)" transform="scale(1)"/></g>'
         f'<g transform="translate({W*.67:.0f},{H*.685:.0f}) scale({W/2688:.3f}) translate(-1800,-2420)">{g["blason"](1800,2420)}</g></svg>')
    f=tempfile.mktemp(suffix='.svg');open(f,'w').write(svg);pages.append([f,f'{racine}-{nom}.png'])
js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:%d,height:%d}});for(const [s,d] of %s){await p.goto('file://'+s);await p.screenshot({path:d})}await b.close()})()"""%(W,H,json.dumps(pages))
subprocess.run(['node','-e',js],check=True);print(W,H,len(pages),'images')
