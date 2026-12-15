from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, glob
D=os.path.dirname(os.path.abspath(__file__)); O=os.path.dirname(D)
def font(w,s):
    c=glob.glob('/usr/share/fonts/**/Inter-%s.otf'%w,recursive=True)
    return ImageFont.truetype(c[0],s) if c else ImageFont.load_default()
HEX=lambda h:tuple(int(h[i:i+2],16) for i in (1,3,5))
OPT={29:('Cartes verre, Notion en grand, objets qui sortent de l\'écran','n°22 · Notion + Claude, ton second cerveau · variante A, épurée','#DCD3FB','#A99BF0','violet pastel'),
30:('Cartes verre, Notion en grand, objets qui sortent de l\'écran','n°22 · Notion + Claude, ton second cerveau · variante B, couches et lumière','#CFE3FB','#7FB2F5','bleu pastel'),
31:('Titre fixe, interface en relief, résultat en gros','n°3 · Créer des carrousels automatiquement · variante A, épurée','#FAD3C7','#F2967C','corail pastel'),
32:('Titre fixe, interface en relief, résultat en gros','n°3 · Créer des carrousels automatiquement · variante B, couches et lumière','#CDEED9','#6CCB95','vert pastel')}
LAB=['couverture','hook ~1 s','scène','scène','scène','fin / CTA']
TW,TH=300,533; G=30; M=55
BGC=(238,237,234); INK=(27,26,24); GR=(120,116,108)
for n,(nom,suj,hl,acc,fam) in OPT.items():
    HL=HEX(hl); AC=HEX(acc)
    W=M*2+6*TW+5*G; H=300+90+TH+60
    im=Image.new('RGB',(W,H),BGC); d=ImageDraw.Draw(im)
    bw=300
    d.rounded_rectangle([M,28,M+bw,258],radius=46,fill=HL,outline=INK,width=6)
    d.text((M+bw//2,143),str(n),font=font('Black',172),fill=INK,anchor='mm')
    x0=M+bw+40
    f=font('Bold',46); maxw=W-M-x0; lines=[]; cur=''
    for w in nom.split(' '):
        t=(cur+' '+w).strip()
        if d.textlength(t,font=f)>maxw: lines.append(cur); cur=w
        else: cur=t
    lines.append(cur)
    for k,l in enumerate(lines): d.text((x0,36+k*56),l,font=f,fill=INK)
    yy=36+len(lines)*56+14
    d.text((x0,yy),suj,font=font('Medium',34),fill=GR)
    d.text((x0,yy+54),'Planche finale · surlignage %s, fond conservé'%fam,font=font('Medium',30),fill=GR)
    for i in range(6):
        t=Image.open(os.path.join(D,'opt%d-%d.png'%(n,i+1))).convert('RGB').resize((TW,TH),Image.LANCZOS)
        x=M+i*(TW+G); y=390
        sh=Image.new('RGBA',(TW+60,TH+60),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle([30,40,TW+30,TH+40],radius=8,fill=(0,0,0,70)); sh=sh.filter(ImageFilter.GaussianBlur(14))
        im.paste(sh,(x-30,y-30),sh)
        im.paste(t,(x,y)); d.rectangle([x-1,y-1,x+TW,y+TH],outline=(190,187,180),width=2)
        d.rounded_rectangle([x,y-78,x+130,y-14],radius=16,fill=HL,outline=INK,width=3)
        d.text((x+65,y-46),'%d.%d'%(n,i+1),font=font('Black',44),fill=INK,anchor='mm')
        d.text((x+146,y-46),LAB[i],font=font('Medium',30),fill=GR,anchor='lm')
    im.save(os.path.join(O,'planche-%d.png'%n),optimize=True); print(n,im.size)
