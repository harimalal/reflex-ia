from PIL import Image, ImageDraw, ImageFont
import glob
F='/usr/share/fonts/truetype/'
def font(sz,b=True):
    return ImageFont.truetype('/usr/share/fonts/opentype/inter/'+('Inter-Black.otf' if b else 'Inter-Medium.otf'),sz)
cap={1:('0,0 s','« Six agents de code IA. »'),2:('0,7 s','« Un seul vaut… »'),3:('1,5 s','« …vraiment son prix. »'),4:('3,0 s','« Du sixième au premier. »'),
5:('5,0 s','« Sixième : Devin, 12. »'),6:('9,0 s','« Cinquième : Copilot, 13. »'),7:('12,5 s','« Quatrième : Jules, 14. »'),8:('16,0 s','« Troisième : OpenHands, 15. »'),
9:('19,5 s','« Deuxième : Codex, 15. »'),10:('23,5 s','« Premier : Claude Code, 16. »'),11:('27,5 s','« Budget serré : Jules… »'),12:('30,5 s','« Enregistre le classement. »'),
13:('variante','Couverture, jaune d\'origine'),14:('variante','#1, jaune d\'origine')}
W,TW=2000,310;TH=int(TW*16/9);G=19;CH=90
H=230+3*(TH+CH+30)+60
im=Image.new('RGB',(W,H),'#F3F6FB');d=ImageDraw.Draw(im)
d.text((40,30),'26',font=font(150),fill='#0E1220')
d.text((270,55),'Agents de code IA : le classement',font=font(60),fill='#0E1220')
d.text((272,135),'Planche étape 1 · 1080×1920 · 32 s · charte C (verre bleu/lavande) · 3e rangée = variante jaune pour comparaison',font=font(28,False),fill='#5A6275')
for n in range(1,15):
    r=(n-1)//6 if n<=12 else 2; c=(n-1)%6 if n<=12 else n-13
    x=G+c*(TW+G)+ (0 if n<=12 else 0); y=230+r*(TH+CH+30)
    t=Image.open(f'frames/26.{n}.png').resize((TW,TH),Image.LANCZOS); im.paste(t,(x,y))
    d.rectangle((x,y,x+TW-1,y+TH-1),outline='#C8D2E4',width=2)
    d.text((x,y+TH+8),f'26.{n} · {cap[n][0]}',font=font(26),fill='#0E1220')
    d.text((x,y+TH+44),cap[n][1],font=font(21,False),fill='#5A6275')
im.save('../planche-26.png'); print(im.size)
