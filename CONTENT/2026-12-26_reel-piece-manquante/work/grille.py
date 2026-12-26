import sys,glob
from PIL import Image,ImageDraw,ImageFont
d,o,n=sys.argv[1],sys.argv[2],int(sys.argv[3]); w=int(sys.argv[4]) if len(sys.argv)>4 else 420
fs=sorted(glob.glob(d+'/*.png')); h=w*16//9; r=-(-len(fs)//n); s=Image.new('RGB',(n*(w+12),r*(h+12)),'white')
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
for i,p in enumerate(fs):
    im=Image.open(p).convert('RGB').resize((w,h)); ImageDraw.Draw(im).text((8,6),p.split('/')[-1][:-4],font=f,fill='black'); s.paste(im,(i%n*(w+12),i//n*(h+12)))
s.save(o,quality=90)
