#!/usr/bin/env python3
"""Génère schema-workflow.html : carte « métro » du système d'agents (Claude Code au centre). Logos lus dans ../post-ia/logos/."""
import base64, pathlib
here = pathlib.Path(__file__).parent
def logo(n): return "data:image/png;base64," + base64.b64encode((here / ".." / "post-ia" / "logos" / f"{n}.png").read_bytes()).decode()
L = {n: logo(n) for n in ("gmail", "notion", "qonto", "google-agenda", "claude")}
BLUE, GREEN, ORANGE, NAVY = "#2F6FED", "#12A56B", "#F08A24", "#0B1433"
YL = [560, 775, 990]                 # y des 3 lignes
LINES = [("Demandes", BLUE, YL[0], "below"), ("Paiements", GREEN, YL[1], "above"), ("Relances", ORANGE, YL[2], "below")]
HX0, HX1 = 290, 490                  # capsule Claude Code
VX0, VX1 = 880, 1010                 # capsule validation
svg, html = [], []
def st(x, y, r, col, sw=8): svg.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{col}" stroke-width="{sw}"/>')
def lab(x, y, name, sub="", pos="below", w=118, off=0):
    top = f"top:{y + off}px" if pos == "below" else f"bottom:{1350 - (y - off)}px"
    html.append(f'<div class="lab" style="left:{x - w // 2}px;width:{w}px;{top}"><b>{name}</b>' + (f'<i>{sub}</i>' if sub else '') + '</div>')
def img(x, y, n, s): html.append(f'<img src="{L[n]}" style="left:{x - s // 2}px;top:{y - s // 2}px;width:{s}px;height:{s}px">')
# lignes
for name, col, y, pos in LINES:
    svg.append(f'<line x1="105" y1="{y}" x2="{VX0}" y2="{y}" stroke="{col}" stroke-width="14" stroke-linecap="round"/>')
# connecteur retards -> relances
svg.append(f'<path d="M598 {YL[1] + 22} V{YL[2] - 26}" stroke="{NAVY}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/><path d="M588 {YL[2] - 34} L598 {YL[2] - 20} L608 {YL[2] - 34} Z" fill="{NAVY}"/>')
html.append(f'<div class="note" style="left:614px;top:{(YL[1] + YL[2]) // 2 - 12}px">retards<br>signalés</div>')
# capsules
html.append(f'<div class="hub" style="left:{HX0}px;top:{YL[0] - 85}px;width:{HX1 - HX0}px;height:{YL[2] - YL[0] + 170}px"></div>')
html.append(f'<div class="val" style="left:{VX0}px;top:{YL[0] - 85}px;width:{VX1 - VX0}px;height:{YL[2] - YL[0] + 170}px"></div>')
for _, col, y, _ in LINES:
    for x in (HX0, HX1, VX0): html.append(f'<div class="port" style="left:{x - 11}px;top:{y - 11}px;border-color:{col}"></div>')
# stations outils
tools = {0: [(105, "gmail", "Gmail"), (210, "google-agenda", "Agenda")], 1: [(105, "qonto", "Qonto"), (210, "notion", "Notion")], 2: [(105, "notion", "Notion")]}
for i, (_, col, y, pos) in enumerate(LINES):
    for x, n, t in tools[i]:
        st(x, y, 37, col); img(x, y, n, 46); lab(x, y, t, pos="below", w=90, off=50)
# stations skills
skills = {0: ["Qualifier la demande", "Préparer le devis"], 1: ["Repérer les retards", "Tenir le suivi"], 2: ["Choisir le ton", "Rédiger la relance"]}
for i, (_, col, y, pos) in enumerate(LINES):
    for x, t in zip((545, 650), skills[i]):
        st(x, y, 15, col, 7); lab(x, y, t, pos=pos, w=100, off=32)
# livrables
outs = {0: ("gmail", "Devis à valider", "brouillon Gmail"), 1: ("notion", "Suivi à jour", "dans Notion"), 2: ("gmail", "Relance à valider", "brouillon Gmail")}
for i, (_, col, y, pos) in enumerate(LINES):
    n, t, s = outs[i]; st(775, y, 37, col); img(775, y, n, 46); lab(775, y, t, s, pos=pos, w=160, off=50)
# pastilles de ligne
for name, col, y, _ in LINES: html.append(f'<div class="pill" style="left:68px;top:{y - 80}px;background:{col}">Agent {name}</div>')
# tags de colonnes
tags = [(68, "1", "OUTILS", "lus via des connecteurs"), (HX0, "2", "CLAUDE CODE", "orchestre les agents"), (520, "3", "AGENTS", "un rôle par ligne"), (700, "4", "LIVRABLES", "déposés dans vos outils"), (VX0 - 2, "5", "VOUS", "validation")]
for x, n, t, c in tags: html.append(f'<div class="tag" style="left:{x}px"><span class="n">{n}</span>{t}</div><div class="cap" style="left:{x}px">{c}</div>')
# contenu capsule Claude Code
hcx = (HX0 + HX1) // 2; ht = YL[0] - 85
html.append(f'<div class="hubin" style="left:{HX0}px;top:{ht + 18}px;width:{HX1 - HX0}px"><img src="{L["claude"]}" style="width:66px;height:66px"><b>Claude Code</b><i>chef d’orchestre</i><u>HARNAIS</u><span>Ma voix</span><span>Mes tarifs</span><span>Mes modèles</span><span>Garde-fous</span><u style="margin-top:12px">SKILLS</u><span>Qualifier</span><span>Préparer un devis</span><span>Suivre un paiement</span><span>Rédiger une relance</span></div>')
# contenu capsule validation
html.append(f'<div class="valin" style="left:{VX0}px;top:{ht + 26}px;width:{VX1 - VX0}px"><svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#fff" opacity=".14"/><circle cx="32" cy="24" r="10" fill="#fff"/><path d="M12 54c2-12 10-18 20-18s18 6 20 18z" fill="#fff"/></svg><b>Vous validez</b><em>✓</em><i>avant tout envoi</i><s></s><i>puis l’agent exécute :</i><div class="lg"><img src="{L["gmail"]}"><img src="{L["notion"]}"></div></div>')
page = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système agentique — schéma workflow</title><style>
*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:{NAVY};background:linear-gradient(160deg,#F1ECFF 0%,#E3E4FF 55%,#EEF2FF 100%)}}
.bg{{position:absolute;border-radius:50%;background:rgba(255,255,255,.35)}}
.badge{{position:absolute;left:60px;top:56px;height:54px;padding:0 26px;border-radius:30px;background:#fff;font-weight:900;font-size:27px;display:flex;align-items:center;gap:7px;box-shadow:0 4px 14px rgba(11,20,51,.1)}}.badge i{{width:11px;height:11px;border-radius:50%;background:#FF3B4E}}
h1{{position:absolute;left:60px;top:132px;width:960px;font-weight:900;font-size:80px;line-height:1.06;letter-spacing:-1.5px;white-space:nowrap;color:#000}}h1 span{{background:#FFD93B;border-radius:18px;padding:0 14px;margin-left:-14px}}
.chip{{position:absolute;top:318px;height:44px;padding:0 20px;border-radius:22px;font-size:20px;display:flex;align-items:center;font-weight:600}}
.tag{{position:absolute;top:392px;height:34px;padding:0 16px 0 5px;border-radius:17px;background:{NAVY};color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;gap:9px;letter-spacing:.3px}}.tag .n{{width:25px;height:25px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:14px}}
.cap{{position:absolute;top:434px;font-size:14px;color:#5B6285;width:190px;line-height:1.2}}
.pill{{position:absolute;height:30px;padding:0 14px;border-radius:15px;color:#fff;font-weight:800;font-size:16px;display:flex;align-items:center}}
.lab{{position:absolute;text-align:center;line-height:1.15;font-size:17px}}.lab b{{display:block;font-weight:800}}.lab i{{display:block;font-style:normal;font-size:14px;color:#5B6285;margin-top:3px}}
.note{{position:absolute;font-size:14px;font-style:italic;color:#3B4270;line-height:1.15}}
img{{position:absolute}}
.hub{{position:absolute;background:#fff;border:5px solid {NAVY};border-radius:44px;box-shadow:0 10px 30px rgba(11,20,51,.15)}}
.hubin{{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center}}.hubin img{{position:static}}.hubin b{{font-size:25px;font-weight:900;margin-top:8px}}.hubin i{{font-style:normal;font-size:15px;color:#5B6285;margin-bottom:12px}}.hubin u{{text-decoration:none;font-size:13px;font-weight:800;letter-spacing:1.2px;background:{NAVY};color:#fff;padding:3px 12px;border-radius:12px;margin-bottom:10px}}
.hubin span{{display:block;width:166px;padding:5px 0;margin:4px 0;border-radius:16px;background:#EEF0FB;font-weight:700;font-size:15px}}
.val{{position:absolute;background:{NAVY};border-radius:44px;box-shadow:0 10px 30px rgba(11,20,51,.25)}}
.valin{{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center;color:#fff}}.valin b{{font-size:24px;font-weight:900;margin-top:14px;line-height:1.1}}.valin em{{font-style:normal;margin-top:16px;width:44px;height:44px;border-radius:50%;background:#18C27A;color:#fff;font-size:26px;display:flex;align-items:center;justify-content:center;font-weight:900}}.valin i{{font-style:normal;font-size:15px;opacity:.8;margin-top:12px}}
.valin s{{display:block;width:70px;height:2px;background:rgba(255,255,255,.3);margin:70px 0 22px}}.valin .lg{{display:flex;gap:12px;margin-top:14px}}.valin .lg img{{position:static;width:50px;height:50px;background:#fff;border-radius:12px;padding:6px}}.port{{position:absolute;width:22px;height:22px;border-radius:50%;background:#fff;border:6px solid}}
.count{{position:absolute;left:60px;width:960px;top:1112px;text-align:center;font-size:23px;font-weight:700}}
.ban{{position:absolute;top:1160px;height:86px;font-size:22px;font-weight:700;display:flex;align-items:center}}
.foot{{position:absolute;left:0;width:1080px;top:1288px;text-align:center;font-size:17px;color:#5B6285}}
svg.map{{position:absolute;left:0;top:0}}</style>
<div class="bg" style="width:420px;height:420px;right:-120px;top:-150px"></div><div class="bg" style="width:300px;height:300px;right:-60px;top:70px"></div>
<div class="badge">REFLEX<i></i>IA</div>
<h1><span>Claude Code</span> relie vos outils,<br>vos agents et vos livrables</h1>
<div class="chip" style="left:60px;background:#fff">ICP : freelance solo</div><div class="chip" style="left:290px;background:#FF8A80">Douleur : devis le soir, relances à la main</div>
<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>
{''.join(html)}
<div class="count">4 outils · 1 chef d’orchestre · 3 agents · 3 livrables · 1 validation</div>
<div class="ban" style="left:60px;width:460px;background:#FF8A80;clip-path:polygon(0 0,92% 0,100% 50%,92% 100%,0 100%);border-radius:43px 0 0 43px;padding-left:34px">Avant : soirées administratives</div>
<div class="ban" style="left:490px;width:530px;background:#9FE3BF;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,7% 50%);border-radius:0 43px 43px 0;padding-left:62px">Après : devis et relances prêts à valider</div>
<div class="foot">Scénario illustratif, outils cités à titre d’exemple, non testé</div>
<script>const h=document.querySelector('h1');let s=80;while(h.scrollWidth>960&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>'''
(here / "schema-workflow.html").write_text(page, encoding="utf-8")
print("ok")
