# Assemblage : plans (compo.py) + couverture en première image + surcouche + son. python final.py <dossier des plans> <mix.wav> <sortie.mp4> [L H] [couverture.png]
import sys,os,json,subprocess,numpy as np; from PIL import Image; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import montage as M
P,WAV,OUT=sys.argv[1:4]; W,H=(int(sys.argv[4]),int(sys.argv[5])) if len(sys.argv)>5 else (1080,1920); COUV=sys.argv[6] if len(sys.argv)>6 else None; ICI=os.path.dirname(os.path.abspath(__file__)); O=ICI+'/../work/surcouche'
L=json.load(open(O+'/liste.json')); k=H/1920
for i,x in enumerate(L):
    im=Image.open(f'{O}/{i}.png').convert('RGBA').resize((W,H),Image.LANCZOS) if k!=1 else Image.open(f'{O}/{i}.png').convert('RGBA'); b=im.getbbox(); a=np.asarray(im.crop(b),np.float32); x['b'],x['c'],x['a']=b,a[...,:3],a[...,3:]/255
cou=np.asarray(Image.open(COUV).convert('RGB').resize((W,H),Image.LANCZOS)) if COUV else None
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-i',WAV,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow' if k==1 else 'veryfast','-crf','16' if k==1 else '23','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT],stdin=subprocess.PIPE)
n=0
for p in M.PLANS:
    r=subprocess.Popen(['ffmpeg','-loglevel','error','-i',f'{P}/{p[0]}.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    while True:
        d=r.stdout.read(W*H*3)
        if len(d)<W*H*3: break
        im=np.frombuffer(d,np.uint8).reshape(H,W,3).copy(); t=n/30
        if cou is not None and t<.30: im=cou
        else:
            for x in L:
                if x['debut']<=t<x['fin']:
                    u=min(1,(t-x['debut']+1/30)/.13); e=1-(1-u)**3; dy=round((1-e)*22*k); x0,y0,x1,y1=x['b']; y0+=dy; y1+=dy; z=im[y0:y1,x0:x1].astype(np.float32); al=x['a']*e; im[y0:y1,x0:x1]=(z*(1-al)+x['c']*al+.5).astype(np.uint8)
        ff.stdin.write(im.tobytes()); n+=1
    r.wait()
ff.stdin.close(); ff.wait(); print(OUT,n,'images',round(n/30,2),'s')
