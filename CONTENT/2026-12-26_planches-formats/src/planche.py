import sys
from PIL import Image,ImageDraw,ImageFont
import glob,subprocess
def font(w,s):
    p=subprocess.run(['fc-match','-f','%{file}',f'Inter:weight={w}'],capture_output=True,text=True).stdout;return ImageFont.truetype(p,s)
def go(n,num,title,sub,caps,bg='#FFFFFF'):
    W,H=600,1067;g=36;m=60;top=230;cap=74
    im=Image.new('RGB',(m*2+W*3+g*2,top+2*(H+cap)+50),bg);d=ImageDraw.Draw(im)
    d.text((m,46),f'{num}  {title}',font=font(200,64),fill='#111');d.text((m,136),sub,font=font(80,34),fill='#555')
    for i in range(6):
        f=Image.open(f'../work/{n}{i+1}.png').convert('RGB').resize((W,H),Image.LANCZOS);x=m+(i%3)*(W+g);y=top+(i//3)*(H+cap)
        k=Image.new('L',(W,H),0);ImageDraw.Draw(k).rounded_rectangle((0,0,W-1,H-1),26,fill=255);im.paste(f,(x,y),k)
        d.rounded_rectangle((x,y,x+W-1,y+H-1),26,outline='#D5D5D5',width=2)
        d.text((x+4,y+H+14),f'{num}.{i+1}  {caps[i]}',font=font(180,28),fill='#222')
    im.save(f'../planche-{num}-{title_slug[n]}.png')
title_slug=dict(a='motion-design-svg',b='histoire-au-trait',c='tier-list-metro',d='typo-quiz')
P=dict(
a=('A','Motion design SVG','« Ton IA oublie. » Aucun personnage, aucune capture : des formes qui se transforment sans coupe.',['Accroche : la forme tombe','Une forme = une chose','La boîte déborde','La presse écrase le début','Le morceau perdu','La solution se multiplie']),
b=('B','Histoire au trait','« Le devis sans réponse. » Elle est un triangle, il est un rectangle. Une couleur par émotion.',['Accroche : le silence','Ce qu’elle imagine','La réalité, chez lui','La relance part seule','Il le retrouve','La chute']),
c=('C','Tier list plan de métro','« Classé S. Puis C. C’est le même outil. » Une ligne par outil, une station par critère.',['Accroche : la chute','Station 1 : facilité','Station 2 : puissance','Station 3 : export','Station 4 : prix','Le plan complet']),
d=('D','Quiz en lettres','« Gratuit ou payant ? » Aucune image : les mots se battent et jouent la question.',['Accroche : le duel','Question 1','La réponse écrase tout','Question 2','Question 3','Ton score']))
for n in sys.argv[1:]: go(n,*P[n])
