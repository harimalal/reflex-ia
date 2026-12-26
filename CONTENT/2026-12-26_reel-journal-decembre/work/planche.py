import glob
from PIL import Image,ImageDraw,ImageFont
D='/home/user/reflex-ia/CONTENT/2026-12-26_reel-journal-decembre/'
fs=sorted(glob.glob(D+'work/cles/*.png'))
nom=['Hook : la une se fait taper','La dernière te rend tes mains','N°4 : la loupe sur deux boîtes','N°4 : l’annonce sort de la page','N°3 : les ciseaux suivent le patron','N°3 : le patron devient objet','N°2 : le plan se déplie','N°2 : le téléphone entre vous','N°1 : les touches s’envolent','N°1 : la voix devient lettre','Chute : « Tu parles ! »','CTA : le coupon-réponse']
w,h,g,b=540,960,28,64;C=4
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',21)
W=Image.new('RGB',(C*(w+g)+g,3*(h+b+g)+g),(236,236,232));d=ImageDraw.Draw(W)
for i,p in enumerate(fs):
    x=g+(i%C)*(w+g);y=g+(i//C)*(h+b+g);t=float(p.split('/t')[-1][:-4])
    W.paste(Image.open(p).convert('RGB').resize((w,h),Image.LANCZOS),(x,y+b-8));d.text((x,y+4),f'{i+1:02d} · {t:04.1f} s'.replace('.',','),fill=(200,80,40),font=f);d.text((x,y+29),nom[i],fill=(30,26,23),font=f)
W.save(D+'planche/planche-v1.png');print(W.size)
