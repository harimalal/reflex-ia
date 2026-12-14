# Génère les images clés des options 6 à 10 (HTML statiques 1080x1920).
import os, json
C = '/home/user/reflex-ia/CONTENT/'
OUT = os.path.dirname(os.path.abspath(__file__))
def a(p): return 'file://' + C + p
N22 = '2026-12-10_reel-vendre-affaires-ia-v7/assets/shots/'
LN = '2026-12-11_reel-notion-second-cerveau/assets/logos/'
EM = '2026-12-11_reel-notion-second-cerveau/assets/emoji/'
BF = '2026-12-11_reel-blog-factory-explicatif/assets/'
SL = '2026-12-14_reel-carousel-factory-v7/assets/slides/'
VD = '2026-12-10_reel-vendre-affaires-ia-v7/assets/'
CL = '2026-12-11_reel-claude-cloud-liberte/assets/logos/'

BASE = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:'Inter',sans-serif;position:relative;-webkit-font-smoothing:antialiased}
.abs{position:absolute}
.serif{font-family:'Caladea','Liberation Serif',serif;font-style:italic;font-weight:700}
.sub{position:absolute;left:50%;transform:translateX(-50%);bottom:250px;padding:18px 34px;border-radius:22px;font:800 46px Inter;white-space:nowrap;letter-spacing:-.5px}
.pill{position:absolute;padding:12px 26px;border-radius:999px;font:800 30px Inter}
.cur{position:absolute;width:64px;height:76px;image-rendering:pixelated;filter:drop-shadow(0 6px 10px rgba(0,0,0,.45))}
.ripple{position:absolute;border-radius:50%;border:5px solid #FFE600;opacity:.8}
%CSS%
</style></head><body>%BODY%</body></html>"""

CUR = """<svg class="cur" style="left:%dpx;top:%dpx" viewBox="0 0 16 19" shape-rendering="crispEdges"><path fill="#1a1a1a" d="M0 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2H8v1h1v2h1v2H8v-1H7v-2H6v-1H5v1H4v1H3v1H2v1H0z"/><path fill="#FFE600" d="M1 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-3v2h1v2H8v-2H7v-2H5v1H4v1H3v1H2v1H1z"/></svg>"""
def cur(x, y, click=False):
    s = CUR % (x, y)
    if click: s += '<div class="ripple" style="left:%dpx;top:%dpx;width:90px;height:90px"></div>' % (x-40, y-40)
    return s

frames = {}
def F(opt, i, css, body): frames['opt%02d-%d' % (opt, i)] = BASE.replace('%CSS%', css).replace('%BODY%', body)

# ---------- 6 : bleu nuit + verre dépoli + lime — Notion + Claude (n°22)
L6 = '#C6F432'
css6 = """body{background:radial-gradient(1200px 900px at 70% 15%,#22305a 0%,#121a33 45%,#0b1022 100%)}
.glass{position:absolute;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.18);border-radius:40px;backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);box-shadow:0 30px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.25)}
.t6{position:absolute;left:80px;right:80px;color:#EEF1F8;font:800 92px/1.02 Inter;letter-spacing:-2px}
.lime{color:#C6F432;text-shadow:0 0 40px rgba(198,244,50,.55)}
.lab{position:absolute;font:700 26px Inter;letter-spacing:.14em;text-transform:uppercase;color:#93A0C2}
.win{position:absolute;border-radius:28px;overflow:hidden;border:1.5px solid rgba(255,255,255,.2);box-shadow:0 40px 90px rgba(0,0,0,.55)}
.bar{height:54px;background:rgba(20,28,52,.9);display:flex;align-items:center;gap:12px;padding:0 22px}
.bar i{width:16px;height:16px;border-radius:50%;background:#3a4566;display:block}
.tab{margin-left:18px;padding:8px 20px;border-radius:12px;background:rgba(255,255,255,.08);color:#cfd6ea;font:600 22px Inter}
.tab.on{background:rgba(198,244,50,.16);color:#C6F432}
.orb{position:absolute;border-radius:50%;filter:blur(90px)}
.sub6{background:rgba(10,15,30,.72);border:1px solid rgba(255,255,255,.14);color:#EEF1F8}
"""
orbs6 = '<div class="orb" style="left:-200px;top:1150px;width:700px;height:700px;background:rgba(198,244,50,.12)"></div><div class="orb" style="left:600px;top:-200px;width:700px;height:600px;background:rgba(90,120,255,.25)"></div>'
F(6,1,css6, orbs6 + f"""
<div class="abs" style="inset:0;background:url({a(N22+'notion-home.jpg')}) center 0/cover;filter:blur(14px) brightness(.35) saturate(.6);transform:scale(1.1)"></div>
<div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(11,16,34,.6),rgba(11,16,34,.2) 40%,rgba(11,16,34,.85))"></div>
<div class="pill" style="left:80px;top:300px;background:#fff;color:#111">REFLEX • IA</div><div class="pill" style="left:330px;top:300px;background:#FFE600;color:#111">N°22</div>
<div class="t6" style="top:420px;font-size:120px">Ton second<br><span class="lime">cerveau</span></div>
<div class="glass" style="left:140px;top:860px;width:800px;height:420px;display:flex;align-items:center;justify-content:center;gap:70px">
 <img src="{a(LN+'notion.png')}" style="width:190px;filter:drop-shadow(0 0 30px rgba(255,255,255,.3))"><div style="font:300 110px Inter;color:#C6F432">+</div><img src="{a(LN+'claude.png')}" style="width:190px;filter:drop-shadow(0 0 40px rgba(217,119,87,.6))"></div>
<div class="sub sub6" style="bottom:330px">Notion + Claude</div>""")
F(6,2,css6, orbs6 + f"""
<div class="t6" style="top:330px">Et si tu n'ouvrais<br><span class="lime">plus jamais</span> Notion&nbsp;?</div>
<div class="win" style="left:110px;top:760px;width:860px;height:760px;transform:perspective(1800px) rotateX(8deg) scale(1.04);box-shadow:0 0 0 2px rgba(198,244,50,.5),0 0 120px rgba(198,244,50,.25),0 50px 100px rgba(0,0,0,.6)">
 <div class="bar"><i></i><i></i><i></i><span class="tab on">Notion</span><span class="tab">Claude</span></div>
 <img src="{a(N22+'notion-home.jpg')}" style="width:860px;display:block"></div>
<div class="sub sub6"><span class="lime">plus</span> jamais</div>""")
F(6,3,css6, orbs6 + f"""
<div class="lab" style="left:80px;top:300px">1 · Le connecteur</div>
<div class="t6" style="top:350px;font-size:78px">Notion se branche<br><span class="lime">à Claude</span></div>
<div class="win" style="left:70px;top:620px;width:940px;height:900px">
 <div class="bar"><i></i><i></i><i></i><span class="tab">Notion</span><span class="tab on">Claude · Connecteurs</span></div>
 <div style="height:846px;overflow:hidden"><img src="{a(N22+'claude-notion.jpg')}" style="width:940px;display:block"></div></div>
<div class="abs" style="left:150px;top:860px;width:520px;height:130px;border-radius:20px;border:4px solid #C6F432;box-shadow:0 0 60px rgba(198,244,50,.6)"></div>
{cur(560,960,True)}
<div class="sub sub6">un <span class="lime">connecteur</span></div>""")
rows = [('memo','Notes de réunion','3 nouvelles'),('people','CRM clients','2 relances'),('cal','Calendrier éditorial','4 posts'),('bulb','Banque d\'idées','7 idées')]
rh = ''.join(f'<div style="display:flex;align-items:center;gap:22px;padding:22px 26px;margin-bottom:16px;border-radius:22px;background:rgba(255,255,255,{.06 if i<3 else .03});border:1px solid rgba(255,255,255,.1);opacity:{1 if i<3 else .35}"><img src="{a(EM+e+".png")}" style="width:56px"><div style="flex:1;font:700 36px Inter;color:#EEF1F8">{t}</div><div style="font:800 30px Inter;color:#C6F432">{v}</div></div>' for i,(e,t,v) in enumerate(rows))
F(6,4,css6, orbs6 + f"""
<div class="lab" style="left:80px;top:300px">2 · La commande</div>
<div class="glass" style="left:70px;top:370px;width:940px;height:250px;padding:36px 40px">
 <div style="display:flex;gap:16px;align-items:center;margin-bottom:22px"><img src="{a(LN+'claude.png')}" style="width:52px"><span style="font:700 28px Inter;color:#93A0C2">Claude</span></div>
 <div style="font:600 44px/1.25 Inter;color:#fff">Résume-moi ma semaine depuis Notion<span style="display:inline-block;width:4px;height:48px;background:#C6F432;margin-left:6px;vertical-align:-8px"></span></div></div>
<div class="glass" style="left:70px;top:680px;width:940px;height:760px;padding:40px">
 <div style="font:800 40px Inter;color:#C6F432;margin-bottom:26px">Ta semaine</div>{rh}</div>
<div class="sub sub6">il te fait <span class="lime">le résumé</span></div>""")
F(6,5,css6, orbs6 + f"""
<div class="lab" style="left:80px;top:300px">3 · Tes bases</div>
<div class="t6" style="top:350px;font-size:78px">6 usages,<br><span class="lime">un seul espace</span></div>
<div style="position:absolute;left:70px;top:640px;width:940px;display:grid;grid-template-columns:1fr 1fr;gap:26px">
""" + ''.join(f'<div class="glass" style="position:relative;height:230px;padding:34px;{"box-shadow:0 0 0 2px #C6F432,0 0 80px rgba(198,244,50,.35)" if i==1 else ""}"><img src="{a(EM+e+".png")}" style="width:70px"><div style="margin-top:22px;font:800 38px Inter;color:#fff">{t}</div></div>' for i,(e,t) in enumerate([('chart','Suivi d\'activité'),('people','CRM clients'),('cal','Calendrier éditorial'),('check','Projets et tâches'),('memo','Notes de réunion'),('bulb','Banque d\'idées')])) + f"""</div>
{cur(720,890)}
<div class="sub sub6"><span class="lime">un seul</span> espace</div>""")
F(6,6,css6, orbs6 + f"""
<div class="t6" style="top:420px;text-align:center;font-size:100px">Ton second<br>cerveau.</div>
<div class="glass" style="left:110px;top:780px;width:860px;height:430px;padding:46px">
 <div style="display:flex;align-items:center;gap:20px"><div style="width:76px;height:76px;border-radius:50%;background:linear-gradient(135deg,#C6F432,#5c7cff)"></div><div style="font:700 34px Inter;color:#93A0C2">Ajoute un commentaire…</div></div>
 <div style="margin-top:50px;padding:34px 40px;border-radius:26px;background:rgba(198,244,50,.12);border:2px solid #C6F432;font:900 84px Inter;color:#C6F432;text-shadow:0 0 40px rgba(198,244,50,.6)">Notion<span style="display:inline-block;width:6px;height:80px;background:#C6F432;margin-left:8px;vertical-align:-10px"></span></div></div>
{cur(820,1150,True)}
<div class="sub sub6">Commente <span class="lime">« Notion »</span></div>""")

# ---------- 7 : violet-noir + corail + titre fixe en capitales — Blog Factory (n°23)
css7 = """body{background:#17161B}
.fix{position:absolute;left:70px;right:70px;top:250px;font:900 66px/1.04 Inter;color:#F4F1EC;text-transform:uppercase;letter-spacing:-1px}
.co{color:#FF6B5B}
.spot{position:absolute;border-radius:50%;filter:blur(110px);background:rgba(255,107,91,.22)}
.card{position:absolute;border-radius:26px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08)}
.sub7{background:#F4F1EC;color:#17161B}
.k{position:absolute;font:700 24px Inter;letter-spacing:.16em;color:#8E8A99;text-transform:uppercase}
.num{position:absolute;right:70px;top:265px;font:800 30px Inter;color:#FF6B5B}
"""
FIX = '<div class="fix">Une commande.<br><span class="co">Un article de</span><br><span class="co">5 000 mots.</span></div>'
F(7,1,css7, f"""<div class="spot" style="left:250px;top:700px;width:700px;height:700px"></div>
<div class="abs" style="inset:0;background:url({a(BF+'articles/heygen-titre.png')}) center/cover;filter:blur(16px) brightness(.25)"></div>
<div class="pill" style="left:70px;top:150px;background:#fff;color:#111">REFLEX • IA</div><div class="pill" style="left:320px;top:150px;background:#FFE600;color:#111">N°23</div>
{FIX}
<div class="card" style="left:150px;top:720px;width:780px;transform:rotate(-3deg)"><img src="{a(BF+'articles/heygen-titre.png')}" style="width:780px;display:block"></div>
<div class="sub sub7">Blog Factory, <span class="co">expliqué</span></div>""")
F(7,2,css7, f"""<div class="spot" style="left:100px;top:800px;width:800px;height:600px"></div>{FIX}
<div class="k" style="left:70px;top:620px">La commande</div>
<div class="card" style="left:70px;top:680px;width:940px;height:330px;background:#211F27;padding:44px;border:2px solid #FF6B5B;box-shadow:0 0 90px rgba(255,107,91,.35)">
<div style="font:600 46px/1.3 'JetBrains Mono';color:#F4F1EC">› Écris l'article&nbsp;:<br><span style="color:#FF6B5B">HeyGen ou ElevenLabs</span><span style="display:inline-block;width:22px;height:50px;background:#FF6B5B;vertical-align:-8px;margin-left:6px"></span></div></div>
<div class="card" style="left:200px;top:1080px;width:680px;opacity:.9"><img src="{a(BF+'articles/heygen-pull.png')}" style="width:680px;display:block"></div>
<div class="sub sub7">une <span class="co">seule</span> commande</div>""")
F(7,3,css7, f"""<div class="spot" style="left:300px;top:900px;width:600px;height:600px"></div>{FIX}<div class="num">01 / 04</div>
<div class="k" style="left:70px;top:620px">Le sommaire</div>
<div class="card" style="left:70px;top:680px;width:940px;height:900px"><img src="{a(BF+'articles/heygen-toc.png')}" style="width:940px;display:block"></div>
<div class="abs" style="left:70px;top:900px;width:940px;height:150px;background:rgba(255,107,91,.18);border-left:8px solid #FF6B5B"></div>
<div class="sub sub7">un <span class="co">sommaire</span> clair</div>""")
F(7,4,css7, f"""<div class="spot" style="left:0;top:1000px;width:700px;height:600px"></div>{FIX}<div class="num">02 / 04</div>
<div class="k" style="left:70px;top:620px">Les tableaux</div>
<div class="card" style="left:70px;top:680px;width:940px;height:900px"><img src="{a(BF+'articles/heygen-table.png')}" style="width:940px;display:block"></div>
<div class="sub sub7">des <span class="co">tableaux</span> de prix</div>""")
F(7,5,css7, f"""<div class="spot" style="left:400px;top:700px;width:600px;height:600px"></div>{FIX}<div class="num">04 / 04</div>
<div class="k" style="left:70px;top:620px">Résultat mesuré</div>
<div style="position:absolute;left:70px;top:680px;font:900 260px/1 Inter;color:#FF6B5B;letter-spacing:-8px;text-shadow:0 0 80px rgba(255,107,91,.5)">5 259</div>
<div style="position:absolute;left:80px;top:950px;font:700 46px Inter;color:#F4F1EC">mots · HeyGen ou ElevenLabs</div>
<div style="position:absolute;left:80px;top:1030px;font:600 34px/1.6 Inter;color:#8E8A99">5 903 mots · prix réel d'OpenClaw<br>5 308 mots · relance de devis avec Notion AI</div>
<div class="card" style="left:560px;top:1150px;width:450px;height:380px;transform:rotate(4deg)"><img src="{a(BF+'articles/heygen-sources.png')}" style="width:450px;display:block"></div>
<div class="sub sub7">plus de <span class="co">5 000 mots</span></div>""")
F(7,6,css7, f"""<div class="spot" style="left:200px;top:700px;width:700px;height:700px"></div>{FIX}
<div class="card" style="left:110px;top:760px;width:860px;height:420px;background:#211F27;padding:50px">
<div style="font:700 34px Inter;color:#8E8A99">Ajoute un commentaire…</div>
<div style="margin-top:50px;font:900 110px Inter;color:#FF6B5B;text-shadow:0 0 50px rgba(255,107,91,.55)">blog<span style="display:inline-block;width:8px;height:100px;background:#FF6B5B;margin-left:10px;vertical-align:-12px"></span></div></div>
{cur(800,1120,True)}
<div class="sub sub7">Commente <span class="co">« blog »</span></div>""")

# ---------- 8 : respiration claire (bascule sombre -> blanc cassé chaud) — Carousel Factory (n°7)
css8 = """.dk{background:#0E0F13}.lt{background:#F2F0EA}
.sl{position:absolute;border-radius:22px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.5)}
.sl img{width:100%;display:block}
.tw{position:absolute;left:80px;right:80px;font:800 92px/1.02 Inter;letter-spacing:-2px}
.y{color:#FFE600}.hl{background:#FFE600;color:#111;padding:0 14px;border-radius:8px}
.glow{position:absolute;border-radius:50%;filter:blur(100px);background:rgba(255,230,0,.18)}
.subd{background:rgba(255,255,255,.08);color:#F4F3EE;border:1px solid rgba(255,255,255,.14)}
.subl{background:#111;color:#F2F0EA}
.cap{position:absolute;font:700 26px Inter;letter-spacing:.14em;text-transform:uppercase}
"""
F(8,1,css8, f"""<div class="abs dk" style="inset:0"></div><div class="glow" style="left:200px;top:800px;width:700px;height:700px"></div>
<div class="pill" style="left:80px;top:300px;background:#fff;color:#111">REFLEX • IA</div><div class="pill" style="left:330px;top:300px;background:#FFE600;color:#111">N°7</div>
<div class="tw" style="top:420px;color:#F4F3EE;font-size:110px">Trois marques,<br><span class="y">un seul</span> système</div>
<div class="sl" style="left:90px;top:940px;width:330px;transform:rotate(-8deg)"><img src="{a(SL+'ra01.jpg')}"></div>
<div class="sl" style="left:640px;top:940px;width:330px;transform:rotate(8deg)"><img src="{a(SL+'e01.jpg')}"></div>
<div class="sl" style="left:345px;top:900px;width:390px;z-index:2;box-shadow:0 0 0 4px #FFE600,0 40px 90px rgba(0,0,0,.6)"><img src="{a(SL+'r01.jpg')}"></div>""")
F(8,2,css8, f"""<div class="abs dk" style="inset:0"></div><div class="glow" style="left:150px;top:600px;width:800px;height:800px"></div>
<div class="tw" style="top:330px;color:#F4F3EE">Je n'ai <span class="serif y" style="font-size:110px">rien</span><br>redessiné.</div>
<div class="sl" style="left:140px;top:640px;width:800px;box-shadow:0 0 0 3px rgba(255,230,0,.8),0 0 140px rgba(255,230,0,.3)"><img src="{a(SL+'f201.jpg')}"></div>
<div class="sub subd">rien <span class="y">redessiné</span></div>""")
F(8,3,css8, f"""<div class="abs dk" style="inset:0"></div>
<div class="cap" style="left:80px;top:320px;color:#8B8E99">Le principe</div>
<div class="tw" style="top:370px;color:#F4F3EE;font-size:84px">Données · <span class="y">Charte</span> · Modèle</div>
""" + ''.join(f'<div class="sl" style="left:{70+i*320}px;top:640px;width:300px;{"box-shadow:0 0 0 4px #FFE600,0 0 90px rgba(255,230,0,.35)" if i==1 else "opacity:.55"}"><img src="{a(SL+s)}"></div><div class="cap" style="left:{70+i*320}px;top:1040px;color:{"#FFE600" if i==1 else "#8B8E99"}">{n}</div>' for i,(s,n) in enumerate([('r03.jpg','Reflex IA'),('f301.jpg','Les Confits'),('e04.jpg','Endo')])) + """
<div class="sub subd">la <span class="y">charte</span> change</div>""")
F(8,4,css8, f"""<div class="abs dk" style="inset:0"></div>
<div class="abs lt" style="left:0;top:0;width:1080px;height:1920px;clip-path:polygon(38% 0,100% 0,100% 100%,0 100%,0 74%)"></div>
<div class="abs" style="left:0;top:0;width:1080px;height:1920px;background:linear-gradient(115deg,transparent 47%,rgba(255,230,0,.9) 49.6%,transparent 51%)"></div>
<div class="tw" style="top:330px;left:470px;color:#111;font-size:76px">On passe<br><span class="hl">au clair</span></div>
<div class="sl" style="left:460px;top:640px;width:520px;box-shadow:0 30px 60px rgba(0,0,0,.18)"><img src="{a(SL+'f401.jpg')}"></div>
<div class="cap" style="left:470px;top:1330px;color:#111">Bascule · 1 fois par reel</div>""")
F(8,5,css8, f"""<div class="abs lt" style="inset:0"></div>
<div class="cap" style="left:80px;top:300px;color:#8a8577">Même modèle · 3 marques</div>
<div class="tw" style="top:350px;color:#111;font-size:84px">La forme <span class="serif" style="font-size:100px">bouge</span>,<br>le fond <span class="hl">reste</span>.</div>
""" + ''.join(f'<div class="sl" style="left:{70+i*320}px;top:720px;width:300px;box-shadow:0 20px 40px rgba(0,0,0,.15)"><img src="{a(SL+s)}"></div><div class="cap" style="left:{70+i*320}px;top:1120px;color:#111">{n}</div>' for i,(s,n) in enumerate([('ra02.jpg','Reflex IA'),('f501.jpg','Les Confits'),('e06.jpg','Endo')])) + """
<div class="sub subl">le fond <span class="y">reste</span></div>""")
F(8,6,css8, f"""<div class="abs dk" style="inset:0"></div><div class="glow" style="left:200px;top:700px;width:700px;height:700px"></div>
<div class="tw" style="top:420px;color:#F4F3EE;text-align:center">Le même<br>système, <span class="y">pour toi</span></div>
<div class="abs" style="left:110px;top:800px;width:860px;height:400px;border-radius:30px;background:#17181E;border:1px solid rgba(255,255,255,.1);padding:50px">
<div style="font:700 34px Inter;color:#8B8E99">Ajoute un commentaire…</div>
<div style="margin-top:46px;font:900 104px Inter;color:#FFE600;text-shadow:0 0 50px rgba(255,230,0,.5)">carrousel</div></div>
{cur(790,1130,True)}
<div class="sub subd">Commente <span class="y">« carrousel »</span></div>""")

# ---------- 9 : chiffre géant + compteur + particules — vendre ses affaires (n°18)
def parts(n, seed=3):
    import random; r = random.Random(seed); s=''
    for _ in range(n):
        x=r.randint(60,1020); y=r.randint(300,1600); z=r.choice([4,6,8,10,14]); o=r.uniform(.25,.9)
        s+=f'<div class="abs" style="left:{x}px;top:{y}px;width:{z}px;height:{z}px;border-radius:50%;background:#FFE600;opacity:{o:.2f};box-shadow:0 0 {z*3}px #FFE600"></div>'
    return s
css9 = """body{background:radial-gradient(900px 900px at 50% 45%,#1c1c12 0%,#0E0F13 60%)}
.big{position:absolute;left:0;right:0;text-align:center;font:900 330px/1 Inter;color:#FFE600;letter-spacing:-14px;text-shadow:0 0 120px rgba(255,230,0,.55)}
.mid{position:absolute;left:0;right:0;text-align:center;font:800 60px/1.15 Inter;color:#F4F3EE}
.src{position:absolute;left:0;right:0;text-align:center;font:600 26px Inter;color:#6e7180;letter-spacing:.04em}
.subd{background:rgba(255,255,255,.08);color:#F4F3EE;border:1px solid rgba(255,255,255,.14)}
.y{color:#FFE600}
.ph{position:absolute;border-radius:28px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6)}
"""
F(9,1,css9, f"""<div class="abs" style="inset:0;background:url({a(VD+'photos/pile.jpg')}) center/cover;filter:brightness(.28) saturate(.7)"></div>
<div class="abs" style="inset:0;background:radial-gradient(700px 600px at 50% 50%,rgba(255,230,0,.12),transparent)"></div>{parts(40)}
<div class="pill" style="left:80px;top:300px;background:#fff;color:#111">REFLEX • IA</div><div class="pill" style="left:330px;top:300px;background:#FFE600;color:#111">N°18</div>
<div class="big" style="top:640px">320 €</div>
<div class="mid" style="top:1010px">dorment chez toi</div>""")
F(9,2,css9, parts(55,5) + f"""
<div class="mid" style="top:420px;color:#8B8E99;font-size:44px">Objets inutilisés, par foyer</div>
<div class="big" style="top:640px">187 €</div>
<div class="abs" style="left:190px;top:1020px;width:700px;height:14px;border-radius:7px;background:#23242b"><div style="width:58%;height:100%;border-radius:7px;background:#FFE600;box-shadow:0 0 30px #FFE600"></div></div>
<div class="sub subd">trois cent <span class="y">vingt</span> euros</div>""")
F(9,3,css9, parts(20,7) + f"""
<svg class="abs" style="left:240px;top:520px" width="600" height="600" viewBox="0 0 600 600"><circle cx="300" cy="300" r="250" fill="none" stroke="#23242b" stroke-width="44"/><circle cx="300" cy="300" r="250" fill="none" stroke="#FFE600" stroke-width="44" stroke-linecap="round" stroke-dasharray="{0.17*2*3.1416*250:.0f} 2000" transform="rotate(-90 300 300)" style="filter:drop-shadow(0 0 20px #FFE600)"/></svg>
<div class="big" style="top:690px;font-size:200px">17 %</div>
<div class="mid" style="top:1170px">seulement revendent<br>régulièrement</div>
<div class="src" style="top:1330px">Sondage OpinionWay pour Leboncoin · 2025</div>
<div class="sub subd">seulement <span class="y">17 %</span></div>""")
F(9,4,css9, f"""
<div class="ph" style="left:70px;top:330px;width:440px;height:620px"><img src="{a(VD+'photos/polo.jpg')}" style="width:100%;height:100%;object-fit:cover"></div>
<div class="abs" style="left:540px;top:330px;width:470px;padding:36px;border-radius:28px;background:#17181E;border:1px solid rgba(255,255,255,.1)">
""" + ''.join(f'<div style="display:flex;justify-content:space-between;align-items:center;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span style="font:700 36px Inter;color:#F4F3EE">{t}</span><span style="font:900 38px Inter;color:#FFE600">✓</span></div>' for t in ['Titre','Description','État','Prix']) + f"""</div>
<div class="big" style="top:1040px;font-size:250px">4</div>
<div class="mid" style="top:1300px">champs remplis par Claude</div>{parts(15,9)}
<div class="sub subd">il <span class="y">remplit</span> tout</div>""")
F(9,5,css9, f"""
<div class="ph" style="left:120px;top:300px;width:840px;height:900px;opacity:.9"><img src="{a(VD+'shots/vinted-frais.jpg')}" style="width:100%"></div>
<div class="abs" style="left:120px;top:300px;width:840px;height:900px;border-radius:28px;background:linear-gradient(180deg,transparent 40%,#0E0F13)"></div>
<div class="big" style="top:1060px;font-size:300px">0 €</div>
<div class="mid" style="top:1380px">de frais vendeur sur Vinted</div>{parts(25,11)}
<div class="sub subd">sans <span class="y">frais</span></div>""")
F(9,6,css9, parts(45,13) + f"""
<div class="big" style="top:520px;font-size:260px">320 €</div>
<div class="mid" style="top:820px">à récupérer</div>
<div class="abs" style="left:110px;top:1000px;width:860px;padding:50px;border-radius:30px;background:#17181E;border:1px solid rgba(255,255,255,.1)">
<div style="font:700 34px Inter;color:#8B8E99">Ajoute un commentaire…</div>
<div style="margin-top:40px;font:900 110px Inter;color:#FFE600">vendre</div></div>
{cur(760,1290,True)}
<div class="sub subd">Commente <span class="y">« vendre »</span></div>""")

# ---------- 10 : actuel amélioré (pastel + 1 accent jaune + lumière) — Claude Code cloud (n°24)
css10 = """body{background:#F3F1FA}
.blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:.55}
.t10{position:absolute;left:80px;right:80px;font:900 96px/1.02 Inter;color:#15151d;letter-spacing:-2px}
.mk{background:#FFE600;padding:0 14px;border-radius:10px;box-shadow:0 0 40px rgba(255,230,0,.7)}
.card{position:absolute;background:#fff;border-radius:34px;box-shadow:0 30px 70px rgba(40,30,90,.15)}
.halo{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,230,0,.55),rgba(255,230,0,0) 70%)}
.subl{background:#15151d;color:#fff}
.y{color:#FFE600}
.node{position:absolute;width:190px;height:190px;border-radius:44px;background:#fff;box-shadow:0 20px 50px rgba(40,30,90,.15);display:flex;align-items:center;justify-content:center}
.node img{width:110px}
.cap{position:absolute;font:800 28px Inter;color:#15151d;text-align:center;width:220px}
"""
blobs = '<div class="blob" style="left:-150px;top:200px;width:600px;height:600px;background:#d9d1ff"></div><div class="blob" style="left:600px;top:900px;width:600px;height:600px;background:#ffd9e8"></div><div class="blob" style="left:100px;top:1400px;width:600px;height:500px;background:#d6f0ff"></div>'
F(10,1,css10, blobs + f"""
<div class="pill" style="left:80px;top:300px;background:#15151d;color:#fff">REFLEX • IA</div><div class="pill" style="left:330px;top:300px;background:#FFE600;color:#111">N°24</div>
<div class="t10" style="top:420px;font-size:112px">Ne reste pas<br><span class="mk">esclave</span><br>de l'IA</div>
<div class="halo" style="left:240px;top:900px;width:600px;height:600px"></div>
<div class="card" style="left:340px;top:1000px;width:400px;height:400px;display:flex;align-items:center;justify-content:center;border-radius:60px"><img src="{a(CL+'claude.png')}" style="width:230px"></div>""")
F(10,2,css10, blobs + f"""
<div class="t10" style="top:330px">Mon ordi est<br><span class="mk">fermé</span>.<br>Claude bosse.</div>
<div class="halo" style="left:140px;top:820px;width:800px;height:800px"></div>
<div class="card" style="left:190px;top:960px;width:700px;height:460px;padding:40px">
<div style="font:800 34px Inter;color:#8a8aa0">Session cloud · en cours</div>
<div style="margin-top:30px;height:22px;border-radius:11px;background:#eee"><div style="width:72%;height:100%;border-radius:11px;background:#FFE600;box-shadow:0 0 30px rgba(255,230,0,.9)"></div></div>
<div style="margin-top:40px;font:700 38px/1.6 Inter;color:#15151d">✓ Article rédigé<br>✓ Carrousel prêt<br><span style="color:#b0b0c0">… Reel en cours</span></div></div>
<div class="sub subl">Claude <span class="y">bosse</span></div>""")
nodes=[('notion.png','Notion',100,760),('github.png','GitHub',790,760),('cloudflare.png','Cloudflare',100,1240),('astro.png','Astro',790,1240)]
lines=''.join(f'<line x1="540" y1="1100" x2="{x+95}" y2="{y+95}" stroke="#FFE600" stroke-width="8" stroke-linecap="round" style="filter:drop-shadow(0 0 10px #FFE600)"/>' for _,_,x,y in nodes)
F(10,3,css10, blobs + f"""
<div class="t10" style="top:330px;font-size:84px">Mon stack :<br>Claude <span class="mk">pilote tout</span></div>
<svg class="abs" style="left:0;top:0" width="1080" height="1920">{lines}</svg>
<div class="halo" style="left:340px;top:900px;width:400px;height:400px"></div>
<div class="node" style="left:435px;top:995px;width:210px;height:210px;box-shadow:0 0 0 5px #FFE600,0 0 80px rgba(255,230,0,.6)"><img src="{a(CL+'claude.png')}"></div>
""" + ''.join(f'<div class="node" style="left:{x}px;top:{y}px"><img src="{a(CL+l)}"></div><div class="cap" style="left:{x-15}px;top:{y+205}px">{n}</div>' for l,n,x,y in nodes) + """
<div class="sub subl">Claude <span class="y">pilote</span> tout</div>""")
F(10,4,css10, blobs + f"""
<div class="t10" style="top:330px;font-size:84px">Je dicte,<br>mes <span class="mk">skills</span> font</div>
""" + ''.join(f'<div class="card" style="left:110px;top:{720+i*200}px;width:860px;height:160px;display:flex;align-items:center;gap:30px;padding:0 44px;{"box-shadow:0 0 0 5px #FFE600,0 0 70px rgba(255,230,0,.5)" if i==0 else ""}"><div style="width:80px;height:80px;border-radius:22px;background:{"#FFE600" if i==0 else "#efeef6"};display:flex;align-items:center;justify-content:center;font:900 40px Inter">{i+1}</div><div style="font:800 46px Inter;color:#15151d">{t}</div></div>' for i,t in enumerate(['Blog Factory','Carousel Factory','Content Factory'])) + f"""
{cur(820,800,True)}
<div class="sub subl">mes <span class="y">skills</span> font</div>""")
F(10,5,css10, blobs + f"""
<div class="t10" style="top:330px;font-size:84px">Pendant ton sport.<br>Ou devant un <span class="mk">café</span>.</div>
<div class="halo" style="left:240px;top:780px;width:600px;height:600px"></div>
<div class="card" style="left:320px;top:780px;width:440px;height:720px;border-radius:70px;border:14px solid #15151d;padding:40px 30px;overflow:hidden">
<div style="font:800 30px Inter;color:#8a8aa0">Claude · cloud</div>
<div style="margin-top:30px;padding:28px;border-radius:26px;background:#FFFBD6;border:3px solid #FFE600;font:800 34px/1.3 Inter;color:#15151d">Livrable prêt<br><span style="font:600 28px Inter;color:#6a6a80">à valider</span></div>
<div style="margin-top:22px;padding:28px;border-radius:26px;background:#f4f3f8;font:700 30px/1.3 Inter;color:#15151d">Prévisualisation en ligne</div></div>
<div class="sub subl">devant un <span class="y">café</span></div>""")
F(10,6,css10, blobs + f"""
<div class="t10" style="top:420px;text-align:center">Mon stack,<br>pour <span class="mk">toi</span></div>
<div class="card" style="left:110px;top:800px;width:860px;height:400px;padding:50px">
<div style="font:700 34px Inter;color:#8a8aa0">Ajoute un commentaire…</div>
<div style="margin-top:46px;font:900 110px Inter;color:#15151d"><span class="mk">cloud</span></div></div>
{cur(780,1130,True)}
<div class="sub subl">Commente <span class="y">« cloud »</span></div>""")

for k, v in frames.items():
    open(os.path.join(OUT, k + '.html'), 'w').write(v)
print(len(frames))
