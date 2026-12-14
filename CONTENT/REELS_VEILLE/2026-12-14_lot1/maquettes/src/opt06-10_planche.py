from PIL import Image, ImageDraw, ImageFont
import os
D=os.path.dirname(os.path.abspath(__file__)); O=os.path.dirname(D)
F='/usr/share/fonts/truetype/inter/' 
def font(w,s):
    import glob
    c=[p for p in glob.glob('/usr/share/fonts/**/Inter*%s*.ttf'%w,recursive=True)+glob.glob('/usr/share/fonts/**/Inter*%s*.otf'%w,recursive=True)]
    return ImageFont.truetype(c[0],s) if c else ImageFont.load_default()
OPT={6:('Bleu nuit + verre dépoli + accent lime','n°22 · Notion + Claude, ton second cerveau'),
7:('Violet-noir + corail, titre-promesse fixe en capitales','n°23 · Blog Factory expliqué'),
8:('Respiration claire : bascule du sombre au blanc cassé chaud','n°7 · Carousel Factory'),
9:('Chiffre géant + compteur + particules','n°18 · Des centaines d\'euros dorment chez toi'),
10:('« Actuel amélioré » : pastel, un seul accent jaune + lumière','n°24 · Claude Code sur le cloud')}
LAB=['couverture','hook ~1 s','scène','scène','scène','fin / CTA']
TW,TH=300,533; G=28; M=60
for n,(nom,suj) in OPT.items():
    W=M*2+6*TW+5*G; H=330+TH+110
    im=Image.new('RGB',(W,H),(38,39,43)); d=ImageDraw.Draw(im)
    d.text((M,30),str(n),font=font('Black',230),fill=(255,230,0))
    x0=M+(170 if n<10 else 300)
    d.text((x0,70),nom,font=font('Bold',58),fill=(244,243,238))
    d.text((x0,160),suj,font=font('Medium',40),fill=(160,163,175))
    for i in range(6):
        f=os.path.join(D,'opt%02d-%d.png'%(n,i+1))
        t=Image.open(f).convert('RGB').resize((TW,TH),Image.LANCZOS)
        x=M+i*(TW+G); y=300
        im.paste(t,(x,y)); d.rectangle([x-1,y-1,x+TW,y+TH],outline=(70,72,80),width=2)
        d.rounded_rectangle([x,y+TH+18,x+110,y+TH+78],radius=14,fill=(255,230,0))
        d.text((x+14,y+TH+22),'%d.%d'%(n,i+1),font=font('Black',42),fill=(17,17,17))
        d.text((x+124,y+TH+32),LAB[i],font=font('Medium',30),fill=(160,163,175))
    im.save(os.path.join(O,'planche-%02d.png'%n),optimize=True)
    print(n,im.size)
