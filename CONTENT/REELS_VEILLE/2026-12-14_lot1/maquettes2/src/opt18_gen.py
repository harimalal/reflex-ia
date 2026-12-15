from opt16_20_lib import *
BG='background:radial-gradient(1000px 800px at 0% 0%,#FBEFD9 0,transparent 70%),radial-gradient(1000px 900px at 100% 100%,#EEF0F6 0,transparent 70%),#FAF7F2'
SL=lambda n: A_CF+n
IN=[(260,470,'Données'),(750,470,'Charte'),(1240,470,'Modèle')]
OUTS=[(260,2080,SL('r01.jpg'),'#FFD84A'),(750,2080,SL('f102.jpg'),'#E8742A'),(1240,2080,SL('e01.jpg'),'#2E9E5B')]
HUB=(750,1280)
def card_in(i,x,y,act,dim):
    o=dim
    base='left:%dpx;top:%dpx;width:440px;height:640px;border-radius:44px;background:#fff;transform:perspective(1600px) rotateX(8deg) rotateY(%ddeg);'%(x-220,y-300,(-14,0,14)[i])
    glow=''
    if act: glow='<div class="abs" style="left:%dpx;top:%dpx;width:900px;height:900px;border-radius:50%%;background:radial-gradient(circle,rgba(255,230,0,.55) 0,transparent 65%%)"></div>'%(x-450,y-450)
    if i==0:
        inner='<div style="padding:34px"><div style="font-weight:900;font-size:30px;letter-spacing:.14em;color:#8A857D;margin-bottom:18px">LE FOND</div><div style="font-weight:900;font-size:56px;line-height:1.02;margin-bottom:20px">Mes données</div>'+skel(360,20)+skel(300,20)+skel(340,20,mb=22)+'<div style="display:flex;gap:14px"><img src="%s" style="width:178px;height:220px;object-fit:cover;border-radius:20px"><img src="%s" style="width:178px;height:220px;object-fit:cover;border-radius:20px"></div><div class="serif" style="font-size:36px;margin-top:20px">le texte, les photos, l\'angle</div></div>'%(SL('f102.jpg'),SL('f301.jpg'))
    elif i==1:
        pal=[('Outils IA',['#FFD84A','#6C5CE7','#1B1A18']),('Confitures',['#E8742A','#C2185B','#4A1942']),('Coaching',['#2E9E5B','#BFE8CF','#F6F1E6'])]
        inner='<div style="padding:34px"><div style="font-weight:900;font-size:30px;letter-spacing:.14em;color:#8A857D;margin-bottom:18px">LA FORME · 1</div><div style="font-weight:900;font-size:56px;line-height:1.02;margin-bottom:22px">La charte</div>'
        for n,cs in pal:
            inner+='<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px"><div style="font-weight:800;font-size:28px;width:150px">%s</div>'%n+''.join('<div style="width:80px;height:80px;border-radius:22px;background:%s;box-shadow:0 10px 16px -6px rgba(0,0,0,.3)"></div>'%c for c in cs)+'</div>'
        inner+='<div class="serif" style="font-size:36px;margin-top:8px">couleurs, police, logo</div></div>'
    else:
        names=[('Liste','f102.jpg'),('Pas à pas','f201.jpg'),('Coulisses','f401.jpg'),('Pédagogie','f501.jpg')]
        inner='<div style="padding:34px"><div style="font-weight:900;font-size:30px;letter-spacing:.14em;color:#8A857D;margin-bottom:18px">LA FORME · 2</div><div style="font-weight:900;font-size:56px;line-height:1.02;margin-bottom:20px">Le modèle</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'+''.join('<div><img src="%s" style="width:178px;height:150px;object-fit:cover;border-radius:18px;display:block"><div style="font-weight:800;font-size:26px;margin-top:6px">%s</div></div>'%(SL(f),n) for n,f in names)+'</div></div>'
    return glow+'<div class="abs sh" style="%s%s">%s</div>'%(base,o,inner)
def world(act,lit):
    # act: None | 'in0' 'in1' 'in2' | 'out'
    dimc='' if lit else 'opacity:.3;filter:blur(1.5px);'
    h='<div class="abs" style="left:0;top:0;width:1500px;height:2700px;background-image:radial-gradient(#DDD3C3 3px,transparent 3.5px);background-size:70px 70px;opacity:.7"></div>'
    # fils
    svg='<svg class="abs" style="left:0;top:0" width="1500" height="2700">'
    for x,y,_ in IN:
        sg='M%d,%d C %d,%d %d,%d %d,%d'%(x,y+280,x,900,HUB[0],980,HUB[0],HUB[1]-200)
        svg+='<path d="%s" stroke="#1B1A18" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round" opacity=".5"/><path d="%s" stroke="#FFE600" stroke-width="26" fill="none" stroke-linecap="round" opacity="%s"/>'%(sg,sg,'.9' if lit else '.25')
    for x,y,*_ in OUTS:
        sg='M%d,%d C %d,%d %d,%d %d,%d'%(HUB[0],HUB[1]+200,HUB[0],1700,x,1700,x,y-300)
        svg+='<path d="%s" stroke="#1B1A18" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round" opacity=".5"/><path d="%s" stroke="#FFE600" stroke-width="26" fill="none" stroke-linecap="round" opacity="%s"/>'%(sg,sg,'.9' if lit or act=='out' else '.25')
    h+=svg+'</svg>'
    for i,(x,y,_) in enumerate(IN):
        a=(act=='in%d'%i)
        h+=card_in(i,x,y,a,'' if (lit or a) else 'opacity:.3;filter:blur(1.5px);')
    # hub
    hubop='' if (lit or act=='hub') else 'opacity:.35;filter:blur(1px);'
    h+='<div class="abs sh" style="left:%dpx;top:%dpx;width:400px;height:400px;border-radius:50%%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 16px #FFE600,0 80px 100px -30px rgba(40,30,20,.35);%s"><img src="%sclaude.png" style="width:170px"><div style="font-weight:900;font-size:40px;margin-top:6px">Claude</div><div class="serif" style="font-size:34px;color:#8A857D">une seule commande</div></div>'%(HUB[0]-200,HUB[1]-200,hubop,A_LOGO)
    for i,(x,y,src,col) in enumerate(OUTS):
        o='' if (lit or act=='out') else 'opacity:.3;filter:blur(1.5px);'
        h+='<div class="abs" style="left:%dpx;top:%dpx;width:500px;height:500px;border-radius:50%%;background:radial-gradient(circle,%s66 0,transparent 66%%);%s"></div>'%(x-250,y-210,col,o)
        h+='<div class="abs sh" style="left:%dpx;top:%dpx;width:380px;height:475px;border-radius:30px;overflow:hidden;background:#fff;transform:perspective(1600px) rotateY(%ddeg) rotateZ(%ddeg);%s"><img src="%s" style="width:100%%;height:100%%;object-fit:cover"></div>'%(x-190,y-238,(14,0,-14)[i],(-3,0,3)[i],o,src)
    return h
def frame(cx,cy,s,act,lit,extra,fy=1030):
    tx=540-cx*s; ty=fy-cy*s
    return '<div class="abs" style="inset:0;overflow:hidden"><div class="abs" style="left:0;top:0;width:1500px;height:2700px;transform-origin:0 0;transform:translate(%.1fpx,%.1fpx) scale(%.3f)">%s</div></div>'%(tx,ty,s,world(act,lit))+extra
T=title("Trois marques,","un seul système",66)
F={}
F[1]=frame(750,1350,.645,None,True,brand(7)+T+'<div class="cap" style="bottom:60px">Une seule commande</div>',fy=1040)
F[2]=frame(750,2080,.82,'out',False,T+cap('Trois marques. <b>Rien redessiné.</b>'),fy=1130)
F[3]=frame(260,520,1.5,'in0',False,T+prog(1,3,'LA FORME ET LE FOND')+cap('Le fond : <b>mes données</b>'),fy=900)
F[4]=frame(750,520,1.5,'in1',False,T+prog(2,3,'LA FORME ET LE FOND')+cap('La forme : <b>la charte</b>'),fy=900)
F[5]=frame(1240,520,1.5,'in2',False,T+prog(3,3,'LA FORME ET LE FOND')+cap('Puis <b>le modèle</b>'),fy=900)
cta='<div class="abs sh" style="left:90px;top:1560px;width:900px;height:120px;border-radius:70px;background:#fff;z-index:75;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">carrousel<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'+cursor(880,1620)
F[6]=frame(750,1350,.56,None,True,T+cta+'<div class="cap" style="bottom:60px">Commente « <b>carrousel</b> »</div>',fy=930)
for k,v in F.items(): open(os.path.join(OUT,'opt18-%d.html'%k),'w').write(page(v,bgcss=BG))
print(len(F))
