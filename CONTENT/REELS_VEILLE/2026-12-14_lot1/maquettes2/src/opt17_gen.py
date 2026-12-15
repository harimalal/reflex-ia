from opt16_20_lib import *
BG='background:radial-gradient(900px 700px at 100% 0%,#E9F0F4 0,transparent 70%),radial-gradient(900px 800px at 0% 80%,#F3ECDF 0,transparent 70%),#F7F5F0'
N=[(350,330,'chrome','Ton navigateur ou ton téléphone','tu lances d\'où tu veux'),
   (1050,950,'claude','Claude Code sur le cloud','un ordinateur travaille pour toi'),
   (350,1600,'notion','Notion','activité, clients, calendrier'),
   (1050,2250,'github','GitHub','le code et les contenus'),
   (350,2900,'cloudflare','Cloudflare','publie, avec prévisualisation'),
   (1050,3500,'astro','Astro + tes skills','le site et tes skills')]
CHIPS={1:[('Navigateur',-250,-250,-5),('Téléphone',150,250,4)],2:[('Ordinateur fermé ✓',-420,230,-4),('Il continue de tourner',60,260,3)],
 3:[('Activité',-250,-250,-4),('Clients',150,-210,3),('Calendrier éditorial',-300,250,-2)],4:[('Code',-260,-240,-3),('Contenus',120,260,3)],
 5:[('Prévisualisation avant la mise en ligne',-300,260,-2)],6:[('Blog Factory',-380,260,-3),('Carousel Factory',-60,300,2),('Content Factory',-260,370,-1)]}
def world(active,lit_all=False):
    h=''
    # fond canvas à points + plaques arrière
    h+='<div class="abs" style="left:0;top:0;width:1400px;height:3950px;background-image:radial-gradient(#D9CFBF 3px,transparent 3.5px);background-size:70px 70px;opacity:.7"></div>'
    for i,(x,y,l,t,sub) in enumerate(N):
        o='' if (lit_all or active==i+1) else 'opacity:.28;filter:blur(1.5px);'
        h+='<div class="abs" style="left:%dpx;top:%dpx;width:440px;height:320px;border-radius:50px;background:#EAE0CF;filter:blur(5px);opacity:.8;transform:perspective(1600px) rotateX(10deg) rotateY(%ddeg)"></div>'%(x-160,y-90,-12 if i%2==0 else 12)
    # chemin
    d=''
    segs=[]
    for i in range(len(N)-1):
        (x1,y1,*_),(x2,y2,*_)=N[i],N[i+1]; m=(y1+y2)/2
        segs.append('M%d,%d C %d,%d %d,%d %d,%d'%(x1,y1,x1,m,x2,m,x2,y2))
    svg='<svg class="abs" style="left:0;top:0" width="1400" height="3950" viewBox="0 0 1400 3950">'
    for i,sg in enumerate(segs):
        on=lit_all or (i+1)<=active-0 and i+2<=active+0 or (i+2)<=active
        lit=lit_all or (i+2)<=active
        svg+='<path d="%s" stroke="#1B1A18" stroke-width="6" fill="none" stroke-dasharray="4 18" stroke-linecap="round" opacity=".5"/>'%sg
        if lit: svg+='<path d="%s" stroke="#FFE600" stroke-width="30" fill="none" stroke-linecap="round" opacity=".9"/><path d="%s" stroke="#1B1A18" stroke-width="5" fill="none" stroke-linecap="round"/>'%(sg,sg)
    svg+='</svg>'
    h+=svg
    for i,(x,y,l,t,sub) in enumerate(N):
        a=(lit_all or active==i+1)
        o='' if a else 'opacity:.3;filter:blur(1.2px);'
        ring='box-shadow:0 0 0 10px #FFE600,0 80px 100px -30px rgba(40,30,20,.35),0 22px 34px -10px rgba(40,30,20,.22);' if (active==i+1 and not lit_all) else ''
        card='<div class="abs sh" style="left:%dpx;top:%dpx;width:440px;height:320px;border-radius:46px;background:#fff;transform:perspective(1600px) rotateX(10deg) rotateY(%ddeg);%s%s">'%(x-220,y-160,-12 if i%2==0 else 12,ring,o)
        card+='<div style="position:absolute;left:-34px;top:-34px;width:100px;height:100px;border-radius:50%%;background:#1B1A18;color:#FFE600;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 22px -6px rgba(0,0,0,.4)">%d</div>'%(i+1)
        card+='<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%%;text-align:center;padding:0 24px"><img src="%s%s.png" style="width:150px;height:150px;object-fit:contain;margin-bottom:12px"><div style="font-weight:900;font-size:38px;line-height:1.05">%s</div><div class="serif" style="font-size:30px;color:#8A857D;margin-top:6px">%s</div></div></div>'%(A_LOGO,l,t,sub)
        h+=card
        for (txt,dx,dy,rot) in CHIPS.get(i+1,[]):
            h+='<div class="abs sh2" style="left:%dpx;top:%dpx;background:#fff;border-radius:30px;padding:14px 26px;font-weight:800;font-size:34px;white-space:nowrap;transform:rotate(%ddeg);%s">%s</div>'%(x+dx,y+dy,rot,o,txt)
    # résultat : téléphone « livrable prêt »
    h+='<div class="abs sh" style="left:90px;top:3260px;width:300px;height:520px;border-radius:50px;background:#fff;border:10px solid #1B1A18;transform:perspective(1600px) rotateX(8deg) rotateY(14deg);%s"><div style="padding:60px 24px;text-align:center"><div style="width:110px;height:110px;margin:0 auto 24px;border-radius:50%%;background:#2E9E5B;color:#fff;font-weight:900;font-size:70px;line-height:110px">✓</div><div style="font-weight:900;font-size:44px;line-height:1.05">Livrable prêt</div><div class="serif" style="font-size:30px;color:#8A857D;margin-top:12px">validé par toi</div></div></div>'%('' if lit_all else 'opacity:.3;')
    return h
def frame(cx,cy,s,active,lit_all,extra,fy=1040):
    tx=540-cx*s; ty=fy-cy*s
    return '<div class="abs" style="inset:0;overflow:hidden"><div class="abs" style="left:0;top:0;width:1400px;height:3950px;transform-origin:0 0;transform:translate(%.1fpx,%.1fpx) scale(%.3f)">%s</div></div>'%(tx,ty,s,world(active,lit_all))+extra
T=title("Ne reste plus","esclave de l'IA",66)
F={}
F[1]=frame(700,1975,.40,0,True,brand(24)+T+'<div class="cap" style="bottom:60px">Claude Code sur le <b>cloud</b></div>',fy=1010)
F[2]=frame(700,660,.88,2,False,T+prog(2,6)+cap('Ferme ton ordinateur : <b>ça continue</b>'),fy=1080)
F[3]=frame(350,1600,1.5,3,False,T+prog(3,6)+cap('Notion organise ton <b>activité</b>'))
F[4]=frame(1050,2250,1.5,4,False,T+prog(4,6)+cap('GitHub stocke <b>le code</b> et les contenus'))
F[5]=frame(350,2900,1.5,5,False,T+prog(5,6)+cap('Cloudflare publie, avec <b>prévisualisation</b>'))
cta='<div class="abs sh" style="left:90px;top:1560px;width:900px;height:120px;border-radius:70px;background:#fff;z-index:75;display:flex;align-items:center;padding:0 24px 0 36px;gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:#E8DCCB"></div><div style="flex:1;font-weight:700;font-size:44px">cloud<span style="display:inline-block;width:4px;height:48px;background:#1B1A18;margin-left:6px;vertical-align:middle"></span></div><div style="font-weight:900;font-size:40px;color:#2E8BFF">Publier</div></div>'+cursor(880,1620)
F[6]=frame(700,1975,.335,6,True,T+prog(6,6)+cta+'<div class="cap" style="bottom:60px">Commente « <b>cloud</b> »</div>',fy=900)
for k,v in F.items(): open(os.path.join(OUT,'opt17-%d.html'%k),'w').write(page(v,bgcss=BG))
print(len(F))
