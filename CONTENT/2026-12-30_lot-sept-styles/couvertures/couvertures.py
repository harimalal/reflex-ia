"""Couvertures : l'image d'accroche du film, descendue dans le carré central, et l'avatar en bas à droite.
python3 couvertures.py <dossier des images cv-NN.png (rendre.cjs … couverture)>"""
import sys,os
from PIL import Image,ImageFilter
import numpy as np
D=os.path.dirname(os.path.abspath(__file__));S=sys.argv[1]
def une(n,dy,larg=600,x=500,bas=190):
    a=Image.open(f'{S}/cv-{n}.png').convert('RGB');W,H=a.size;o=Image.new('RGB',(W,H))
    if n==101:  # cahier : on garde les lignes, décalage d'un nombre entier de lignes
        g=np.asarray(a.convert('L')).astype(int)[1300:1900,900:1000].mean(1);l=[i for i in range(1,599) if g[i]<g.mean()-3 and g[i]<=g[i-1] and g[i]<g[i+1]];pas=(l[-1]-l[0])/(len(l)-1);dy=round(round(dy/pas)*pas)
        o.paste(a.crop((0,H-dy-round(pas*2)+0,W,H)).crop((0,0,W,dy)),(0,0));k=round(H/pas);o.paste(a,(0,dy))
        y0=round(((H-dy-round(pas*2))%pas));print('pas',pas,'raccord',y0)
        base=a.crop((0,1300,W,1300+round(pas*round(500/pas))));ph=1300%pas  # bande vide, même phase
        d0=round(ph-(0%pas));
        y=dy-base.height
        o.paste(base.crop((0,0,W,base.height)),(0,dy-base.height+round((1300+base.height-0)%pas)*0))
        o.paste(a,(0,dy))
    else:
        o.paste(a.crop((0,0,W,30)).resize((W,dy)),(0,0));o.paste(a,(0,dy))
    av=Image.open(f'{D}/avatars/{n}.png').convert('RGBA');av=av.resize((larg,round(larg*av.height/av.width)),Image.LANCZOS)
    p=(x,H-av.height+bas);om=Image.new('RGBA',(W,H),(0,0,0,0));om.paste((40,34,80,85),(p[0],p[1]+20),av.split()[3]);om=om.filter(ImageFilter.GaussianBlur(20))
    o=o.convert('RGBA');o.alpha_composite(om);t=Image.new('RGBA',(W,H),(0,0,0,0));t.paste(av,p);o.alpha_composite(t);o.convert('RGB').save(f'{D}/couverture-{n}.png')
for n,dy in {97:330,98:300,99:300,100:310,101:280,102:310,103:225}.items(): une(n,dy)
