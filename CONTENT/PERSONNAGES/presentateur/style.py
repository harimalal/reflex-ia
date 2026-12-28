"""R royal (couronne) + textures de polo. POLICE=<CinzelDecorative 700 .woff2> python3 style.py g1"""
import re,sys,os,colorsys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
F=TTFont(os.environ['POLICE']);gs=F.getGlyphSet();g=gs[F.getBestCmap()[ord('R')]];p=SVGPathPen(gs);g.draw(p)
OR='#e2bd6c';NOIR='#140d05'
def blason(cx,cy,h=190):
    k=h/F['OS/2'].sCapHeight;w=g.width*k
    r=f'<g transform="translate({cx-w/2:.0f},{cy+h:.0f}) scale({k:.4f},{-k:.4f})"><path d="{p.getCommands()}" fill="{OR}" stroke="{NOIR}" stroke-width="{9/k:.0f}" paint-order="stroke"/></g>'
    c=f'<g fill="{OR}" stroke="{NOIR}" stroke-width="7" stroke-linejoin="round" transform="translate({cx},{cy-22})"><path d="M-70,0 L-84,-72 L-38,-38 L0,-94 L38,-38 L84,-72 L70,0 Z"/><rect x="-70" y="0" width="140" height="18" rx="6"/><circle cx="-84" cy="-78" r="10"/><circle cx="0" cy="-102" r="11"/><circle cx="84" cy="-78" r="10"/></g>'
    return c+r
def motif(n):
    def pat(w,h,corps,rot=0):return f'<pattern id="m" width="{w}" height="{h}" patternUnits="userSpaceOnUse" patternTransform="rotate({rot})">{corps}</pattern>'
    return {'pique':pat(26,26,'<circle cx="7" cy="7" r="4.6" fill="#fff" opacity=".22"/><circle cx="20" cy="20" r="4.6" fill="#000" opacity=".30"/>'),
    'rayures':pat(34,34,'<rect width="5" height="34" fill="#fff" opacity=".30"/><rect x="11" width="2" height="34" fill="'+OR+'" opacity=".55"/>'),
    'chevrons':pat(56,40,'<path d="M0,30 L28,10 L56,30" fill="none" stroke="#fff" stroke-width="6" opacity=".22"/>'),
    'losanges':pat(88,88,'<path d="M44,8 L80,44 L44,80 L8,44 Z" fill="none" stroke="'+OR+'" stroke-width="5" opacity=".55"/><path d="M44,30 L58,44 L44,58 L30,44 Z" fill="#fff" opacity=".28"/><path d="M0,0 L10,0 L0,10 Z M88,88 L78,88 L88,78 Z M88,0 L88,10 L78,0 Z M0,88 L0,78 L10,88 Z" fill="#fff" opacity=".28"/>')}[n]
def hsv(h):return colorsys.rgb_to_hsv(*(int(h[i:i+2],16)/255 for i in (0,2,4)))
nom=sys.argv[1];s=open(f'v7/{nom}.svg').read()
tete,corps=re.match(r'(.*?<svg[^>]*>)(.*)</svg>',s,re.S).groups()
W,H=(int(x) for x in re.search(r'viewBox="0 0 (\d+) (\d+)"',tete).groups())
bleus={f for f in re.findall(r'fill="#([0-9a-fA-F]{6})"',corps) if .55<hsv(f)[0]<.70 and hsv(f)[1]>.3}
ref=max(hsv(f)[2] for f in bleus)
def masque():return re.sub(r'fill="#([0-9a-fA-F]{6})"',lambda m:'fill="#fff"' if m[1] in bleus else 'fill="#000"',corps)
def variante(tex,coul):
    c=corps
    if coul:
        h,sat,val=coul
        for f in bleus:
            r=colorsys.hsv_to_rgb(h,sat,min(1,val*hsv(f)[2]/ref));c=c.replace('#'+f,'#%02x%02x%02x'%tuple(int(x*255) for x in r))
    d=f'<defs>{motif(tex)}<mask id="polo" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}">{masque()}</mask></defs>'
    return tete+d+c+f'<rect width="{W}" height="{H}" fill="url(#m)" mask="url(#polo)"/>'+blason(1800,2420)+'</svg>'
for tex,coul in (('pique',None),('rayures',(.96,.70,.46)),('chevrons',(.43,.55,.40)),('losanges',(.62,.20,.20))):
    open(f'v7/{nom}-{tex}.svg','w').write(variante(tex,coul))
print(nom,len(bleus),'teintes de polo')
