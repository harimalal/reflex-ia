# bande.py sortie.png a b pas : images du brouillon
import sys,glob
from PIL import Image
o,a,b,p=sys.argv[1],*map(float,sys.argv[2:5]);src=sys.argv[5] if len(sys.argv)>5 else '/tmp/n39-b';fps=float(sys.argv[6]) if len(sys.argv)>6 else 12
L=[];t=a
while t<=b+1e-6:L.append(round(t*fps));t+=p
w=236;h=420;C=8;R=-(-len(L)//C);W=Image.new('RGB',(C*(w+5),R*(h+5)),(70,70,70))
for i,k in enumerate(L):
    try:W.paste(Image.open(f'{src}/{k:05d}.jpg').resize((w,h),Image.LANCZOS),((i%C)*(w+5),(i//C)*(h+5)))
    except FileNotFoundError:pass
W.save(o)
