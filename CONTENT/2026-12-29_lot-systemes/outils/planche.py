"""Planche d'un film avec présentateur et sous-titres. python3 outils/planche.py 61-mails sortie.jpg 0.8 3 … ; ne rend pas la vidéo."""
import json,os,subprocess as sp,sys,tempfile
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));R=D+'/../../.claude/skills';f,sortie,*ts=sys.argv[1:];ts=[float(t) for t in ts];T=tempfile.mkdtemp()
sp.run(['node',R+'/video-libre/rendre.cjs',f,'planche',T+'/p.jpg','--t',*map(str,ts),'--col',str(len(ts)),'--l','1080'],cwd=D,check=True,stdout=sp.DEVNULL,stderr=sp.DEVNULL)
Image.MAX_IMAGE_PIXELS=None;p=Image.open(T+'/p.jpg');w=p.width//len(ts)
j=[(ts[i]+ts[i+1])/2 for i in range(len(ts)-1)]+[ts[-1]+.3];a=0;L=''
for i in range(len(ts)):
    x=i*w+(w-1080)//2;p.crop((x,8,x+1080,1928)).save(f'{T}/{i}.png');L+=f"file '{T}/{i}.png'\nduration {j[i]-a:.3f}\n";a=j[i]
open(T+'/l.txt','w').write(L+f"file '{T}/{i}.png'\n")
sp.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',T+'/l.txt','-vf','fps=30,format=yuv420p','-crf','14',T+'/f.mp4'],check=True)
sp.run([sys.executable,D+'/outils/presente.py',f],check=True)
d=json.load(open(f'{D}/{f}/travail.json'));d['fond']=T+'/f.mp4';d['voix']=f'{D}/{f}/tex/voix.wav';json.dump(d,open(T+'/t.json','w'))
sp.run([sys.executable,R+'/presentateur-reflexia/scripts/presentateur.py',T+'/t.json',T+'/v','--images',*map(str,ts)],check=True,stdout=sp.DEVNULL)
c=(len(ts)+1)//2;l=400;h=711;O=Image.new('RGB',(c*(l+16)+16,2*(h+16)+16),'white')
for i in range(len(ts)): O.paste(Image.open(f'{T}/v/v{i}.png').convert('RGB').resize((l,h)),(16+i%c*(l+16),16+i//c*(h+16)))
O.save(sortie,quality=90);print(sortie);__import__("shutil").rmtree(T,ignore_errors=True)
