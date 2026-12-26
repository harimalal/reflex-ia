import glob
from PIL import Image,ImageDraw,ImageFont
fs=sorted(glob.glob('work/v/*.png'));w,h,g,b=400,711,18,34;C=6;f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
W=Image.new('RGB',(C*(w+g)+g,-(-len(fs)//C)*(h+b+g)+g),(236,236,232));d=ImageDraw.Draw(W)
for i,p in enumerate(fs):
    x=g+(i%C)*(w+g);y=g+(i//C)*(h+b+g);W.paste(Image.open(p).convert('RGB').resize((w,h),Image.LANCZOS),(x,y+b-4));d.text((x,y+2),f"{i+1:02d} · {float(p.split('_')[-1][:-4]):.1f} s".replace('.',','),fill=(200,80,40),font=f)
W.save('planche/planche-video-39.png');print(len(fs))
