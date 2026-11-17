#!/usr/bin/env python3
"""Génère schema-workflow.html : carte « métro » du système d'agents (Claude Code au centre) + 3 listes explicatives.
Logos lus dans ../post-ia/logos/. Rendu : node render.cjs <html> <png> (Playwright, 2160×2700)."""
import base64, pathlib
here = pathlib.Path(__file__).parent
def logo(n): return "data:image/png;base64," + base64.b64encode((here / ".." / "post-ia" / "logos" / f"{n}.png").read_bytes()).decode()
L = {n: logo(n) for n in ("gmail", "notion", "qonto", "google-agenda", "claude")}
BLUE, GREEN, ORANGE, NAVY, GREY = "#2F6FED", "#12A56B", "#F08A24", "#0B1433", "#5B6285"
DY = 60
YL = [548 + DY, 712 + DY, 876 + DY]                 # y des 3 lignes
LINES = [("Demandes", BLUE, YL[0], "below"), ("Paiements", GREEN, YL[1], "above"), ("Relances", ORANGE, YL[2], "below")]
HX0, HX1 = 290, 490                  # capsule Claude Code
VX0, VX1 = 905, 1020                 # capsule validation
OX = 715                             # cartes livrables
TOP, BOT = YL[0] - 74, YL[2] + 74
svg, html = [], []
def st(x, y, r, col, sw=8): svg.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{col}" stroke-width="{sw}"/>')
def lab(x, y, name, pos="below", w=100, off=0):
    top = f"top:{y + off}px" if pos == "below" else f"bottom:{1350 - (y - off)}px"
    html.append(f'<div class="lab" style="left:{x - w // 2}px;width:{w}px;{top}"><b>{name}</b></div>')
def img(x, y, n, s): html.append(f'<img src="{L[n]}" style="left:{x - s // 2}px;top:{y - s // 2}px;width:{s}px;height:{s}px">')
for name, col, y, pos in LINES:
    svg.append(f'<line x1="105" y1="{y}" x2="{VX0}" y2="{y}" stroke="{col}" stroke-width="14" stroke-linecap="round"/>')
svg.append(f'<path d="M595 {YL[1] + 22} V{YL[2] - 26}" stroke="{NAVY}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" fill="none"/><path d="M585 {YL[2] - 34} L595 {YL[2] - 20} L605 {YL[2] - 34} Z" fill="{NAVY}"/>')
html.append(f'<div class="note" style="left:610px;top:{(YL[1] + YL[2]) // 2 - 12}px">retards<br>signalés</div>')
html.append(f'<div class="hub" style="left:{HX0}px;top:{TOP}px;width:{HX1 - HX0}px;height:{BOT - TOP}px"></div>')
html.append(f'<div class="val" style="left:{VX0}px;top:{TOP}px;width:{VX1 - VX0}px;height:{BOT - TOP}px"></div>')
for _, col, y, _ in LINES:
    for x in (HX0, HX1, VX0): html.append(f'<div class="port" style="left:{x - 11}px;top:{y - 11}px;border-color:{col}"></div>')
tools = {0: [(105, "gmail", "Gmail"), (210, "google-agenda", "Agenda")], 1: [(105, "qonto", "Qonto"), (210, "notion", "Notion")], 2: [(105, "notion", "Notion")]}
for i, (_, col, y, pos) in enumerate(LINES):
    for x, n, t in tools[i]:
        st(x, y, 35, col); img(x, y, n, 44); lab(x, y, t, w=90, off=46)
skills = {0: ["Qualifier la demande", "Préparer le devis"], 1: ["Repérer les retards", "Tenir le suivi"], 2: ["Choisir le ton", "Rédiger la relance"]}
for i, (_, col, y, pos) in enumerate(LINES):
    for x, t in zip((545, 645), skills[i]):
        st(x, y, 15, col, 7); lab(x, y, t, pos=pos, w=100, off=28)
outs = {0: ("gmail", "Devis à valider", "dans Gmail"), 1: ("notion", "Suivi à jour", "dans Notion"), 2: ("gmail", "Relance à valider", "dans Gmail")}
for i, (_, col, y, pos) in enumerate(LINES):
    n, t, s = outs[i]
    html.append(f'<div class="oc" style="left:{OX}px;top:{y - 38}px;border-color:{col}"><img src="{L[n]}"><div><b>{t}</b><i>{s}</i></div></div>')
for name, col, y, _ in LINES: html.append(f'<div class="pill" style="left:68px;top:{y - 78}px;background:{col}">Agent {name}</div>')
tags = [(68, "1", "OUTILS", "lus via des connecteurs"), (HX0, "2", "CLAUDE CODE", "orchestre les agents"), (520, "3", "AGENTS", "un rôle par ligne"), (OX, "4", "LIVRABLES", "déposés dans vos outils"), (VX0 - 6, "5", "VOUS", "validation")]
for x, n, t, c in tags: html.append(f'<div class="tag" style="left:{x}px"><span class="n">{n}</span>{t}</div><div class="cap" style="left:{x}px">{c}</div>')
html.append(f'<div class="hubin" style="left:{HX0}px;top:{TOP + 16}px;width:{HX1 - HX0}px"><img src="{L["claude"]}" style="width:58px;height:58px"><b>Claude Code</b><i>chef d’orchestre</i><u>HARNAIS</u><span>Ma voix</span><span>Mes tarifs</span><span>Mes modèles</span><span>Garde-fous</span><u style="margin-top:10px">SKILLS</u><span>4 gestes métier</span></div>')
html.append(f'<div class="valin" style="left:{VX0}px;top:{TOP + 20}px;width:{VX1 - VX0}px"><svg width="58" height="58" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#fff" opacity=".14"/><circle cx="32" cy="24" r="10" fill="#fff"/><path d="M12 54c2-12 10-18 20-18s18 6 20 18z" fill="#fff"/></svg><b>Vous validez</b><em>✓</em><i>avant tout envoi</i><s></s><i>puis l’agent exécute :</i><div class="lg"><img src="{L["gmail"]}"><img src="{L["notion"]}"></div></div>')
# --- listes explicatives (bas de slide)
def row(n, t, d, c=NAVY): return f'<div class="r"><img src="{L[n]}"><div><b>{t}</b><i>{d}</i></div></div>' if n else f'<div class="r"><span class="dot" style="border-color:{c};{"background:"+c if c == "#18C27A" else ""}"></span><div><b>{t}</b><i>{d}</i></div></div>'
cols = [
 ("OUTILS", "ce que Claude Code lit", [("gmail", "Gmail", "les demandes des clients"), ("google-agenda", "Agenda", "vos disponibilités"), ("qonto", "Qonto", "les paiements reçus"), ("notion", "Notion", "clients, tarifs, factures")]),
 ("AGENTS", "un rôle chacun", [("claude", "Claude Code", "orchestre les 3 agents"), (None, "Demandes", "lit un mail, prépare le devis", BLUE), (None, "Paiements", "repère les factures en retard", GREEN), (None, "Relances", "rédige la relance adaptée", ORANGE)]),
 ("LIVRABLES", "où les trouver", [("gmail", "Devis à valider", "brouillon dans Gmail"), ("gmail", "Relance à valider", "brouillon dans Gmail"), ("notion", "Suivi des paiements", "mis à jour dans Notion"), (None, "Vous validez", "rien ne part sans vous", "#18C27A")]),
]
for i, (t, c, rows) in enumerate(cols):
    html.append(f'<div class="card" style="left:{60 + i * 330}px"><div class="h"><b>{t}</b><i>{c}</i></div>' + "".join(row(*r) for r in rows) + '</div>')
page = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA Freelance — schéma workflow</title><style>
*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:{NAVY};background:linear-gradient(160deg,#F1ECFF 0%,#E3E4FF 55%,#EEF2FF 100%)}}
.bg{{position:absolute;border-radius:50%;background:rgba(255,255,255,.35)}}
.badge{{position:absolute;left:50%;transform:translateX(-50%);top:36px;height:50px;padding:0 24px;border-radius:30px;background:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;gap:7px;box-shadow:0 4px 14px rgba(11,20,51,.1)}}.badge i{{width:11px;height:11px;border-radius:50%;background:#FF3B4E}}
h1{{position:absolute;left:60px;top:104px;width:960px;font-weight:900;font-size:92px;line-height:1.04;letter-spacing:-2px;white-space:nowrap;color:#000}}h1 span{{background:#FFD93B;border-radius:18px;padding:0 14px;margin-left:-14px}}
.sub{{position:absolute;left:60px;top:300px;white-space:nowrap;font-weight:800;font-size:54px;letter-spacing:-1px;color:{NAVY}}}
.row{{position:absolute;left:60px;display:flex;gap:12px}}.chip{{height:40px;padding:0 18px;border-radius:20px;font-size:19px;display:flex;align-items:center;gap:9px;font-weight:700}}.chip svg{{flex:none}}
.tag{{position:absolute;top:{410 + DY}px;height:32px;padding:0 16px 0 4px;border-radius:16px;background:{NAVY};color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;gap:9px;letter-spacing:.3px}}.tag .n{{width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:14px}}
.cap{{position:absolute;top:{447 + DY}px;font-size:14px;color:{GREY};width:200px;line-height:1.2}}
.pill{{position:absolute;height:28px;padding:0 14px;border-radius:14px;color:#fff;font-weight:800;font-size:16px;display:flex;align-items:center}}
.lab{{position:absolute;text-align:center;line-height:1.12;font-size:16px}}.lab b{{display:block;font-weight:800}}
.note{{position:absolute;font-size:14px;font-style:italic;color:#3B4270;line-height:1.15}}
img{{position:absolute}}
.hub{{position:absolute;background:#fff;border:5px solid {NAVY};border-radius:44px;box-shadow:0 10px 30px rgba(11,20,51,.15)}}
.hubin{{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center}}.hubin img{{position:static}}.hubin b{{font-size:24px;font-weight:900;margin-top:6px}}.hubin i{{font-style:normal;font-size:15px;color:{GREY};margin-bottom:8px}}.hubin u{{text-decoration:none;font-size:13px;font-weight:800;letter-spacing:1.2px;background:{NAVY};color:#fff;padding:3px 12px;border-radius:12px;margin-bottom:6px}}
.hubin span{{display:block;width:164px;padding:4px 0;margin:3px 0;border-radius:15px;background:#EEF0FB;font-weight:700;font-size:15px}}
.val{{position:absolute;background:{NAVY};border-radius:40px;box-shadow:0 10px 30px rgba(11,20,51,.25)}}
.valin{{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center;color:#fff}}.valin b{{font-size:22px;font-weight:900;margin-top:10px;line-height:1.1}}.valin em{{font-style:normal;margin-top:12px;width:40px;height:40px;border-radius:50%;background:#18C27A;color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center;font-weight:900}}.valin i{{font-style:normal;font-size:14px;opacity:.85;margin-top:8px;line-height:1.2}}
.valin s{{display:block;width:60px;height:2px;background:rgba(255,255,255,.3);margin:20px 0 10px}}.valin .lg{{display:flex;gap:8px;margin-top:10px}}.valin .lg img{{position:static;width:44px;height:44px;background:#fff;border-radius:12px;padding:5px}}
.port{{position:absolute;width:22px;height:22px;border-radius:50%;background:#fff;border:6px solid}}
.oc{{position:absolute;width:166px;height:76px;background:#fff;border:4px solid;border-radius:18px;display:flex;align-items:center;gap:8px;padding:0 8px;box-shadow:0 6px 16px rgba(11,20,51,.12)}}.oc img{{position:static;width:34px;height:34px;flex:none}}.oc b{{display:block;font-size:15px;font-weight:800;line-height:1.1}}.oc i{{display:block;font-style:normal;font-size:13px;color:{GREY};margin-top:3px}}
.card{{position:absolute;top:{BOT + 18}px;width:300px;height:286px;background:#fff;border-radius:26px;padding:14px 16px;box-shadow:0 8px 24px rgba(11,20,51,.1)}}
.card .h{{display:flex;align-items:baseline;gap:8px;margin-bottom:8px}}.card .h b{{font-size:15px;font-weight:900;letter-spacing:1px;background:{NAVY};color:#fff;padding:4px 12px;border-radius:12px}}.card .h i{{font-style:normal;font-size:14px;color:{GREY}}}
.card .r{{display:flex;align-items:center;gap:10px;height:56px}}.card .r img{{position:static;width:34px;height:34px;flex:none}}.card .dot{{width:34px;height:34px;flex:none;border-radius:50%;background:#fff;border:7px solid {NAVY}}}.card .r b{{display:block;font-size:17px;font-weight:800;line-height:1.1}}.card .r i{{display:block;font-style:normal;font-size:14.5px;color:{GREY};margin-top:2px;line-height:1.15}}
svg.map{{position:absolute;left:0;top:0}}</style>
<div class="bg" style="width:420px;height:420px;right:-120px;top:-150px"></div><div class="bg" style="width:300px;height:300px;right:-60px;top:70px"></div>
<div class="badge">REFLEX<i></i>IA</div>
<h1><span>Système IA</span><br>Freelance</h1>
<div class="sub">du devis au paiement</div>
<div class="row" style="top:372px"><div class="chip" style="background:#fff">ICP : freelance solo</div><div class="chip" style="background:#9FE3BF"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#18C27A"/><path d="M8 14.5l4 4 8-9" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>devis et relances prêts à valider</div></div>
<div class="row" style="top:418px"><div class="chip" style="background:#FFC9C4"><svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#E5384D"/><path d="M9 9l10 10M19 9L9 19" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>devis le soir, relances à la main</div></div>
<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>
{''.join(html)}
<script>const h=document.querySelector('h1');let s=88;while(h.scrollWidth>960&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>'''
(here / "schema-workflow.html").write_text(page, encoding="utf-8")
print("ok")
