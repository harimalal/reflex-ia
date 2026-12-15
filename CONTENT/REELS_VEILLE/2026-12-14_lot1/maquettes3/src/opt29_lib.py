import os
ROOT='file:///home/user/reflex-ia/CONTENT/'
OUT=os.path.dirname(os.path.abspath(__file__))
A_VENT=ROOT+'2026-12-10_reel-vendre-affaires-ia-v7/assets/'
A_LOGO=ROOT+'2026-12-11_reel-claude-cloud-liberte/assets/logos/'
A_CF=ROOT+'2026-12-14_reel-carousel-factory-v7/assets/slides/'
A_C3=ROOT+'2026-12-14_reel-carrousels-v7/assets/slides/'
A_NOT=ROOT+'2026-12-11_reel-notion-second-cerveau/assets/'
INK='#1B1A18'; INK2='#8A857D'; Y='#FFE600'; OK='#2E9E5B'; STOP='#D64545'

BASE='''
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden;font-family:'Inter',sans-serif;color:#1B1A18;position:relative}
.abs{position:absolute}
.sh{box-shadow:0 70px 90px -30px rgba(40,30,20,.28),0 22px 34px -10px rgba(40,30,20,.20),0 3px 5px rgba(40,30,20,.16)}
.sh2{box-shadow:0 30px 50px -16px rgba(40,30,20,.26),0 8px 14px -4px rgba(40,30,20,.18)}
.ttl{position:absolute;left:40px;right:40px;top:128px;font-weight:900;font-size:70px;line-height:1.02;letter-spacing:-.02em;text-transform:uppercase;text-align:center;z-index:60}
.hl{background:var(--hl);padding:0 14px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.serif{font-family:'Caladea',serif;font-style:italic;font-weight:400}
.cap{position:absolute;left:50%;transform:translateX(-50%);bottom:205px;background:#1B1A18;color:#fff;padding:20px 38px;border-radius:28px;font-weight:700;font-size:42px;white-space:nowrap;z-index:80;box-shadow:0 18px 30px -10px rgba(0,0,0,.35)}
.cap b{color:var(--capb)}
.prog{position:absolute;left:60px;right:60px;top:56px;z-index:70;display:flex;align-items:center;gap:18px;font-size:26px;font-weight:800;letter-spacing:.16em;color:#1B1A18}
.prog .seg{flex:1;display:flex;gap:8px}.prog .seg i{flex:1;height:14px;border-radius:8px;background:#E6DED2}.prog .seg i.on{background:#1B1A18}.prog .seg i.cur{background:var(--acc);box-shadow:0 0 0 3px #1B1A18}
.brand{position:absolute;top:62px;left:50%;transform:translateX(-50%);display:flex;gap:16px;z-index:70}
.brand span{padding:16px 30px;border-radius:40px;font-weight:900;font-size:34px;letter-spacing:.02em;box-shadow:0 12px 22px -8px rgba(40,30,20,.3)}
.cur{position:absolute;z-index:90;filter:drop-shadow(6px 10px 6px rgba(0,0,0,.28))}
.win{position:absolute;background:#fff;border-radius:34px;overflow:hidden}
.win .bar{height:84px;background:#F3EEE6;display:flex;align-items:flex-end;gap:10px;padding:0 24px;position:relative}
.win .dots{position:absolute;left:26px;top:20px;display:flex;gap:11px}.win .dots i{width:20px;height:20px;border-radius:50%;display:block}
.win .tab{padding:14px 30px;border-radius:18px 18px 0 0;font-weight:700;font-size:28px;color:#8A857D;background:#E9E2D6}
.win .tab.on{background:#fff;color:#1B1A18}
.chip{display:inline-flex;align-items:center;gap:12px;background:#fff;border-radius:26px;padding:16px 28px;font-weight:800;font-size:34px}
.ok{color:#2E9E5B}
'''
def bg(css): return css

def ext(color,n=16,dx=1,dy=1):
    return ','.join('%dpx %dpx 0 %s'%(dx*i,dy*i,color) for i in range(1,n+1))+',0 40px 50px rgba(40,30,20,.28)'

rows=["X","XX","X1X","X11X","X111X","X1111X","X11111X","X111111X","X1111111X","X11111XXXX","X11X11X","X1X.X11X","XX..X11X","X....X11X",".....X11X","......XX"]
def cursor(x,y,s=8):
    r=''
    for j,row in enumerate(rows):
        for i,c in enumerate(row):
            if c in 'X1': r+='<rect x="%d" y="%d" width="1" height="1" fill="%s"/>'%(i,j,INK if c=='X' else Y)
    return '<svg class="cur" style="left:%dpx;top:%dpx" width="%d" height="%d" viewBox="0 0 10 16" shape-rendering="crispEdges">%s</svg>'%(x,y,10*s,16*s,r)

PAL={}
def page(body,css='',bgcss='background:#FAF7F2'):
    root=':root{--hl:%s;--capb:%s;--acc:%s}'%(PAL['hl'],PAL['capb'],PAL['acc'])
    return '<!doctype html><html><head><meta charset="utf-8"><style>%s%s%s body{%s}</style></head><body>%s</body></html>'%(root,BASE,css,bgcss,body)

def img(src,x,y,w,h,rot='',blur=0,r=34,z=1,pos='center',extra='',sh='sh'):
    f='filter:blur(%dpx);'%blur if blur else ''
    return '<div class="abs %s" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:%dpx;overflow:hidden;background:#fff;transform:perspective(1800px) %s;z-index:%d;%s%s"><img src="%s" style="width:100%%;height:100%%;object-fit:cover;object-position:%s;display:block"></div>'%(sh,x,y,w,h,r,rot,z,f,extra,src,pos)

def box(inner,x,y,w,h,rot='',blur=0,r=34,bgc='#fff',z=1,extra='',sh='sh'):
    f='filter:blur(%dpx);'%blur if blur else ''
    return '<div class="abs %s" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;border-radius:%dpx;background:%s;transform:perspective(1800px) %s;z-index:%d;%s%s">%s</div>'%(sh,x,y,w,h,r,bgc,rot,z,f,extra,inner)

def window(x,y,w,h,tabs,active,inner,rot='',z=5):
    t=''.join('<div class="tab%s">%s</div>'%(' on' if i==active else '',n) for i,n in enumerate(tabs))
    return '<div class="win sh" style="left:%dpx;top:%dpx;width:%dpx;height:%dpx;transform:perspective(2000px) %s;z-index:%d"><div class="bar"><div class="dots"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i></div><div style="width:110px"></div>%s</div><div style="position:relative;height:%dpx">%s</div></div>'%(x,y,w,h,rot,z,t,h-84,inner)

def title(l1,l2=None,fs=70):
    s='<div class="ttl" style="font-size:%dpx">%s'%(fs,l1)
    if l2: s+='<br><span class="hl">%s</span>'%l2
    return s+'</div>'
def prog(n,tot,label='ÉTAPE'):
    segs=''.join('<i class="%s"></i>'%('on' if i<n-1 else 'cur' if i==n-1 else '') for i in range(tot))
    return '<div class="prog"><span>%s %d/%d</span><div class="seg">%s</div></div>'%(label,n,tot,segs)
def brand(n):
    return '<div class="brand"><span style="background:#fff">REFLEX<em style="color:#E84393;font-style:normal">•</em>IA</span><span style="background:var(--hl)">N°%d</span></div>'%n
def cap(h): return '<div class="cap">%s</div>'%h
def skel(w,h=22,c='#E6DED2',r=12,mb=14): return '<div style="width:%dpx;height:%dpx;border-radius:%dpx;background:%s;margin-bottom:%dpx"></div>'%(w,h,r,c,mb)
def lab(n,t):  # étiquette de planche
    return ''
