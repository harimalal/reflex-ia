from PIL import Image, ImageDraw, ImageFont
def font(sz,b=True): return ImageFont.truetype('/usr/share/fonts/opentype/inter/'+('Inter-Black.otf' if b else 'Inter-Medium.otf'),sz)
nm={'devin':'Devin','copilot':'Copilot','jules':'Jules','openhands':'OpenHands','codex':'Codex'}
A=[('Couverture (seul logo REFLEX·IA)','zoom-in 0,7 s'),('Hook : 5 grisés, 1 « ? »','grand zoom sur « ? »'),('Échelle 6→1 vide','cut')]
for k in nm:
    A+= [(f'#{ {"devin":6,"copilot":5,"jules":4,"openhands":3,"codex":2}[k]} {nm[k]} : logo + nom + note','l\'interface monte du bas'),(f'{nm[k]} : interface en grand','curseur pointe l\'action'),(f'{nm[k]} : les + et les −','puces une à une → wipe gauche')]
A+=[('Rideau « Et le premier ? »','noir 0,3 s puis cut'),('#1 Claude Code + podium','podium monte du bas'),('Claude Code : interface','curseur sur le diff'),('Claude Code : + et −','cut'),('Lequel pour toi ?','lignes une à une'),('CTA « Enregistre le classement »','boucle vers la couverture')]
B=[('Couverture (seul logo REFLEX·IA)','zoom-in 0,7 s'),('Hook : 5 grisés, 1 « ? »','grand zoom sur « ? »'),('Tableau vide 1→6','les cases tombent')]
for k in nm: B+=[(f'{nm[k]} arrive','le logo glisse vers sa case'),(f'{nm[k]} placé, note + phrase','case s\'allume, note compte')]
B+=[('Case 1 vide : « Et le premier ? »','pulse sur la case 1'),('Claude Code placé : complet','impact'),('Zoom sur le n°1 : interface + et −','zoom dans la ligne 1'),('Lequel pour toi ?','cut'),('CTA « Enregistre le classement »','boucle')]
def build(v,caps,title,sub):
    n=len(caps);C=6;TW=300;TH=int(TW*16/9);G=26;CH=100;rows=(n+C-1)//C
    W=C*TW+(C+1)*G;H=260+rows*(TH+CH+30)+40
    im=Image.new('RGB',(W,H),'#F3F6FB');d=ImageDraw.Draw(im)
    d.text((40,20),v,font=font(190),fill='#0E1220');d.text((230,60),title,font=font(56),fill='#0E1220');d.text((232,140),sub,font=font(27,False),fill='#5A6275')
    for i,(a,t) in enumerate(caps):
        r,c=divmod(i,C);x=G+c*(TW+G);y=260+r*(TH+CH+30)
        im.paste(Image.open(f'frames2/{v}{i+1}.png').resize((TW,TH),Image.LANCZOS),(x,y));d.rectangle((x,y,x+TW-1,y+TH-1),outline='#C8D2E4',width=2)
        d.text((x,y+TH+8),f'26{v}.{i+1}',font=font(28),fill='#0E1220')
        d.text((x,y+TH+44),a[:34],font=font(19,False),fill='#0E1220');d.text((x,y+TH+70),'→ '+t[:34],font=font(19,False),fill='#5A7FB8')
    im.save(f'../planche-26{v}.png');print(v,im.size)
build('A',A,'Compte à rebours : logo → interface → + et −','24 vignettes · 3 temps par rang · charte C, surlignage pastel · REFLEX·IA sur la couverture seulement')
build('B',B,'Tier list : les logos se placent dans les cases','18 vignettes · tableau 1→6 qui se remplit du 6e au 1er · zoom final sur Claude Code')
