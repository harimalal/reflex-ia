import sys, glob
from PIL import Image, ImageDraw, ImageFont
def font(sz,b=True): return ImageFont.truetype('/usr/share/fonts/opentype/inter/'+('Inter-Black.otf' if b else 'Inter-Medium.otf'),sz)
CAP=[l.rstrip('\n').split('|') for l in open('legendes.txt',encoding='utf-8') if l.strip()]
F=sorted(glob.glob('fr/*.png'))
assert len(F)==len(CAP),(len(F),len(CAP))
C=6;TW=300;TH=int(TW*16/9);G=26;CH=104;n=len(F);rows=(n+C-1)//C
W=C*TW+(C+1)*G;H=250+rows*(TH+CH+30)+30
im=Image.new('RGB',(W,H),'#F3F6FB');d=ImageDraw.Draw(im)
d.text((40,20),'v4',font=font(170),fill='#0E1220')
d.text((300,52),'Tier list v4 : hook direct, mise en scène par rang, CTA doré',font=font(50),fill='#0E1220')
d.text((302,128),'Minutage estimé (pas encore de voix) · ≈ 51 s à 2,6 mots/s, ≈ 48 s au débit réel de Sadachbia · charte C',font=font(26,False),fill='#5A6275')
for i,(f,(a,b)) in enumerate(zip(F,CAP)):
    r,c=divmod(i,C);x=G+c*(TW+G);y=250+r*(TH+CH+30)
    im.paste(Image.open(f).resize((TW,TH),Image.LANCZOS),(x,y));d.rectangle((x,y,x+TW-1,y+TH-1),outline='#C8D2E4',width=2)
    t=float(f.split('/t')[-1][:-4])
    d.text((x,y+TH+8),f'26W.{i+1} · {t:.1f} s',font=font(27),fill='#0E1220')
    d.text((x,y+TH+44),a[:33],font=font(19,False),fill='#0E1220');d.text((x,y+TH+72),b[:33],font=font(19,False),fill='#5A7FB8')
im.save(sys.argv[1]);print(im.size)
