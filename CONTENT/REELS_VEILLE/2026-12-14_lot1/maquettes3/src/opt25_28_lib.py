import os
ROOT='file:///home/user/reflex-ia/CONTENT/'
OUT=os.path.dirname(os.path.abspath(__file__))
A_LOGO=ROOT+'2026-12-11_reel-claude-cloud-liberte/assets/logos/'
A_CF=ROOT+'2026-12-14_reel-carousel-factory-v7/assets/slides/'
INK='#1B1A18'; Y='#FFE600'   # Y = curseur pixel uniquement
PAL={
 'green':dict(bg='radial-gradient(1000px 800px at 100% 0%,#DDF1E3 0,transparent 70%),radial-gradient(900px 800px at 0% 90%,#EAF6DF 0,transparent 70%),#F2F8F3',
   hl='#BFE6C8',hl2='#8FD3A5',dark='#1F5E3B',dot='#C9DFCE',plate='#D9EADC',shc='30,80,50',tint='#EEF8F0',glow='143,211,165'),
 'blue':dict(bg='radial-gradient(900px 900px at 90% 5%,#CFE0FA 0,transparent 65%),radial-gradient(900px 900px at 0% 85%,#DCE3FA 0,transparent 65%),linear-gradient(165deg,#E6EEFC,#F5F8FF 50%,#E9EEFB)',
   hl='#BCD3F6',hl2='#7FA8EE',dark='#234A8A',dot='#C6D5EE',plate='#D3E0F6',shc='25,55,120',tint='#EAF1FD',glow='127,168,238'),
 'violet':dict(bg='radial-gradient(1000px 800px at 0% 0%,#E6DEFA 0,transparent 70%),radial-gradient(1000px 900px at 100% 100%,#ECE6FA 0,transparent 70%),#F4F0FB',
   hl='#D5CAF5',hl2='#A794EA',dark='#4A3A8F',dot='#D6CDEE',plate='#E1D9F6',shc='60,40,120',tint='#F1ECFC',glow='167,148,234'),
 'coral':dict(bg='radial-gradient(900px 900px at 100% 0%,#FAD3C8 0,transparent 65%),radial-gradient(900px 900px at 0% 90%,#FBDDD3 0,transparent 65%),linear-gradient(160deg,#FDEEE9,#FFF6F2 50%,#FCE9E3)',
   hl='#F7C6BA',hl2='#EE8E7B',dark='#9A3A2A',dot='#F0D3CA',plate='#F6D6CC',shc='130,50,35',tint='#FFF0EB',glow='238,142,123'),
}
def base(P,S):
    p=PAL[P]
    if S=='A':
        sh='0 70px 90px -30px rgba(%s,.26),0 22px 34px -10px rgba(%s,.18),0 3px 5px rgba(%s,.14)'%((p['shc'],)*3)
        sh2='0 30px 50px -16px rgba(%s,.24),0 8px 14px -4px rgba(%s,.16)'%((p['shc'],)*2)
        card='#fff'
        hlcss='.hl{background:var(--hl);padding:0 14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}'
    else:
        sh='0 100px 120px -34px rgba(%s,.42),0 40px 50px -14px rgba(%s,.30),0 10px 14px -4px rgba(%s,.22),inset 0 0 0 2px rgba(255,255,255,.9)'%((p['shc'],)*3)
        sh2='0 40px 60px -18px rgba(%s,.38),0 12px 18px -6px rgba(%s,.26),inset 0 0 0 2px rgba(255,255,255,.9)'%((p['shc'],)*2)
        card='linear-gradient(160deg,#fff 0%%,%s 100%%)'%p['tint']
        hlcss='.hl{background:linear-gradient(transparent 10%,var(--hl) 10% 94%,transparent 94%);padding:0 16px;-webkit-box-decoration-break:clone;box-decoration-break:clone;transform:rotate(-1.2deg);display:inline-block}'
    css='''
*{box-sizing:border-box;margin:0;padding:0}
:root{--hl:%(hl)s;--hl2:%(hl2)s;--dark:%(dark)s;--card:%(card)s;--shc:%(shc)s}
html,body{width:1080px;height:1920px;overflow:hidden;font-family:'Inter',sans-serif;color:#1B1A18;position:relative}
.abs{position:absolute}
.sh{box-shadow:%(sh)s}.sh2{box-shadow:%(sh2)s}
.ttl{position:absolute;left:40px;right:40px;top:128px;font-weight:900;font-size:70px;line-height:1.08;letter-spacing:-.02em;text-transform:uppercase;text-align:center;z-index:60}
%(hlcss)s
.serif{font-family:'Caladea',serif;font-style:italic;font-weight:400}
.cap{position:absolute;left:50%%;transform:translateX(-50%%);bottom:205px;background:#1B1A18;color:#fff;padding:20px 38px;border-radius:28px;font-weight:700;font-size:42px;white-space:nowrap;z-index:80;box-shadow:0 18px 30px -10px rgba(0,0,0,.35)}
.cap b{color:var(--hl)}
.prog{position:absolute;left:60px;right:60px;top:56px;z-index:70;display:flex;align-items:center;gap:18px;font-size:26px;font-weight:800;letter-spacing:.16em;color:#1B1A18}
.prog .seg{flex:1;display:flex;gap:8px}.prog .seg i{flex:1;height:14px;border-radius:8px;background:%(dot)s}.prog .seg i.on{background:var(--dark)}.prog .seg i.cur{background:var(--hl2);box-shadow:0 0 0 3px #1B1A18}
.brand{position:absolute;top:62px;left:50%%;transform:translateX(-50%%);display:flex;gap:16px;z-index:70}
.brand span{padding:16px 30px;border-radius:40px;font-weight:900;font-size:34px;letter-spacing:.02em;box-shadow:0 12px 22px -8px rgba(%(shc)s,.3)}
.cur{position:absolute;z-index:90;filter:drop-shadow(6px 10px 6px rgba(0,0,0,.28))}
'''%dict(p,card=card,sh=sh,sh2=sh2,hlcss=hlcss)
    return css
rows=["X","XX","X1X","X11X","X111X","X1111X","X11111X","X111111X","X1111111X","X11111XXXX","X11X11X","X1X.X11X","XX..X11X","X....X11X",".....X11X","......XX"]
def cursor(x,y,s=8):
    r=''
    for j,row in enumerate(rows):
        for i,c in enumerate(row):
            if c in 'X1': r+='<rect x="%d" y="%d" width="1" height="1" fill="%s"/>'%(i,j,INK if c=='X' else Y)
    return '<svg class="cur" style="left:%dpx;top:%dpx" width="%d" height="%d" viewBox="0 0 10 16" shape-rendering="crispEdges">%s</svg>'%(x,y,10*s,16*s,r)
def page(body,P,S):
    p=PAL[P]
    extra=''
    if S=='B':
        extra='<div class="abs" style="inset:0;z-index:0;background:conic-gradient(from 195deg at 85%% 8%%,rgba(255,255,255,0) 0deg,rgba(255,255,255,.75) 14deg,rgba(255,255,255,0) 30deg,rgba(255,255,255,.55) 48deg,rgba(255,255,255,0) 66deg);opacity:.8"></div><div class="abs" style="left:-250px;top:1100px;width:900px;height:900px;border-radius:50%%;background:rgb(%s);opacity:.22;filter:blur(120px)"></div>'%p['glow']
    return '<!doctype html><html><head><meta charset="utf-8"><style>%s body{background:%s}</style></head><body>%s%s</body></html>'%(base(P,S),p['bg'],extra,body)
def title(l1,l2,fs=66): return '<div class="ttl" style="font-size:%dpx">%s<br><span class="hl">%s</span></div>'%(fs,l1,l2)
def prog(n,tot,label='ÉTAPE'):
    segs=''.join('<i class="%s"></i>'%('on' if i<n-1 else 'cur' if i==n-1 else '') for i in range(tot))
    return '<div class="prog"><span>%s %d/%d</span><div class="seg">%s</div></div>'%(label,n,tot,segs)
def brand(n): return '<div class="brand"><span style="background:#fff">REFLEX<em style="color:#E84393;font-style:normal">•</em>IA</span><span style="background:var(--hl)">N°%d</span></div>'%n
def cap(h): return '<div class="cap">%s</div>'%h
def skel(w,h=22,c='#E6E0EE',r=12,mb=14): return '<div style="width:%dpx;height:%dpx;border-radius:%dpx;background:%s;margin-bottom:%dpx"></div>'%(w,h,r,c,mb)
