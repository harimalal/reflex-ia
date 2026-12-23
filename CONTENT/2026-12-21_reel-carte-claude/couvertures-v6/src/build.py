import json,os,shutil,sys
from PIL import Image
G='/tmp/claude-0/-home-user-reflex-ia/e82fb097-23ce-5cff-acb1-83ca43b635e7/scratchpad/gen/'
CSS=open('/home/user/reflex-ia/CONTENT/2026-12-21_reel-prompt-skill-agent-remix/couvertures-v3/src/cover.html').read()
css=CSS[CSS.index('.pill{'):CSS.index('.phone{')]+CSS[CSS.index('.tag{'):CSS.index('.card{')]
def edge(img):
    im=Image.open(G+img).convert('RGB');w,h=im.size
    f=lambda y:'#%02x%02x%02x'%tuple(sum(im.getpixel((x,y))[k] for x in (3,w-4))//2 for k in range(3))
    return f(4),f(h//2),f(h-4)
def page(o,num):
    t,m,b=edge(o['img']); s=o['s']; cx,cy=o['c']; ty=o['ty']
    L=540-cx*s; T=ty-cy*s; W=768*s; H=1344*s
    cover=L<=0 and T<=0 and L+W>=1080 and T+H>=1920
    mask='' if cover else '-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 8%,#000 92%,transparent 100%),linear-gradient(180deg,transparent 0,#000 6%,#000 94%,transparent 100%);-webkit-mask-composite:source-in;'
    tags=''.join(f'<div class="tag {c}" style="left:{L+x*s:.0f}px;top:{T+y*s:.0f}px;transform:translate(-50%,-50%)">{txt}</div>' for c,txt,x,y in o.get('tags',[]))
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1080px;height:1920px;overflow:hidden;font-family:Inter,sans-serif;position:relative;color:#16151A;background:linear-gradient(180deg,{t} 0%,{m} 50%,{b} 100%)}}
.hero{{position:absolute;left:{L:.0f}px;top:{T:.0f}px;width:{W:.0f}px;height:{H:.0f}px;background:url({o['img']}) center/cover;
{mask}}}
{css}
.tag.T{{background:#16151A}}
h1{{position:absolute;top:368px;left:30px;right:30px;text-align:center;font-weight:900;font-size:{o.get('fs',100)}px;line-height:1.05;letter-spacing:-4px}}
</style></head><body><div class="hero"></div>
<div class="pill">REFLEX<b>·</b>IA &nbsp;·&nbsp; N°{num}</div>
<h1>{o['h1']}</h1>
<div class="sub" style="top:{o.get('suby',640)}px">{o['sub']}</div>
{tags}</body></html>'''
cfg=json.load(open(G+'cfg.json'))
for num,(dest,opts) in cfg.items():
    os.makedirs(dest+'/src',exist_ok=True)
    for i,o in enumerate(opts,1):
        shutil.copy(G+o['img'],dest+'/src/'+o['img'])
        open(f'{dest}/src/option-{i}.html','w').write(page(o,num))
