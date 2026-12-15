from opt16_20_lib import *
BG='background:radial-gradient(900px 800px at 100% 0%,#FFE9D6 0,transparent 70%),radial-gradient(900px 800px at 0% 90%,#EFEAF8 0,transparent 70%),#FBF8F4'
S=lambda n: A_C3+'c5-%02d.jpg'%n
T=lambda: title("Ce carrousel m'a coûté","moins d'1 €",64)
def slide(n,x,y,w,rot='',z=5,blur=0,extra=''):
    return img(S(n),x,y,w,int(w*1.25),rot,blur=blur,r=int(w*.045),z=z,extra=extra)
def stamp(txt,x,y,fs=96,rot=-8):
    return '<div class="abs" style="left:%dpx;top:%dpx;transform:rotate(%ddeg);z-index:60;background:#FFE600;border:7px solid #1B1A18;border-radius:30px;padding:16px 38px;font-weight:900;font-size:%dpx;letter-spacing:-.03em;box-shadow:0 30px 40px -12px rgba(40,30,20,.4);white-space:nowrap">%s</div>'%(x,y,rot,fs,txt)
F={}
F[1]=page(brand(3)+T()+slide(4,-60,520,560,'rotateZ(-9deg) rotateY(18deg)',2,3)+slide(11,580,500,560,'rotateZ(8deg) rotateY(-18deg)',3,2)+slide(1,150,430,780,'rotateZ(-2deg) rotateX(3deg)',6)+stamp('0,82&nbsp;€',560,1330,120,-8)+'<div class="cap" style="bottom:70px">Un carrousel, généré par Claude</div>',bgcss=BG)
arc=''
pos=[(-150,980,480,'rotateY(34deg) rotateZ(-4deg)',2,2),(60,930,500,'rotateY(22deg) rotateZ(-2deg)',3,1),(300,880,520,'rotateY(0deg)',9,0),(560,930,500,'rotateY(-22deg) rotateZ(2deg)',4,1),(750,980,480,'rotateY(-34deg) rotateZ(4deg)',3,2)]
for i,(x,y,w,r,z,b) in enumerate(pos): arc+=slide([2,3,1,5,6][i],x,y,w,r,z,b)
F[2]=page(T()+'<div class="abs" style="left:0;width:1080px;top:430px;text-align:center;font-weight:900;font-size:330px;line-height:1;letter-spacing:-.05em;text-shadow:'+ext('#FFE600',20)+';z-index:30">0,82&nbsp;€</div><div class="abs serif" style="left:0;width:1080px;top:780px;text-align:center;font-size:66px;z-index:30">d\'images, pour tout le carrousel</div>'+arc+cap('Je ne l\'ai <b>pas dessiné</b>'),bgcss=BG)
mono="font-family:'DejaVu Sans Mono',monospace"
term='<div style="padding:34px 40px;%s;font-size:34px;line-height:1.55">'%mono
term+='<div style="color:#8A857D">&gt; Carrousel de : reflex-ia.com/blog/agents-code-…</div>'
term+='<div style="margin-top:18px"><span style="color:#2E9E5B">●</span> Lit l\'article</div><div><span style="color:#6C5CE7;font-weight:700">Angle</span>&nbsp; déléguer le code, garder l\'idée</div><div><span style="color:#6C5CE7;font-weight:700">Texte</span>&nbsp; 11 slides écrites</div><div><span style="color:#E8742A;font-weight:700">Images</span>&nbsp; en cours…</div>'
term+='<div style="margin-top:26px;height:26px;border-radius:14px;background:#EFE6D8"><div style="width:64%;height:100%;border-radius:14px;background:#1B1A18"></div></div></div>'
F[3]=page(T()+prog(1,3,'LE SYSTÈME')+window(50,420,980,640,['Article','Claude Code','Slides'],1,term,'rotateX(6deg) rotateY(-8deg)')+slide(3,600,900,400,'rotateZ(7deg) rotateY(-14deg)',40)+slide(7,30,950,360,'rotateZ(-8deg) rotateY(14deg)',30,1)+cursor(560,800)+cap('Je donne un article, <b>il fait le reste</b>'),bgcss=BG)
st=''
for i,(n,x,y,w,r,z,b) in enumerate([(2,-90,540,520,'rotateY(28deg) rotateZ(-5deg)',2,3),(3,50,500,540,'rotateY(18deg) rotateZ(-3deg)',3,2),(6,610,540,520,'rotateY(-28deg) rotateZ(5deg)',2,3),(5,490,500,540,'rotateY(-18deg) rotateZ(3deg)',3,2),(4,170,440,740,'rotateX(3deg)',8,0)]):
    st+=slide(n,x,y,w,r,z,b)
F[4]=page(T()+prog(2,3,'LE RÉSULTAT')+st+box('<div style="font-weight:900;font-size:50px;text-align:center;line-height:70px">11 slides</div>',380,1450,320,70,'',z=50,r=36,bgc='#FFE600',extra='border:5px solid #1B1A18;',sh='sh2')+cap('Le résultat : <b>11 slides</b> prêtes'),bgcss=BG)
gauge='<div style="padding:34px 38px"><div class="serif" style="font-size:44px;color:#8A857D">Sans méthode · premier carrousel</div><div style="font-weight:900;font-size:150px;letter-spacing:-.05em;line-height:1.05;color:#D64545">55&nbsp;%</div><div style="font-weight:800;font-size:38px;margin-bottom:20px">des crédits partis en essais</div><div style="height:34px;border-radius:18px;background:#EFE6D8"><div style="width:55%;height:100%;border-radius:18px;background:#D64545"></div></div></div>'
F[5]=page(T()+prog(3,3,'LE COÛT')+box(gauge,70,420,940,430,'rotateX(8deg) rotateY(8deg)',z=10,sh='sh')
 +box('<div style="padding:34px 40px;text-align:center"><div class="serif" style="font-size:48px;color:#8A857D">Avec le système · carrousel n°5</div><div style="font-weight:900;font-size:250px;letter-spacing:-.05em;line-height:1.2;text-shadow:'+ext('#FFE600',12)+'">0,82&nbsp;€</div><div style="font-weight:800;font-size:42px">d\'images, 11 slides</div></div>',50,930,980,560,'rotateX(6deg) rotateY(-7deg)',z=20,sh='sh')+cap('Moins d\'un euro, <b>11 slides</b>'),bgcss=BG)
ms=''
for i,n in enumerate([1,2,3,4,5]):
    ms+=slide(n,30+i*200,520+(i%2)*40,260,'rotateX(8deg) rotateZ(%ddeg)'%((i-2)*3),3+i)
cm='<div class="abs sh" style="left:90px;top:1180px;width:900px;height:130px;border-radius:70px;background:#fff;z-index:50;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">carrousel<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'
F[6]=page(T()+ms+box('<div style="padding:34px 44px"><div class="serif" style="font-size:62px;line-height:1.05">Tu veux le même système ?</div></div>',90,900,900,200,'rotateX(5deg)',z=22,sh='sh')+cm+cursor(880,1250)+cap('Commente « <b>carrousel</b> »'),bgcss=BG)
for k,v in F.items(): open(os.path.join(OUT,'opt20-%d.html'%k),'w').write(v)
print(len(F))
