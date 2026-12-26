# toutes.py sortie a b : chaque image du brouillon 30 i/s
import sys
from PIL import Image,ImageDraw
o,a,b=sys.argv[1],int(float(sys.argv[2])*30),int(float(sys.argv[3])*30);n=b-a;C=int(sys.argv[4]);w=int(sys.argv[5]);h=w*16//9;W=Image.new('RGB',(C*(w+3),-(-n//C)*(h+3)),(60,60,60));d=ImageDraw.Draw(W)
for k in range(n):
    x=(k%C)*(w+3);y=(k//C)*(h+3);W.paste(Image.open(f'/tmp/n39-f/{a+k:05d}.jpg').resize((w,h),Image.LANCZOS),(x,y))
    if k%5==0:d.rectangle((x,y,x+34,y+11),fill='black');d.text((x+2,y),f'{(a+k)/30:.2f}',fill='white')
W.save(o)
