import sys,os
from PIL import Image,ImageDraw,ImageFont
d,o,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); items=[a.split('|') for a in sys.argv[5:]]
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../video/fonts/Baloo800.ttf'); f=ImageFont.truetype(F,34); f2=ImageFont.truetype(F,25)
h=w*16//9; bd=92; r=-(-len(items)//cols); g=26; S=Image.new('RGB',(cols*(w+g)+g,r*(h+bd+g)+g),'#FFF8EA'); D=ImageDraw.Draw(S)
for i,(n,t,s) in enumerate(items):
    x,y=g+i%cols*(w+g),g+i//cols*(h+bd+g); S.paste(Image.open(f'{d}/{float(t):05.2f}.png').convert('RGB').resize((w,h),Image.LANCZOS),(x,y+bd))
    D.text((x,y),f'{n}',font=f,fill='#B5431F'); D.text((x+f.getlength(n)+20,y),f'{float(t):.1f} s',font=f,fill='#4A2A24'); D.text((x,y+44),s,font=f2,fill='#4A2A24')
S.save(o); print(S.size)
