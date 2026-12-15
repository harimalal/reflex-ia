from opt25_28_lib import *
# ---------- monde 17 : Claude Code sur le cloud ----------
NL=[(350,330,'chrome','Ton navigateur ou ton téléphone',"tu lances d'où tu veux"),
 (1050,950,'claude','Claude Code sur le cloud','un ordinateur travaille pour toi'),
 (350,1600,'notion','Notion','activité, clients, calendrier'),
 (1050,2250,'github','GitHub','le code et les contenus'),
 (350,2900,'cloudflare','Cloudflare','publie, avec prévisualisation'),
 (1050,3500,'astro','Astro + tes skills','le site et tes skills')]
XS=[330,1070]
NO=[(XS[i%2],330+330*i)+NL[i][2:] for i in range(6)]
CHIPS={1:[('Navigateur',-250,-250,-5),('Téléphone',150,250,4)],2:[('Ordinateur fermé ✓',-420,230,-4),('Il continue de tourner',60,260,3)],
 3:[('Activité',-250,-250,-4),('Clients',150,-210,3),('Calendrier éditorial',-300,250,-2)],4:[('Code',-260,-240,-3),('Contenus',120,260,3)],
 5:[('Prévisualisation avant la mise en ligne',-300,260,-2)],6:[('Blog Factory',-380,260,-3),('Carousel Factory',-60,300,2),('Content Factory',-260,370,-1)]}
def path17(N,lit_n,P,S,W,H):
    p=PAL[P]; svg='<svg class="abs" style="left:0;top:0" width="%d" height="%d" viewBox="0 0 %d %d"><defs><filter id="gl"><feGaussianBlur stdDeviation="10"/></filter></defs>'%(W,H,W,H)
    for i in range(len(N)-1):
        (x1,y1,*_),(x2,y2,*_)=N[i],N[i+1]; m=(y1+y2)/2
        sg='M%d,%d C %d,%d %d,%d %d,%d'%(x1,y1,x1,m,x2,m,x2,y2)
        svg+='<path d="%s" stroke="#1B1A18" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round" opacity=".45"/>'%sg
        if i+2<=lit_n:
            if S=='B': svg+='<path d="%s" stroke="%s" stroke-width="44" fill="none" stroke-linecap="round" opacity=".8" filter="url(#gl)"/>'%(sg,p['hl2'])
            svg+='<path d="%s" stroke="%s" stroke-width="30" fill="none" stroke-linecap="round" opacity=".95"/><path d="%s" stroke="#1B1A18" stroke-width="5" fill="none" stroke-linecap="round"/>'%(sg,p['hl2'],sg)
    return svg+'</svg>'
def world17(P,S,active,lit_all,ov=False):
    p=PAL[P]; N=NO if ov else NL; W,H=1400,(2500 if ov else 3950)
    h=''
    if S=='A': h+='<div class="abs" style="left:0;top:0;width:%dpx;height:%dpx;background-image:radial-gradient(%s 3px,transparent 3.5px);background-size:70px 70px;opacity:.8"></div>'%(W,H,p['dot'])
    else: h+='<div class="abs" style="left:0;top:0;width:%dpx;height:%dpx;background-image:linear-gradient(%s 2px,transparent 2px),linear-gradient(90deg,%s 2px,transparent 2px);background-size:90px 90px;opacity:.55"></div>'%(W,H,p['dot'],p['dot'])
    for i,(x,y,l,t,sub) in enumerate(N):
        rot=-12 if i%2==0 else 12
        if S=='A': h+='<div class="abs" style="left:%dpx;top:%dpx;width:440px;height:320px;border-radius:50px;background:%s;filter:blur(5px);opacity:.8;transform:perspective(1600px) rotateX(10deg) rotateY(%ddeg)"></div>'%(x-160,y-90,p['plate'],rot)
        else: h+='<div class="abs" style="left:%dpx;top:%dpx;width:440px;height:320px;border-radius:34px;background:rgba(%s,.45);transform:perspective(1600px) rotateX(10deg) rotateY(%ddeg)"></div><div class="abs" style="left:%dpx;top:%dpx;width:440px;height:320px;border-radius:34px;background:rgba(255,255,255,.55);transform:perspective(1600px) rotateX(10deg) rotateY(%ddeg)"></div>'%(x-186,y-124,p['glow'],rot,x-203,y-107,rot)
    h+=path17(N,6 if lit_all else active,P,S,W,H)
    rad=46 if S=='A' else 30
    for i,(x,y,l,t,sub) in enumerate(N):
        a=(lit_all or active==i+1); o='' if a else 'opacity:.3;filter:blur(1.2px);'
        ring='box-shadow:0 0 0 10px %s,0 80px 100px -30px rgba(%s,.35),0 22px 34px -10px rgba(%s,.22);'%(p['hl2'],p['shc'],p['shc']) if (active==i+1 and not lit_all) else ''
        rot=-12 if i%2==0 else 12
        c='<div class="abs sh" style="left:%dpx;top:%dpx;width:440px;height:320px;border-radius:%dpx;background:var(--card);transform:perspective(1600px) rotateX(10deg) rotateY(%ddeg);%s%s">'%(x-220,y-160,rad,rot,ring,o)
        c+='<div style="position:absolute;left:-34px;top:-34px;width:100px;height:100px;border-radius:50%%;background:#1B1A18;color:%s;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 22px -6px rgba(0,0,0,.4)">%d</div>'%(p['hl'],i+1)
        c+='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%%;text-align:center;padding:0 24px"><img src="%s%s.png" style="width:150px;height:150px;object-fit:contain;margin-bottom:12px"><div style="font-weight:900;font-size:38px;line-height:1.05">%s</div><div class="serif" style="font-size:30px;color:#6F6A78;margin-top:6px">%s</div></div></div>'%(A_LOGO,l,t,sub)
        h+=c
        if not ov:
            for (txt,dx,dy,r) in CHIPS.get(i+1,[]):
                h+='<div class="abs sh2" style="left:%dpx;top:%dpx;background:%s;border-radius:30px;padding:14px 26px;font-weight:800;font-size:34px;white-space:nowrap;transform:rotate(%ddeg);%s">%s</div>'%(x+dx,y+dx*0+dy,'#fff' if S=='A' else p['tint'],r,o,txt)
    if ov: px,py=140,1880
    else: px,py=90,3260
    h+='<div class="abs sh" style="left:%dpx;top:%dpx;width:300px;height:520px;border-radius:50px;background:var(--card);border:10px solid #1B1A18;transform:perspective(1600px) rotateX(8deg) rotateY(14deg);%s"><div style="padding:60px 24px;text-align:center"><div style="width:110px;height:110px;margin:0 auto 24px;border-radius:50%%;background:#2E9E5B;color:#fff;font-weight:900;font-size:70px;line-height:110px">✓</div><div style="font-weight:900;font-size:44px;line-height:1.05">Livrable prêt</div><div class="serif" style="font-size:30px;color:#6F6A78;margin-top:12px">validé par toi</div></div></div>'%(px,py,'' if (lit_all or ov) else 'opacity:.3;')
    return h,W,H
def frame17(P,S,cx,cy,s,active,lit_all,extra,fy=1040,ov=False):
    h,W,H=world17(P,S,active,lit_all,ov)
    tx=540-cx*s; ty=fy-cy*s
    return '<div class="abs" style="inset:0;overflow:hidden;z-index:1"><div class="abs" style="left:0;top:0;width:%dpx;height:%dpx;transform-origin:0 0;transform:translate(%.1fpx,%.1fpx) scale(%.3f)">%s</div></div>'%(W,H,tx,ty,s,h)+extra
def cta(word,P):
    return '<div class="abs sh" style="left:90px;top:1560px;width:900px;height:120px;border-radius:70px;background:var(--card);z-index:75;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%%;background:var(--hl)"></div><div style="flex:1;font-weight:700;font-size:44px">%s<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:var(--dark)">Publier</div></div>'%word+cursor(880,1620)
def build17(n,P,S):
    T=title("Ne reste plus","esclave de l'IA",66)
    F={}
    F[1]=frame17(P,S,700,1265,.64,0,True,brand(24)+T+'<div class="cap" style="bottom:60px">Claude Code sur le <b>cloud</b></div>',fy=1030,ov=True)
    F[2]=frame17(P,S,700,660,.88,2,False,T+prog(2,6)+cap('Ferme ton ordinateur : <b>ça continue</b>'),fy=1080)
    F[3]=frame17(P,S,350,1600,1.5,3,False,T+prog(3,6)+cap('Notion organise ton <b>activité</b>'))
    F[4]=frame17(P,S,1050,2250,1.5,4,False,T+prog(4,6)+cap('GitHub stocke <b>le code</b> et les contenus'))
    F[5]=frame17(P,S,350,2900,1.5,5,False,T+prog(5,6)+cap('Cloudflare publie, avec <b>prévisualisation</b>'))
    F[6]=frame17(P,S,700,1265,.55,6,True,T+prog(6,6)+cta('cloud',P)+'<div class="cap" style="bottom:60px">Commente « <b>cloud</b> »</div>',fy=932,ov=True)
    for k,v in F.items(): open(os.path.join(OUT,'opt%d-%d.html'%(n,k)),'w').write(page(v,P,S))
# ---------- monde 18 : Carousel Factory ----------
SL=lambda n: A_CF+n
IN=[(260,470),(750,470),(1240,470)]; HUB=(750,1280)
OUTS=[(260,2080,SL('r01.jpg')),(750,2080,SL('f102.jpg')),(1240,2080,SL('e01.jpg'))]
def card_in(i,x,y,act,dim,P,S):
    p=PAL[P]; rad=44 if S=='A' else 28
    glow=''
    if act: glow='<div class="abs" style="left:%dpx;top:%dpx;width:900px;height:900px;border-radius:50%%;background:radial-gradient(circle,rgba(%s,.6) 0,transparent 65%%)"></div>'%(x-450,y-450,p['glow'])
    lab='font-weight:900;font-size:30px;letter-spacing:.14em;color:#6F6A78;margin-bottom:18px'
    if i==0:
        inner='<div style="padding:34px"><div style="%s">LE FOND</div><div style="font-weight:900;font-size:56px;line-height:1.02;margin-bottom:20px">Mes données</div>'%lab+skel(360,20)+skel(300,20)+skel(340,20,mb=22)+'<div style="display:flex;gap:14px"><img src="%s" style="width:178px;height:220px;object-fit:cover;border-radius:20px"><img src="%s" style="width:178px;height:220px;object-fit:cover;border-radius:20px"></div><div class="serif" style="font-size:36px;margin-top:20px">le texte, les photos, l\'angle</div></div>'%(SL('f102.jpg'),SL('f301.jpg'))
    elif i==1:
        pal=[('Outils IA',['#FFD84A','#6C5CE7','#1B1A18']),('Confitures',['#E8742A','#C2185B','#4A1942']),('Coaching',['#2E9E5B','#BFE8CF','#F6F1E6'])]
        inner='<div style="padding:34px"><div style="%s">LA FORME · 1</div><div style="font-weight:900;font-size:56px;line-height:1.02;margin-bottom:22px">La charte</div>'%lab
        for nm,cs in pal:
            inner+='<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px"><div style="font-weight:800;font-size:28px;width:150px">%s</div>'%nm+''.join('<div style="width:80px;height:80px;border-radius:22px;background:%s;box-shadow:0 10px 16px -6px rgba(0,0,0,.3)"></div>'%c for c in cs)+'</div>'
        inner+='<div class="serif" style="font-size:36px;margin-top:8px">couleurs, police, logo</div></div>'
    else:
        names=[('Liste','f102.jpg'),('Pas à pas','f201.jpg'),('Coulisses','f401.jpg'),('Pédagogie','f501.jpg')]
        inner='<div style="padding:34px"><div style="%s">LA FORME · 2</div><div style="font-weight:900;font-size:56px;line-height:1.02;margin-bottom:20px">Le modèle</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">'%lab+''.join('<div><img src="%s" style="width:178px;height:150px;object-fit:cover;border-radius:18px;display:block"><div style="font-weight:800;font-size:26px;margin-top:6px">%s</div></div>'%(SL(f),nm) for nm,f in names)+'</div></div>'
    base='left:%dpx;top:%dpx;width:440px;height:640px;border-radius:%dpx;background:var(--card);transform:perspective(1600px) rotateX(8deg) rotateY(%ddeg);'%(x-220,y-300,rad,(-14,0,14)[i])
    back=''
    if S=='B': back='<div class="abs" style="left:%dpx;top:%dpx;width:440px;height:640px;border-radius:%dpx;background:rgba(%s,.45);transform:perspective(1600px) rotateX(8deg) rotateY(%ddeg)"></div>'%(x-198,y-268,rad,p['glow'],(-14,0,14)[i])
    return glow+back+'<div class="abs sh" style="%s%s">%s</div>'%(base,dim,inner)
def world18(P,S,act,lit):
    p=PAL[P]; W,H=1500,2700
    h=''
    if S=='A': h+='<div class="abs" style="left:0;top:0;width:%dpx;height:%dpx;background-image:radial-gradient(%s 3px,transparent 3.5px);background-size:70px 70px;opacity:.8"></div>'%(W,H,p['dot'])
    else: h+='<div class="abs" style="left:0;top:0;width:%dpx;height:%dpx;background-image:linear-gradient(%s 2px,transparent 2px),linear-gradient(90deg,%s 2px,transparent 2px);background-size:90px 90px;opacity:.55"></div>'%(W,H,p['dot'],p['dot'])
    svg='<svg class="abs" style="left:0;top:0" width="%d" height="%d"><defs><filter id="gl"><feGaussianBlur stdDeviation="10"/></filter></defs>'%(W,H)
    def seg(sg,on):
        s_='<path d="%s" stroke="#1B1A18" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round" opacity=".45"/>'%sg
        op='.95' if on else '.28'
        if S=='B' and on: s_+='<path d="%s" stroke="%s" stroke-width="44" fill="none" stroke-linecap="round" opacity=".8" filter="url(#gl)"/>'%(sg,p['hl2'])
        return s_+'<path d="%s" stroke="%s" stroke-width="26" fill="none" stroke-linecap="round" opacity="%s"/>'%(sg,p['hl2'],op)
    for x,y in IN: svg+=seg('M%d,%d C %d,%d %d,%d %d,%d'%(x,y+280,x,900,HUB[0],980,HUB[0],HUB[1]-200),lit)
    for x,y,_ in OUTS: svg+=seg('M%d,%d C %d,%d %d,%d %d,%d'%(HUB[0],HUB[1]+200,HUB[0],1700,x,1700,x,y-300),lit or act=='out')
    h+=svg+'</svg>'
    for i,(x,y) in enumerate(IN):
        a=(act=='in%d'%i)
        h+=card_in(i,x,y,a,'' if (lit or a) else 'opacity:.3;filter:blur(1.5px);',P,S)
    hubop='' if (lit or act=='hub') else 'opacity:.35;filter:blur(1px);'
    h+='<div class="abs sh" style="left:%dpx;top:%dpx;width:400px;height:400px;border-radius:50%%;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 0 0 16px %s,0 80px 100px -30px rgba(%s,.35);%s"><img src="%sclaude.png" style="width:170px"><div style="font-weight:900;font-size:40px;margin-top:6px">Claude</div><div class="serif" style="font-size:34px;color:#6F6A78">une seule commande</div></div>'%(HUB[0]-200,HUB[1]-200,p['hl2'],p['shc'],hubop,A_LOGO)
    cols=[p['hl2'],'#E8742A','#2E9E5B']
    for i,(x,y,src) in enumerate(OUTS):
        o='' if (lit or act=='out') else 'opacity:.3;filter:blur(1.5px);'
        h+='<div class="abs" style="left:%dpx;top:%dpx;width:500px;height:500px;border-radius:50%%;background:radial-gradient(circle,%s66 0,transparent 66%%);%s"></div>'%(x-250,y-210,cols[i],o)
        h+='<div class="abs sh" style="left:%dpx;top:%dpx;width:380px;height:475px;border-radius:30px;overflow:hidden;background:#fff;transform:perspective(1600px) rotateY(%ddeg) rotateZ(%ddeg);%s"><img src="%s" style="width:100%%;height:100%%;object-fit:cover"></div>'%(x-190,y-238,(14,0,-14)[i],(-3,0,3)[i],o,src)
    return h,W,H
def frame18(P,S,cx,cy,s,act,lit,extra,fy=1030):
    h,W,H=world18(P,S,act,lit)
    tx=540-cx*s; ty=fy-cy*s
    return '<div class="abs" style="inset:0;overflow:hidden;z-index:1"><div class="abs" style="left:0;top:0;width:%dpx;height:%dpx;transform-origin:0 0;transform:translate(%.1fpx,%.1fpx) scale(%.3f)">%s</div></div>'%(W,H,tx,ty,s,h)+extra
def build18(n,P,S):
    T=title("Trois marques,","un seul système",66)
    F={}
    F[1]=frame18(P,S,750,1350,.6,None,True,brand(7)+T+'<div class="cap" style="bottom:60px">Une seule commande</div>',fy=1080)
    F[2]=frame18(P,S,750,2080,.82,'out',False,T+cap('Trois marques. <b>Rien redessiné.</b>'),fy=1130)
    F[3]=frame18(P,S,260,520,1.5,'in0',False,T+prog(1,3,'LA FORME ET LE FOND')+cap('Le fond : <b>mes données</b>'),fy=900)
    F[4]=frame18(P,S,750,520,1.5,'in1',False,T+prog(2,3,'LA FORME ET LE FOND')+cap('La forme : <b>la charte</b>'),fy=900)
    F[5]=frame18(P,S,1240,520,1.5,'in2',False,T+prog(3,3,'LA FORME ET LE FOND')+cap('Puis <b>le modèle</b>'),fy=900)
    F[6]=frame18(P,S,750,1244,.52,None,True,T+cta('carrousel',P)+'<div class="cap" style="bottom:60px">Commente « <b>carrousel</b> »</div>',fy=919)
    for k,v in F.items(): open(os.path.join(OUT,'opt%d-%d.html'%(n,k)),'w').write(page(v,P,S))
build17(25,'green','A'); build17(26,'blue','B'); build18(27,'violet','A'); build18(28,'coral','B')
print('ok')
