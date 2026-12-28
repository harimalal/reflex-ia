"""Badge en lettres vectorielles + polos de couleurs différentes. python3 finition.py"""
import re,colorsys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
import subprocess
F=TTFont(subprocess.check_output(['fc-match','-f','%{file}','Liberation Serif:bold']).decode())
gs=F.getGlyphSet();cm=F.getBestCmap()
def mot(t,cx,y,larg):
    d='';x=0
    for ch in t:
        g=cm[ord(ch)];p=SVGPathPen(gs);gs[g].draw(p);d+=f'<path transform="translate({x},0)" d="{p.getCommands()}"/>';x+=gs[g].width
    k=larg/x
    return f'<g fill="#a98445" transform="translate({cx-larg/2:.0f},{y}) scale({k:.4f},{-k:.4f})">{d}</g>'
s=open('v6/f4.svg').read()
fonds=re.findall(r'fill="#([0-9a-fA-F]{6})"',s)
def hsv(h):return colorsys.rgb_to_hsv(*(int(h[i:i+2],16)/255 for i in (0,2,4)))
clair=max(set(f for f in fonds if .03<hsv(f)[1]<.14 and hsv(f)[2]>.85 and .02<hsv(f)[0]<.16),key=fonds.count,default='ebe3d9')
badge=f'<rect x="1586" y="2412" width="404" height="100" rx="6" fill="#{clair}"/>'+mot('millésime',1789,2484,350)
s=s.replace('</svg>',badge+'</svg>');open('v6/f4.svg','w').write(s)
bleus=sorted({f for f in fonds if .55<hsv(f)[0]<.68 and hsv(f)[1]>.3})
ref=max(hsv(f)[2] for f in bleus)
for nom,(h,sat,val) in {'vert':(.43,.45,.62),'bordeaux':(.96,.68,.50),'ciel':(.57,.42,.82)}.items():
    t=s
    for f in bleus:
        r=colorsys.hsv_to_rgb(h,sat,min(1,val*hsv(f)[2]/ref));t=t.replace('#'+f,'#%02x%02x%02x'%tuple(int(x*255) for x in r))
    open(f'v6/f4-{nom}.svg','w').write(t)
print('badge',clair,'bleus',bleus)
