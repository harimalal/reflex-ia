from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, glob
D=os.path.dirname(os.path.abspath(__file__)); O=os.path.dirname(D)
def font(w,s):
    c=glob.glob('/usr/share/fonts/**/Inter-%s.otf'%w,recursive=True)+glob.glob('/usr/share/fonts/**/Inter*%s*.otf'%w,recursive=True)
    return ImageFont.truetype(c[0],s) if c else ImageFont.load_default()
OPT={16:('Titre-promesse fixe + chiffre géant + compteur, en clair et en relief','n°18 · Des centaines d\'euros dorment chez toi'),
17:('Workflow en chemin lumineux numéroté 1 → 6, une étape par position de caméra','n°24 · Claude Code sur le cloud'),
18:('Système complet au plan 1, zoom sur un secteur, retour au tout','n°7 · Carousel Factory'),
19:('Cartes verre et objets qui sortent de l\'écran, interface en grand','n°22 · Notion + Claude, ton second cerveau'),
20:('Titre fixe + interface en relief + résultat en gros','n°3 · Créer des carrousels automatiquement')}
LAB=['couverture','hook ~1 s','scène','scène','scène','fin / CTA']
TW,TH=300,533; G=30; M=55
BGC=(236,235,231); INK=(27,26,24); GR=(120,116,108)
for n,(nom,suj) in OPT.items():
    W=M*2+6*TW+5*G; H=300+90+TH+60
    im=Image.new('RGB',(W,H),BGC); d=ImageDraw.Draw(im)
    bw=250 if n<10 else 340
    d.rounded_rectangle([M,28,M+bw,258],radius=46,fill=(255,230,0),outline=INK,width=6)
    d.text((M+bw//2,143),str(n),font=font('Black',200),fill=INK,anchor='mm')
    x0=M+bw+40
    import textwrap
    f=font('Bold',46); maxw=W-M-x0; lines=[]; cur=''
    for w in nom.split(' '):
        t=(cur+' '+w).strip()
        if d.textlength(t,font=f)>maxw: lines.append(cur); cur=w
        else: cur=t
    lines.append(cur)
    for k,l in enumerate(lines): d.text((x0,36+k*56),l,font=f,fill=INK)
    yy=36+len(lines)*56+14
    d.text((x0,yy),suj,font=font('Medium',40),fill=GR)
    d.text((x0,yy+60),'Série 2 · fond clair + relief',font=font('Medium',30),fill=GR)
    for i in range(6):
        t=Image.open(os.path.join(D,'opt%d-%d.png'%(n,i+1))).convert('RGB').resize((TW,TH),Image.LANCZOS)
        x=M+i*(TW+G); y=390
        sh=Image.new('RGBA',(TW+60,TH+60),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle([30,40,TW+30,TH+40],radius=8,fill=(0,0,0,70)); sh=sh.filter(ImageFilter.GaussianBlur(14))
        im.paste(sh,(x-30,y-30),sh)
        im.paste(t,(x,y)); d.rectangle([x-1,y-1,x+TW,y+TH],outline=(190,187,180),width=2)
        d.rounded_rectangle([x,y-78,x+130,y-14],radius=16,fill=(255,230,0),outline=INK,width=3)
        d.text((x+65,y-46),'%d.%d'%(n,i+1),font=font('Black',44),fill=INK,anchor='mm')
        d.text((x+146,y-46),LAB[i],font=font('Medium',30),fill=GR,anchor='lm')
    im.save(os.path.join(O,'planche-%d.png'%n),optimize=True); print(n,im.size)
