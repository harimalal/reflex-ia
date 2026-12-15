from opt16_20_lib import *
BG='background:radial-gradient(900px 760px at 0% 14%,#F1E8DA 0,transparent 70%),radial-gradient(1000px 800px at 100% 62%,#F2EBDF 0,transparent 70%),#FAF7F2'
T=lambda: title("Des centaines d'euros","dorment chez toi",66)
PILE=A_VENT+'photos/pile.jpg'; ETA=A_VENT+'photos/etagere.jpg'; POLO=A_VENT+'photos/polo.jpg'
def big(txt,fs,x,y,w,col=INK,sh=None):
    return '<div class="abs" style="left:%dpx;top:%dpx;width:%dpx;text-align:center;font-weight:900;font-size:%dpx;line-height:1;letter-spacing:-.04em;color:%s;text-shadow:%s;z-index:30">%s</div>'%(x,y,w,fs,col,sh or ext('#FFE600',18),txt)
F={}
# 16.1 couverture
F[1]=page(brand(18)+T()+big('320&nbsp;€',330,0,480,1080)
 +'<div class="abs serif" style="left:0;width:1080px;top:830px;text-align:center;font-size:74px;z-index:30">par foyer, en moyenne</div>'
 +'<div class="abs" style="left:0;width:1080px;top:926px;text-align:center;font-size:32px;font-weight:700;color:#8A857D;letter-spacing:.14em;text-transform:uppercase;z-index:30">selon un sondage</div>'
 +img(PILE,-90,1090,520,640,'rotateZ(-9deg) rotateY(16deg)',blur=3,z=2)+img(ETA,650,1070,480,640,'rotateZ(8deg) rotateY(-16deg)',blur=1,z=3)
 +img(POLO,250,1150,580,760,'rotateZ(-2deg) rotateX(3deg)',z=6)
 +'<div class="cap" style="bottom:70px;z-index:90">Claude rédige tes annonces</div>',bgcss=BG)
# 16.2 hook
rays='<div class="abs" style="left:-300px;top:180px;width:1680px;height:1680px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,230,0,.34) 0 5deg,transparent 5deg 11deg);-webkit-mask-image:radial-gradient(circle,#000 0,transparent 68%);mask-image:radial-gradient(circle,#000 0,transparent 68%);z-index:1"></div>'
F[2]=page(T()+rays+big('320&nbsp;€',360,0,520,1080,sh=ext('#FFE600',20))
 +'<div class="abs serif" style="left:0;width:1080px;top:930px;text-align:center;font-size:92px;z-index:30">par foyer</div>'
 +img(PILE,-170,1180,560,700,'rotateZ(-12deg) rotateY(20deg)',blur=2,z=3)+img(ETA,690,1160,520,720,'rotateZ(11deg) rotateY(-20deg)',blur=1,z=4)
 +img(POLO,300,1260,520,700,'rotateZ(-3deg)',z=7)+cap('Des centaines d\'euros <b>dorment</b> chez toi'),bgcss=BG)
# 16.3 problème
donut='<div class="abs sh" style="left:240px;top:400px;width:600px;height:600px;border-radius:50%;background:conic-gradient(#1B1A18 0 17%,#EFE6D8 17% 100%);transform:perspective(1800px) rotateX(16deg);z-index:10"></div><div class="abs" style="left:340px;top:500px;width:400px;height:400px;border-radius:50%;background:#FAF7F2;transform:perspective(1800px) rotateX(16deg);z-index:11;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:inset 0 12px 24px rgba(40,30,20,.14)"><div style="font-weight:900;font-size:160px;letter-spacing:-.05em;line-height:1">17&nbsp;%</div><div class="serif" style="font-size:40px;margin-top:6px">revendent régulièrement</div></div>'
chips=''
for i,t in enumerate(['Les photos','Le titre','La description','Le prix']):
    chips+=box('<div style="display:flex;align-items:center;gap:26px;height:100%%;padding:0 34px"><div style="width:62px;height:62px;border-radius:50%%;background:#1B1A18;color:#FFE600;font-weight:900;font-size:34px;display:flex;align-items:center;justify-content:center">%d</div><div style="font-weight:800;font-size:46px">%s</div></div>'%(i+1,t),110+i*18,1130+i*104,780,92,'rotateX(10deg) rotateY(-10deg)',z=12+i,r=30,sh='sh2')
F[3]=page(T()+prog(1,4,'LE PROBLÈME')+img(PILE,560,380,520,620,'rotateZ(7deg)',blur=7,z=2,extra='opacity:.55;')+donut+chips+cap('Le problème, c\'est <b>le temps</b>'),bgcss=BG)
# 16.4 Claude remplit
cl='<div style="padding:34px 40px">'
cl+='<div style="display:flex;justify-content:flex-end;margin-bottom:30px"><div style="background:#F3EEE6;border-radius:30px;padding:22px 26px;display:flex;gap:22px;align-items:center;max-width:760px"><img src="%s" style="width:120px;height:150px;object-fit:cover;border-radius:18px"><div style="font-weight:700;font-size:36px;line-height:1.25">Voici mon polo. Écris-moi l\'annonce.<span style="display:inline-block;width:4px;height:36px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div></div></div>'%POLO
cl+='<div style="display:flex;gap:22px"><div style="width:62px;height:62px;border-radius:50%;background:#E8DCCB;display:flex;align-items:center;justify-content:center;flex:none"><img src="'+A_LOGO+'claude.png" style="width:42px"></div><div style="flex:1">'
for nm in ['Titre','Description','Prix']:
    cl+='<div class="sh2" style="background:#fff;border-radius:26px;padding:24px 28px;margin-bottom:22px;border:2px solid #EFE6D8"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><span style="font-weight:900;font-size:32px;letter-spacing:.06em;text-transform:uppercase;color:#8A857D">%s</span><span class="ok" style="font-weight:900;font-size:40px">✓</span></div>%s%s</div>'%(nm,skel(560 if nm!='Prix' else 220,24),skel(420 if nm=='Description' else 160,24,mb=0))
cl+='<div style="display:inline-flex;align-items:center;gap:14px;background:#1B1A18;color:#fff;border-radius:40px;padding:16px 30px;font-weight:800;font-size:32px"><span style="width:16px;height:16px;border-radius:50%;background:#FFE600"></span>Claude remplit les champs…</div></div></div></div>'
F[4]=page(T()+prog(2,4,'LA SOLUTION')+window(50,380,980,1130,['Claude','Vinted','Leboncoin'],0,cl,'rotateX(4deg) rotateY(-5deg)')+img(POLO,-60,1440,380,480,'rotateZ(-9deg) rotateY(14deg)',z=40)+cursor(820,1230)+cap('Il écrit le titre, la description, le prix'),bgcss=BG)
# 16.5 0 € de frais (capture réelle Vinted)
vint='<div class="abs sh" style="left:110px;top:380px;width:860px;height:700px;border-radius:30px;background:#fff url(%sshots/vinted-frais.jpg) top center/100%% auto no-repeat;transform:perspective(1800px) rotateX(8deg) rotateY(-10deg);z-index:10"></div>'%A_VENT
stamp='<div class="abs" style="left:640px;top:940px;transform:rotate(-9deg);z-index:40;background:#2E9E5B;color:#fff;font-weight:900;font-size:54px;padding:18px 36px;border-radius:20px;border:6px solid #fff;box-shadow:0 22px 34px -10px rgba(0,0,0,.35);letter-spacing:.04em">SANS FRAIS</div>'
F[5]=page(T()+prog(3,4,'L\'ASTUCE')+vint+stamp+big('0&nbsp;€',430,0,1090,1080,sh=ext('#FFE600',20))+'<div class="abs serif" style="left:0;width:1080px;top:1500px;text-align:center;font-size:66px;z-index:30">de frais pour le vendeur</div>'+cap('Vinted : <b>0 € de frais</b> vendeur'),bgcss=BG)
# 16.6 fin
st=''
for i,t in enumerate(['Photos','Titre','Description','Prix']):
    st+=box('<div style="display:flex;align-items:center;justify-content:space-between;height:100%%;padding:0 34px"><div style="font-weight:800;font-size:44px">%s</div><div class="ok" style="font-weight:900;font-size:56px">✓</div></div>'%t,70+i*14,420+i*104,520,88,'rotateX(10deg) rotateY(12deg)',z=12+i,r=28,sh='sh2')
lst=''
for i,(src,nm) in enumerate([(PILE,'Lot de vêtements'),(ETA,'Étagère'),(POLO,'Polo')]):
    lst+=box('<img src="%s" style="width:100%%;height:300px;object-fit:cover;display:block"><div style="padding:16px 20px"><div style="font-weight:800;font-size:30px;margin-bottom:10px">%s</div><div style="display:inline-block;background:#DFF3E8;color:#2E9E5B;font-weight:900;font-size:26px;padding:6px 16px;border-radius:14px">Annonce prête</div></div>'%(src,nm),50+i*340,900+(i%2)*40,320,430,'rotateX(6deg) rotateZ(%ddeg)'%(i*3-3),z=20+i,r=26,sh='sh')
cm='<div class="abs sh" style="left:90px;top:1420px;width:900px;height:130px;border-radius:70px;background:#fff;z-index:50;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">vendre<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'
F[6]=page(T()+prog(4,4,'LE RÉSULTAT')+box('<div style="padding:50px 36px"><div style="font-size:150px;font-weight:900;letter-spacing:-.05em;line-height:1;text-shadow:'+ext('#FFE600',10)+'">320&nbsp;€</div><div class="serif" style="font-size:44px;margin-top:10px">dorment chez toi</div></div>',600,380,410,330,'rotateX(8deg) rotateY(-12deg)',z=15,sh='sh2')+st+lst+cm+cursor(880,1500)+cap('Commente « <b>vendre</b> »'),bgcss=BG)
for k,v in F.items(): open(os.path.join(OUT,'opt16-%d.html'%k),'w').write(v)
print(len(F))
