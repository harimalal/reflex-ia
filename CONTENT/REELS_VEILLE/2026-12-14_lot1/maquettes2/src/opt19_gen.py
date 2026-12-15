from opt16_20_lib import *
BG='background:radial-gradient(800px 700px at 10% 10%,#E4E0FA 0,transparent 70%),radial-gradient(900px 800px at 100% 45%,#DDEFF3 0,transparent 70%),radial-gradient(800px 700px at 20% 100%,#FBE3D6 0,transparent 70%),#F6F5FA'
EM=A_NOT+'emoji/'
SH=A_VENT+'shots/'
T=lambda: title("Ton second","cerveau",70)
GL='background:rgba(255,255,255,.58);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:3px solid rgba(255,255,255,.95);'
def glass(inner,x,y,w,h,rot='',z=20,r=40,extra=''):
    return '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:%dpx;%s;transform:perspective(1800px) %s;z-index:%d;box-shadow:0 60px 80px -30px rgba(60,50,110,.35),0 16px 26px -8px rgba(60,50,110,.22),inset 0 2px 0 rgba(255,255,255,.9);%s">%s</div>'%(x,y,w,h,r,GL,rot,z,extra,inner)
def emo(n,x,y,s,rot=0,z=40,ry=0):
    return '<img class="abs" src="%s%s.png" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;z-index:%d;transform:perspective(900px) rotateZ(%ddeg) rotateY(%ddeg);filter:drop-shadow(0 36px 24px rgba(40,30,80,.38)) drop-shadow(0 8px 6px rgba(40,30,80,.25))">'%(EM,n,x,y,s,s,z,rot,ry)
def shot(name,h=None):
    return '<div style="width:100%%;height:100%%;background:#fff url(%s%s.jpg) top center/100%% auto no-repeat"></div>'%(SH,name)
F={}
F[1]=page(brand(22)+T()+window(80,400,920,1000,['Notion','Claude'],1,shot('claude-notion'),'rotateX(9deg) rotateY(-13deg) rotateZ(2deg)')
 +emo('chart',-40,420,230,-14,ry=20)+emo('people',820,330,210,12,ry=-20)+emo('cal',850,1180,250,10,ry=-18)+emo('check',-30,1190,230,-10,ry=18)+emo('bulb',430,1290,170,6)+emo('memo',690,1400,190,-8)
 +'<div class="cap" style="bottom:90px">Notion <b>+</b> Claude</div>',bgcss=BG)
F[2]=page(T()+'<div class="abs serif" style="left:60px;right:60px;top:390px;text-align:center;font-size:90px;line-height:1.02;z-index:30">Et si tu n\'ouvrais<br><b style="font-family:Inter;font-style:normal;font-weight:900;background:#FFE600;padding:0 14px">plus jamais</b> Notion ?</div>'
 +window(40,780,1000,900,['Notion','Claude'],0,shot('notion-home'),'rotateX(8deg) rotateY(10deg)')
 +emo('inbox',-30,730,220,-12,ry=20)+emo('search',840,690,210,14,ry=-20)+emo('mail',870,1560,200,8,ry=-16)+cap('Demande à Claude'),bgcss=BG)
chain='<div class="abs" style="left:0;width:1080px;top:400px;height:240px;z-index:30">'
chain+='<div class="abs" style="left:190px;top:120px;width:700px;height:14px;border-radius:8px;background:#FFE600;box-shadow:0 0 0 3px #1B1A18,0 0 40px 10px rgba(255,230,0,.7)"></div>'
chain+='<div class="abs sh" style="left:130px;top:20px;width:200px;height:200px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="'+A_LOGO+'notion.png" style="width:120px"></div><div class="abs sh" style="left:750px;top:20px;width:200px;height:200px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><img src="'+A_LOGO+'claude.png" style="width:120px"></div></div>'
F[3]=page(T()+prog(1,3,'ÉTAPE')+chain+window(50,720,980,900,['Notion','Claude · Connecteurs'],1,shot('claude-notion'),'rotateX(7deg) rotateY(-9deg)')+cursor(520,1000)+cap('Un <b>connecteur</b>, et c\'est branché'),bgcss=BG)
rows=[('mic','Notes de réunion'),('people','CRM clients'),('cal','Calendrier éditorial'),('bulb','Banque d\'idées')]
res=''.join('<div style="display:flex;align-items:center;gap:22px;padding:18px 10px;border-bottom:2px solid rgba(40,30,80,.08)"><img src="%s%s.png" style="width:70px;height:70px"><div style="font-weight:800;font-size:40px;flex:1">%s</div><div class="ok" style="font-weight:900;font-size:44px">✓</div></div>'%(EM,e,t) for e,t in rows)
cl='<div style="padding:34px 40px"><div style="display:flex;justify-content:flex-end"><div style="background:#F0EEF8;border-radius:30px;padding:24px 30px;font-weight:700;font-size:40px;max-width:760px">Résume-moi ma semaine depuis Notion<span style="display:inline-block;width:4px;height:42px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div></div></div>'
F[4]=page(T()+prog(2,3,'ÉTAPE')+window(50,420,980,760,['Notion','Claude'],1,cl,'rotateX(6deg) rotateY(-8deg)')
 +glass('<div style="padding:30px 36px"><div style="display:flex;align-items:center;gap:16px;margin-bottom:6px"><img src="'+A_LOGO+'claude.png" style="width:56px"><div style="font-weight:900;font-size:34px;letter-spacing:.1em;color:#6C5CE7">TA SEMAINE</div></div>'+res+'</div>',150,1020,860,560,'rotateX(8deg) rotateY(8deg)',z=30)
 +emo('check',830,930,190,10,ry=-18)+cursor(780,760)+cap('Il te fait <b>le résumé</b>'),bgcss=BG)
us=[('chart','Suivi d\'activité'),('people','CRM clients'),('cal','Calendrier éditorial'),('check','Projets et tâches'),('memo','Notes de réunion'),('bulb','Banque d\'idées')]
g=''
for i,(e,t) in enumerate(us):
    c=i%2; r=i//2
    x=70+c*490; y=460+r*390
    g+=glass('<div style="padding:30px 32px;padding-top:150px;font-weight:900;font-size:44px;line-height:1.05">%s</div>'%t,x,y,450,330,'rotateX(10deg) rotateY(%ddeg)'%(-10 if c==0 else 10),z=20+i)+emo(e,x+(20 if c==0 else 220),y-70,190,(-8,8)[c],z=50+i,ry=(14,-14)[c])
F[5]=page(T()+prog(3,3,'ÉTAPE')+g+cap('6 usages, <b>un seul espace</b>'),bgcss=BG)
cm='<div class="abs sh" style="left:90px;top:1180px;width:900px;height:130px;border-radius:70px;background:#fff;z-index:50;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">Notion<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'
mini=''
for i,(e,t) in enumerate(us[:3]):
    mini+=glass('<div style="padding:22px;text-align:center;font-weight:800;font-size:30px;padding-top:110px">%s</div>'%t,70+i*330,520,300,250,'rotateX(8deg)',z=20)+emo(e,95+i*330,430,150,(-6,0,6)[i],ry=0)
F[6]=page(T()+prog(3,3,'ÉTAPE')+mini+box('<div style="padding:40px 44px"><div class="serif" style="font-size:64px;line-height:1.05">Plus besoin d\'ouvrir Notion le matin.</div></div>',90,830,900,240,'rotateX(5deg)',z=22,sh='sh')+cm+cursor(880,1250)+cap('Commente « <b>Notion</b> »'),bgcss=BG)
for k,v in F.items(): open(os.path.join(OUT,'opt19-%d.html'%k),'w').write(v)
print(len(F))
