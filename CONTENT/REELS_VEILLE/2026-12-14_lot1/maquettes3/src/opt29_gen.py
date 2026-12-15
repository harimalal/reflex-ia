import sys
import opt29_lib as L
from opt29_lib import *

PALS={
 29:dict(hl='#DCD3FB',capb='#D2C8FF',acc='#A99BF0',glow='rgba(169,155,240,.75)',ext='#C9BDF6',name='violet pastel'),
 30:dict(hl='#CFE3FB',capb='#C2DCFF',acc='#7FB2F5',glow='rgba(127,178,245,.75)',ext='#A9CDF7',name='bleu pastel'),
 31:dict(hl='#FAD3C7',capb='#FFCDBC',acc='#F2967C',glow='rgba(242,150,124,.75)',ext='#F3B9A8',name='corail pastel'),
 32:dict(hl='#CDEED9',capb='#BDF0D2',acc='#6CCB95',glow='rgba(108,203,149,.75)',ext='#9FDDB8',name='vert pastel'),
}
EM=A_NOT+'emoji/'; SHT=A_VENT+'shots/'
GL='background:rgba(255,255,255,.58);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:3px solid rgba(255,255,255,.95);'

def glass(inner,x,y,w,h,rot='',z=20,r=40,extra=''):
    return '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:%dpx;%s;transform:perspective(1800px) %s;z-index:%d;box-shadow:0 60px 80px -30px rgba(60,50,110,.35),0 16px 26px -8px rgba(60,50,110,.22),inset 0 2px 0 rgba(255,255,255,.9);%s">%s</div>'%(x,y,w,h,r,GL,rot,z,extra,inner)
def emo(n,x,y,s,rot=0,z=40,ry=0):
    return '<img class="abs" src="%s%s.png" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;z-index:%d;transform:perspective(900px) rotateZ(%ddeg) rotateY(%ddeg);filter:drop-shadow(0 36px 24px rgba(40,30,80,.38)) drop-shadow(0 8px 6px rgba(40,30,80,.25))">'%(EM,n,x,y,s,s,z,rot,ry)
def shot(name): return '<div style="width:100%%;height:100%%;background:#fff url(%s%s.jpg) top center/100%% auto no-repeat"></div>'%(SHT,name)
def blob(x,y,w,c,op=.5,z=1,blur=0):
    return '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:50%%;background:radial-gradient(circle,%s 0,transparent 68%%);opacity:%s;z-index:%d"></div>'%(x,y,w,w,c,op,z)
def ghost(x,y,w,h,rot,c='rgba(255,255,255,.55)',z=2,r=40):
    return '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:%dpx;background:%s;border:3px solid rgba(255,255,255,.9);transform:perspective(2000px) %s;z-index:%d;box-shadow:0 50px 70px -30px rgba(50,40,100,.30)"></div>'%(x,y,w,h,r,c,rot,z)

# ---------------- planche 19 (n°22 Notion) ----------------
def build19(N,rich):
    P=PALS[N]; L.PAL.update(P)
    BGa='background:radial-gradient(800px 700px at 10% 10%,#E4E0FA 0,transparent 70%),radial-gradient(900px 800px at 100% 45%,#DDEFF3 0,transparent 70%),radial-gradient(800px 700px at 20% 100%,#FBE3D6 0,transparent 70%),#F6F5FA'
    if N==30: BGa='background:radial-gradient(800px 700px at 10% 10%,#DCE4FA 0,transparent 70%),radial-gradient(900px 800px at 100% 45%,#D3EAF5 0,transparent 70%),radial-gradient(800px 700px at 20% 100%,#EEDFF0 0,transparent 70%),#F3F6FB'
    T=lambda: title("Ton second","cerveau",70)
    glow=blob(-200,300,900,P['glow'],.35,1)+blob(520,1150,800,P['glow'],.3,1) if rich else ''
    rot_w1='rotateX(14deg) rotateY(-20deg) rotateZ(3deg)' if rich else 'rotateX(9deg) rotateY(-13deg) rotateZ(2deg)'
    gh=lambda x,y,w,h,r: (ghost(x,y,w,h,r) if rich else '')
    F={}
    F[1]=page(glow+brand(22)+T()+gh(130,470,920,900,'rotateX(14deg) rotateY(-20deg) rotateZ(6deg)')+window(80,400,920,1000,['Notion','Claude'],1,shot('claude-notion'),rot_w1)
      +emo('chart',-40,420,290 if rich else 230,-14,ry=20)+emo('people',800,300,270 if rich else 210,12,ry=-20)+emo('cal',830,1180,310 if rich else 250,10,ry=-18)+emo('check',-40,1190,290 if rich else 230,-10,ry=18)+emo('bulb',430,1290,200 if rich else 170,6)+emo('memo',690,1400,220 if rich else 190,-8)
      +'<div class="cap" style="bottom:90px">Notion <b>+</b> Claude</div>',bgcss=BGa)
    F[2]=page(glow+T()+'<div class="abs serif" style="left:60px;right:60px;top:390px;text-align:center;font-size:90px;line-height:1.02;z-index:30">Et si tu n\'ouvrais<br><b style="font-family:Inter;font-style:normal;font-weight:900;background:var(--hl);padding:0 14px">plus jamais</b> Notion ?</div>'
      +gh(110,860,900,860,'rotateX(10deg) rotateY(14deg) rotateZ(-3deg)')+window(40,780,1000,900,['Notion','Claude'],0,shot('notion-home'),'rotateX(11deg) rotateY(15deg)' if rich else 'rotateX(8deg) rotateY(10deg)')
      +emo('inbox',-30,730,220,-12,ry=20)+emo('search',840,690,210,14,ry=-20)+emo('mail',870,1560,200,8,ry=-16)+cap('Demande à Claude'),bgcss=BGa)
    chain='<div class="abs" style="left:0;width:1080px;top:400px;height:240px;z-index:30"><div class="abs" style="left:190px;top:120px;width:700px;height:14px;border-radius:8px;background:var(--acc);box-shadow:0 0 0 3px #1B1A18,0 0 40px 10px %s"></div><div class="abs sh" style="left:130px;top:20px;width:200px;height:200px;border-radius:50%%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="%snotion.png" style="width:120px"></div><div class="abs sh" style="left:750px;top:20px;width:200px;height:200px;border-radius:50%%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="%sclaude.png" style="width:120px"></div></div>'%(P['glow'],A_LOGO,A_LOGO)
    F[3]=page(glow+T()+prog(1,3,'ÉTAPE')+chain+gh(120,790,900,860,'rotateX(10deg) rotateY(-14deg) rotateZ(4deg)')+window(50,720,980,900,['Notion','Claude · Connecteurs'],1,shot('claude-notion'),'rotateX(10deg) rotateY(-14deg)' if rich else 'rotateX(7deg) rotateY(-9deg)')+cursor(520,1000)+cap('Un <b>connecteur</b>, et c\'est branché'),bgcss=BGa)
    rows=[('mic','Notes de réunion'),('people','CRM clients'),('cal','Calendrier éditorial'),('bulb','Banque d\'idées')]
    res=''.join('<div style="display:flex;align-items:center;gap:22px;padding:18px 10px;border-bottom:2px solid rgba(40,30,80,.08)"><img src="%s%s.png" style="width:70px;height:70px"><div style="font-weight:800;font-size:40px;flex:1">%s</div><div class="ok" style="font-weight:900;font-size:44px">✓</div></div>'%(EM,e,t) for e,t in rows)
    cl='<div style="padding:34px 40px"><div style="display:flex;justify-content:flex-end"><div style="background:#F0EEF8;border-radius:30px;padding:24px 30px;font-weight:700;font-size:40px;max-width:760px">Résume-moi ma semaine depuis Notion<span style="display:inline-block;width:4px;height:42px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div></div></div>'
    F[4]=page(glow+T()+prog(2,3,'ÉTAPE')+window(50,420,980,760,['Notion','Claude'],1,cl,'rotateX(9deg) rotateY(-12deg)' if rich else 'rotateX(6deg) rotateY(-8deg)')
      +glass('<div style="padding:30px 36px"><div style="display:flex;align-items:center;gap:16px;margin-bottom:6px"><img src="'+A_LOGO+'claude.png" style="width:56px"><div style="font-weight:900;font-size:34px;letter-spacing:.1em;color:#6C5CE7">TA SEMAINE</div></div>'+res+'</div>',150,1020,860,560,'rotateX(12deg) rotateY(12deg)' if rich else 'rotateX(8deg) rotateY(8deg)',z=30)
      +emo('check',820,900,230 if rich else 190,10,ry=-18)+cursor(780,760)+cap('Il te fait <b>le résumé</b>'),bgcss=BGa)
    us=[('chart','Suivi d\'activité'),('people','CRM clients'),('cal','Calendrier éditorial'),('check','Projets et tâches'),('memo','Notes de réunion'),('bulb','Banque d\'idées')]
    g=''
    for i,(e,t) in enumerate(us):
        c=i%2; r=i//2; x=70+c*490; y=460+r*390
        ry=(-16 if c==0 else 16) if rich else (-10 if c==0 else 10)
        g+=glass('<div style="padding:30px 32px;padding-top:150px;font-weight:900;font-size:44px;line-height:1.05">%s</div>'%t,x,y,450,330,'rotateX(%ddeg) rotateY(%ddeg)'%(14 if rich else 10,ry),z=20+i)+emo(e,x+(20 if c==0 else 220),y-90 if rich else y-70,230 if rich else 190,(-8,8)[c],z=50+i,ry=(14,-14)[c])
    F[5]=page(glow+T()+prog(3,3,'ÉTAPE')+g+cap('6 usages, <b>un seul espace</b>'),bgcss=BGa)
    cm='<div class="abs sh" style="left:90px;top:1180px;width:900px;height:130px;border-radius:70px;background:#fff;z-index:50;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">Notion<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'
    mini=''
    for i,(e,t) in enumerate(us[:3]):
        mini+=glass('<div style="padding:22px;text-align:center;font-weight:800;font-size:30px;padding-top:110px">%s</div>'%t,70+i*330,520,300,250,'rotateX(12deg) rotateY(%ddeg)'%((-14,0,14)[i] if rich else 0),z=20)+emo(e,95+i*330,430 if not rich else 400,150 if not rich else 190,(-6,0,6)[i])
    F[6]=page(glow+T()+prog(3,3,'ÉTAPE')+mini+box('<div style="padding:40px 44px"><div class="serif" style="font-size:64px;line-height:1.05">Plus besoin d\'ouvrir Notion le matin.</div></div>',90,830,900,240,'rotateX(8deg)' if rich else 'rotateX(5deg)',z=22,sh='sh')+cm+cursor(880,1250)+cap('Commente « <b>Notion</b> »'),bgcss=BGa)
    return F

# ---------------- planche 20 (n°3 carrousels) ----------------
def build20(N,rich):
    P=PALS[N]; L.PAL.update(P)
    BGa='background:radial-gradient(900px 800px at 100% 0%,#FFE9D6 0,transparent 70%),radial-gradient(900px 800px at 0% 90%,#EFEAF8 0,transparent 70%),#FBF8F4'
    if N==32: BGa='background:radial-gradient(900px 800px at 100% 0%,#FFE9D6 0,transparent 70%),radial-gradient(900px 800px at 0% 90%,#E3F3EA 0,transparent 70%),#FBF8F4'
    S=lambda n: A_C3+'c5-%02d.jpg'%n
    T=lambda: title("Ce carrousel m'a coûté","moins d'1 €",64)
    glow=blob(-250,650,1000,P['glow'],.5,1)+blob(560,1150,900,P['glow'],.42,1)+blob(300,-100,800,P['glow'],.3,1) if rich else ''
    def slide(n,x,y,w,rot='',z=5,blur=0,extra=''):
        return img(S(n),x,y,w,int(w*1.25),rot,blur=blur,r=int(w*.045),z=z,extra=extra)
    def stamp(txt,x,y,fs=96,rot=-8):
        return '<div class="abs" style="left:%dpx;top:%dpx;transform:rotate(%ddeg);z-index:60;background:var(--hl);border:7px solid #1B1A18;border-radius:30px;padding:16px 38px;font-weight:900;font-size:%dpx;letter-spacing:-.03em;box-shadow:0 30px 40px -12px rgba(40,30,20,.4);white-space:nowrap">%s</div>'%(x,y,rot,fs,txt)
    E=P['ext']
    F={}
    tilt=lambda a: (a*1.4) if rich else a
    F[1]=page(glow+brand(3)+T()+slide(4,-80,520,560,'rotateZ(-9deg) rotateY(%ddeg)'%tilt(18),2,3)+slide(11,600,500,560,'rotateZ(8deg) rotateY(%ddeg)'%-tilt(18),3,2)+(slide(6,-120,640,440,'rotateZ(-14deg) rotateY(30deg)',1,5)+slide(7,760,630,440,'rotateZ(13deg) rotateY(-30deg)',1,5) if rich else '')+slide(1,150,430,780,'rotateZ(-2deg) rotateX(%ddeg)'%(6 if rich else 3),6)+stamp('0,82&nbsp;€',560,1330,120,-8)+'<div class="cap" style="bottom:70px">Un carrousel, généré par Claude</div>',bgcss=BGa)
    arc=''
    pos=[(-150,980,480,'rotateY(34deg) rotateZ(-4deg)',2,2),(60,930,500,'rotateY(22deg) rotateZ(-2deg)',3,1),(300,880,520,'rotateY(0deg)',9,0),(560,930,500,'rotateY(-22deg) rotateZ(2deg)',4,1),(750,980,480,'rotateY(-34deg) rotateZ(4deg)',3,2)]
    for i,(x,y,w,r,z,b) in enumerate(pos): arc+=slide([2,3,1,5,6][i],x,y,w,r,z,b)
    F[2]=page(glow+T()+'<div class="abs" style="left:0;width:1080px;top:430px;text-align:center;font-weight:900;font-size:330px;line-height:1;letter-spacing:-.05em;text-shadow:'+ext(E,20)+';z-index:30">0,82&nbsp;€</div><div class="abs serif" style="left:0;width:1080px;top:780px;text-align:center;font-size:66px;z-index:30">d\'images, pour tout le carrousel</div>'+(ghost(-40,960,1160,640,'rotateX(12deg)',z=1) if rich else '')+arc+cap('Je ne l\'ai <b>pas dessiné</b>'),bgcss=BGa)
    mono="font-family:'DejaVu Sans Mono',monospace"
    term='<div style="padding:34px 40px;%s;font-size:34px;line-height:1.55">'%mono
    term+='<div style="color:#8A857D">&gt; Carrousel de : reflex-ia.com/blog/agents-code-…</div>'
    term+='<div style="margin-top:18px"><span style="color:#2E9E5B">●</span> Lit l\'article</div><div><span style="color:#6C5CE7;font-weight:700">Angle</span>&nbsp; déléguer le code, garder l\'idée</div><div><span style="color:#6C5CE7;font-weight:700">Texte</span>&nbsp; 11 slides écrites</div><div><span style="color:#E8742A;font-weight:700">Images</span>&nbsp; en cours…</div>'
    term+='<div style="margin-top:26px;height:26px;border-radius:14px;background:#EFE6D8"><div style="width:64%;height:100%;border-radius:14px;background:#1B1A18"></div></div></div>'
    gh=lambda x,y,w,h,r: (ghost(x,y,w,h,r) if rich else '')
    F[3]=page(glow+T()+prog(1,3,'LE SYSTÈME')+gh(110,520,900,600,'rotateX(10deg) rotateY(-14deg) rotateZ(4deg)')+window(50,420,980,640,['Article','Claude Code','Slides'],1,term,'rotateX(10deg) rotateY(-14deg)' if rich else 'rotateX(6deg) rotateY(-8deg)')+slide(3,600,900,400,'rotateZ(7deg) rotateY(-14deg)',40)+slide(7,30,950,360,'rotateZ(-8deg) rotateY(14deg)',30,1)+cursor(560,800)+cap('Je donne un article, <b>il fait le reste</b>'),bgcss=BGa)
    st=''
    L5=[(2,-90,540,520,'rotateY(28deg) rotateZ(-5deg)',2,3),(3,50,500,540,'rotateY(18deg) rotateZ(-3deg)',3,2),(6,610,540,520,'rotateY(-28deg) rotateZ(5deg)',2,3),(5,490,500,540,'rotateY(-18deg) rotateZ(3deg)',3,2),(4,170,440,740,'rotateX(3deg)',8,0)]
    for (n,x,y,w,r,z,b) in L5:
        if rich: r=r.replace('28deg','40deg').replace('18deg','30deg').replace('-28','-40').replace('-18','-30')
        st+=slide(n,x,y,w,r,z,b)
    F[4]=page(glow+T()+prog(2,3,'LE RÉSULTAT')+(ghost(60,470,960,1000,'rotateX(8deg) rotateZ(-3deg)',z=1) if rich else '')+st+box('<div style="font-weight:900;font-size:50px;text-align:center;line-height:70px">11 slides</div>',380,1450,320,70,'',z=50,r=36,bgc='var(--hl)',extra='border:5px solid #1B1A18;',sh='sh2')+cap('Le résultat : <b>11 slides</b> prêtes'),bgcss=BGa)
    gauge='<div style="padding:34px 38px"><div class="serif" style="font-size:44px;color:#8A857D">Sans méthode · premier carrousel</div><div style="font-weight:900;font-size:150px;letter-spacing:-.05em;line-height:1.05;color:#D64545">55&nbsp;%</div><div style="font-weight:800;font-size:38px;margin-bottom:20px">des crédits partis en essais</div><div style="height:34px;border-radius:18px;background:#EFE6D8"><div style="width:55%;height:100%;border-radius:18px;background:#D64545"></div></div></div>'
    F[5]=page(glow+T()+prog(3,3,'LE COÛT')+(ghost(110,500,900,1000,'rotateX(10deg) rotateY(14deg)',z=1) if rich else '')+box(gauge,70,420,940,430,'rotateX(12deg) rotateY(12deg)' if rich else 'rotateX(8deg) rotateY(8deg)',z=10,sh='sh')
      +box('<div style="padding:34px 40px;text-align:center"><div class="serif" style="font-size:48px;color:#8A857D">Avec le système · carrousel n°5</div><div style="font-weight:900;font-size:250px;letter-spacing:-.05em;line-height:1.2;text-shadow:'+ext(E,12)+'">0,82&nbsp;€</div><div style="font-weight:800;font-size:42px">d\'images, 11 slides</div></div>',50,930,980,560,'rotateX(9deg) rotateY(-11deg)' if rich else 'rotateX(6deg) rotateY(-7deg)',z=20,sh='sh')+cap('Moins d\'un euro, <b>11 slides</b>'),bgcss=BGa)
    ms=''
    for i,n in enumerate([1,2,3,4,5]):
        ms+=slide(n,30+i*200,520+(i%2)*40,260,'rotateX(8deg) rotateZ(%ddeg)'%((i-2)*(5 if rich else 3)),3+i)
    cm='<div class="abs sh" style="left:90px;top:1180px;width:900px;height:130px;border-radius:70px;background:#fff;z-index:50;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">carrousel<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'
    F[6]=page(glow+T()+ms+box('<div style="padding:34px 44px"><div class="serif" style="font-size:62px;line-height:1.05">Tu veux le même système ?</div></div>',90,900,900,200,'rotateX(5deg)',z=22,sh='sh')+cm+cursor(880,1250)+cap('Commente « <b>carrousel</b> »'),bgcss=BGa)
    return F

jobs=[(29,build19,False),(30,build19,True),(31,build20,False),(32,build20,True)]
for N,fn,rich in jobs:
    F=fn(N,rich)
    for k,v in F.items(): open('opt%d-%d.html'%(N,k),'w').write(v)
print('ok')
