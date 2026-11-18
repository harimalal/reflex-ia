#!/usr/bin/env python3
"""Système IA — contenu LinkedIn (v3) : schéma de flux complet (entrées → Claude Code et sous-agents → pack livré, décisions et boucles)
+ 3 slides de prompt à copier-coller. Rendu : node render.cjs <html> <png> (Playwright, 2160×2700)."""
import base64, math, pathlib, re
here = pathlib.Path(__file__).parent
def logo(n): return "data:image/png;base64," + base64.b64encode((here / "logos" / f"{n}.png").read_bytes()).decode()
L = {n: logo(n) for n in ("gmail", "notion", "google-agenda", "claude")}
L["google-drive"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"><path d="M5 12a3 3 0 0 1 3-3h10l4 5h14a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/></svg>').decode()
L["web"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3" stroke-linecap="round"><circle cx="22" cy="22" r="18"/><ellipse cx="22" cy="22" rx="8" ry="18"/><path d="M4 22h36M7 12h30M7 32h30"/></svg>').decode()
L["link"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="4" stroke-linecap="round"><path d="M19 25a8 8 0 0 0 11 0l6-6a8 8 0 0 0-11-11l-3 3"/><path d="M25 19a8 8 0 0 0-11 0l-6 6a8 8 0 0 0 11 11l3-3"/></svg>').decode()
L["user"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44"><circle cx="22" cy="22" r="22" fill="#0B1433"/><circle cx="22" cy="16" r="7" fill="#fff"/><path d="M8 38c1-9 7-13 14-13s13 4 14 13z" fill="#fff"/></svg>').decode()
BLUE, GREEN, PURPLE, AMBER, ORANGE, NAVY, GREY = "#2F6FED", "#12A56B", "#8B5CF6", "#F5A524", "#F08A24", "#0B1433", "#5B6285"
CHK = '<svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#18C27A"/><path d="M8 14.5l4 4 8-9" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CRS = '<svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#E5384D"/><path d="M9 9l10 10M19 9L9 19" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>'
BASE_CSS = f'''*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:{NAVY};background:linear-gradient(160deg,#F1ECFF 0%,#E3E4FF 55%,#EEF2FF 100%)}}
.bg{{position:absolute;border-radius:50%;background:rgba(255,255,255,.35)}}
.badge{{position:absolute;left:50%;transform:translateX(-50%);top:28px;height:44px;padding:0 22px;border-radius:30px;background:#fff;font-weight:900;font-size:24px;display:flex;align-items:center;gap:7px;box-shadow:0 4px 14px rgba(11,20,51,.1)}}.badge i{{width:10px;height:10px;border-radius:50%;background:#FF3B4E}}
h1{{position:absolute;left:60px;width:960px;text-align:center;font-weight:900;white-space:nowrap;color:#000}}
.sub{{position:absolute;left:60px;width:960px;text-align:center;white-space:nowrap;font-weight:800;color:{NAVY}}}
img{{position:absolute}}'''
CHIP = f"""<div class="chip-st"><svg width="150" height="140" viewBox="0 0 150 140"><rect x="3" y="3" width="144" height="134" rx="26" fill="#fff"/><g transform="translate(75 70)">""" + "".join(f'<rect x="{-39 + i * 15.6:.1f}" y="-58" width="7" height="15" rx="2" fill="#FFD93B"/><rect x="{-39 + i * 15.6:.1f}" y="43" width="7" height="15" rx="2" fill="#FFD93B"/><rect x="-58" y="{-39 + i * 15.6:.1f}" width="15" height="7" rx="2" fill="#FFD93B"/><rect x="43" y="{-39 + i * 15.6:.1f}" width="15" height="7" rx="2" fill="#FFD93B"/>' for i in range(6)) + f"""<rect x="-48" y="-48" width="96" height="96" rx="14" fill="#0B1433"/><rect x="-37" y="-37" width="74" height="74" rx="8" fill="none" stroke="#2F6FED" stroke-width="2"/><path d="M-48 -20h11M-48 20h11M48 -20h-11M48 20h-11M-20 -48v11M20 -48v11M-20 48v-11M20 48v-11" stroke="#2F6FED" stroke-width="2" stroke-linecap="round"/><circle cx="-30" cy="-30" r="3.5" fill="#FFD93B"/><text x="0" y="-2" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="#fff" letter-spacing=".5">SYSTÈME</text><text x="0" y="25" text-anchor="middle" font-family="Inter" font-weight="900" font-size="28" fill="#FFD93B">IA</text></g></svg></div>"""
CHIP_CSS = ".chip-st{position:absolute;left:30px;top:14px;transform:rotate(-6deg);filter:drop-shadow(0 8px 12px rgba(11,20,51,.28))}"
L["doc"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4h16l8 8v28H11z"/><path d="M27 4v8h8M17 21h14M17 27h14M17 33h9"/></svg>').decode()
GR = {"peach": "linear-gradient(160deg,#FFEDE0 0%,#FFE1CF 55%,#FFF1E8 100%)", "mint": "linear-gradient(160deg,#E4F7EE 0%,#CFEFE0 55%,#EAF9F2 100%)",
      "sky": "linear-gradient(160deg,#E4F0FF 0%,#D2E5FF 55%,#EBF3FF 100%)", "rose": "linear-gradient(160deg,#FFE9EE 0%,#FFDAE3 55%,#FFF0F3 100%)",
      "lav": "linear-gradient(160deg,#F1ECFF 0%,#E3E4FF 55%,#EEF2FF 100%)", "sand": "linear-gradient(160deg,#FBF3E1 0%,#F5E8CC 55%,#FDF7EA 100%)",
      "light": "linear-gradient(160deg,#F7F9FF 0%,#F2F5FF 100%)", "white": "#FFFFFF",
      "night": "linear-gradient(160deg,#2A3F9E 0%,#16245C 55%,#0B1433 100%)"}
def bgcss(k):
    if not k: return ""
    c = f"body{{background:{GR[k]}}}"
    if k == "night": c += ".bg{background:rgba(255,255,255,.07)}h1{color:#fff}h1 .st,.sub{color:#E8ECFF}"
    return c
BG = '<style>' + CHIP_CSS + '</style><div class="bg" style="width:420px;height:420px;right:-120px;top:-150px"></div><div class="bg" style="width:300px;height:300px;right:-60px;top:70px"></div><div class="badge">REFLEX<i></i>IA</div>' + CHIP

# ============================================================ SLIDE 1 : schéma de flux
svg, html, html_bg = [], [], []
def path_arrow(pts, col=NAVY, dash=None, w=4, head=True):
    d = "M" + " L".join(f"{x} {y}" for x, y in pts)
    x1, y1 = pts[-2]; x2, y2 = pts[-1]; a = math.atan2(y2 - y1, x2 - x1)
    bx, by = x2 - 11 * math.cos(a), y2 - 11 * math.sin(a); px, py = -math.sin(a) * 7.5, math.cos(a) * 7.5
    if head:
        pts2 = pts[:-1] + [(bx, by)]; d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts2)
    da = f' stroke-dasharray="{dash}"' if dash else ""
    svg.append(f'<path d="{d}" stroke="{col}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"{da}/>')
    if head: svg.append(f'<polygon points="{x2},{y2} {bx + px:.1f},{by + py:.1f} {bx - px:.1f},{by - py:.1f}" fill="{col}"/>')
def tagpill(x, y, text, w=None): html.append(f'<div class="tg" style="left:{x}px;top:{y}px">{text}</div>')
def card(x, y, w, h, title, sub, col, model=None, icons=(), cls=""):
    if __import__("os").environ.get("CARDLINE", "0") == "0" and y < 1150: cls += " nb"
    ic = "".join(f'<img class="ic" src="{L[n]}">' for n in icons)
    m = f'<em class="mdl" style="background:{col}">{model}</em>' if model else ""
    bst = f' style="color:color-mix(in srgb,{col} 58%,#0B1433)"' if model else ""
    html.append(f'<div class="cd {cls}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-color:color-mix(in srgb,{col} 70%,#fff)">{ic}<div class="tx"><b{bst}>{title}{m}</b><i>{sub}</i></div></div>')
def diamond(cx, cy, l1, l2, d=88):
    h = d // 2
    svg.append(f'<polygon points="{cx},{cy - h} {cx + h},{cy} {cx},{cy + h} {cx - h},{cy}" fill="#FFF3CC" stroke="{AMBER}" stroke-width="4" stroke-linejoin="round"/>')
    html.append(f'<div class="dm" style="left:{cx - 44}px;top:{cy - 20}px;width:88px">{l1}<br>{l2}</div>')
def smalllab(x, y, text, col=NAVY): html.append(f'<div class="sl" style="left:{x}px;top:{y}px;color:{col}">{text}</div>')

CTR = (210, 540, 870)
RED = "#E5384D"; TEAL = "#0E9AA7"; ROSE = "#E5538A"
import os
MCSS = ""
if os.environ.get("MARKER", "1") == "1":
    _name, _w = {"kalam": ("kalam-latin-700-normal.woff2", 700), "gochi": ("gochi-hand-latin-400-normal.woff2", 400), "pm": ("permanent-marker-latin-400-normal.woff2", 400)}[os.environ.get("MFONT", "kalam")]
    _f = base64.b64encode((here / "fonts" / _name).read_bytes()).decode()
    MCSS = ("@font-face{font-family:'PM';font-weight:" + str(_w) + ";src:url(data:font/woff2;base64," + _f + ") format('woff2')}"
            "h1 .st{font-family:'PM',Inter,sans-serif;font-weight:" + str(_w) + ";letter-spacing:0;font-size:" + os.environ.get("MSIZE", "52") + "px;color:#1E1B5E;display:inline-block;position:relative;z-index:0;line-height:1.2;margin-top:-6px}"
            "h1 .st::before{content:'';position:absolute;left:-10px;right:-10px;bottom:12px;height:13px;background:rgba(255,217,59,.8);border-radius:4px;z-index:-1}")
OUTL = os.environ.get("OUTLINE", "0") == "1"
PCT = 13 if OUTL else 18
d2, d3, d4, dS, dL = 14, 28, 42, 56, 62          # espaces ajoutés entre les sections
def band(y0, y1, col, num, name, typ=""):
    bd = f"border-color:{col};" if OUTL else "border:0;"
    html_bg.append(f'<div class="band" style="left:50px;top:{y0}px;width:980px;height:{y1 - y0}px;{bd}background:color-mix(in srgb,{col} {PCT}%,#fff)"></div>')
    html.append(f'<div class="tabrow" style="top:{y0 - 17}px"><span class="ct2" style="background:{col}">{(typ + " <i>·</i> ") if typ else ""}{name}</span></div>')
    html.append(f'<div class="numc" style="left:60px;top:{y0 - 13}px;background:{col}">{num}</div>')
band(296, 452, BLUE, 1, "COLLECTE"); band(492, 722, TEAL, 2, "RAPPROCHEMENT"); band(762, 876, ROSE, 3, "LES 3 CAS"); band(916, 1026, PURPLE, 4, "CLÔTURE")
def role(y0, y1, l1, l2):
    xl, xr, r = 24, 42, 12; xm = (xl + xr) / 2; ym = (y0 + y1) / 2
    svg.append(f'<path d="M{xr} {y0 + 3} Q{xm} {y0 + 3} {xm} {y0 + 3 + r} L{xm} {ym - r} Q{xm} {ym} {xl} {ym} Q{xm} {ym} {xm} {ym + r} L{xm} {y1 - 3 - r} Q{xm} {y1 - 3} {xr} {y1 - 3}" stroke="#1E1B5E" fill="none" stroke-linecap="round" class="brace"/>')
    html.append(f'<div class="rl" style="top:{y0}px;height:{y1 - y0}px"><span>{l1}<br>{l2}</span></div>')
role(296, 452, "Données", "d’entrée"); role(492, 1026, "Système", "agent IA")
html.append('<style>.tbl{position:absolute;background:#fff;border-radius:14px;padding:6px 14px;box-shadow:0 1px 5px rgba(11,20,51,.07)}.tbl .th{display:flex;justify-content:space-between;align-items:center;height:22px;font-size:12px;font-weight:700;color:#7C83A6}.tbl .tr{display:flex;align-items:center;height:29px;border-top:1px solid #EEF0FB;font-size:14.5px;font-weight:600}.tbl .tr span:nth-child(1){width:236px}.tbl .tr span:nth-child(2){flex:1;color:#6B7295;font-weight:500}.tbl .tr em{font-style:normal;font-size:11px;font-weight:900;color:#fff;padding:3px 10px;border-radius:9px;letter-spacing:.4px;width:112px;text-align:center}</style>')
GOOD, WARN, BAD = GREEN, "#D98200", "#E5384D"
# ---- 1. COLLECTE : deux flux en parallèle
card(92, 316, 440, 50, "Relevé bancaire", "export CSV déposé par vous", BLUE, icons=("doc",), cls="one")
card(574, 316, 440, 50, "Factures reçues", "pièces jointes du label « factures »", BLUE, icons=("gmail",), cls="one")
card(92, 384, 440, 52, "Lecteur de relevé", "une ligne par mouvement, dans Notion", BLUE, model="haiku")
card(574, 384, 440, 52, "Collecteur de factures", "lit le PDF : fournisseur, date, montant", BLUE, model="haiku")
path_arrow([(312, 366), (312, 384)], BLUE); path_arrow([(794, 366), (794, 384)], BLUE)
# ---- 2. RAPPROCHEMENT : les deux flux convergent
card(332, 512, 420, 52, "Rapprocheur", "associe chaque mouvement à sa pièce", TEAL, model="sonnet")
path_arrow([(312, 436), (312, 538), (332, 538)], BLUE); path_arrow([(794, 436), (794, 538), (752, 538)], BLUE)
html.append(f'<div class="tbl" style="left:232px;top:584px;width:620px;height:122px"><div class="th"><span>Table de rapprochement</span><span>base Notion « Mouvements »</span></div>'
  f'<div class="tr"><span>Abonnement logiciel</span><span>facture reçue</span><em style="background:{GOOD}">RAPPROCHÉE</em></div>'
  f'<div class="tr"><span>Matériel</span><span>2 pièces possibles</span><em style="background:{WARN}">À VÉRIFIER</em></div>'
  f'<div class="tr"><span>Déjeuner client</span><span>aucune pièce</span><em style="background:{BAD}">MANQUANTE</em></div></div>')
path_arrow([(542, 564), (542, 584)], TEAL)
# ---- 3. LES 3 CAS (selon le statut)
svg.append(f'<line x1="237" y1="742" x2="853" y2="742" stroke="{NAVY}" stroke-width="4" stroke-linecap="round"/>')
path_arrow([(542, 706), (542, 742)], NAVY, head=False)
for cx in (237, 650, 853): path_arrow([(cx, 742), (cx, 784)], NAVY)
for cx, t, c in [(237, "RAPPROCHÉE", GOOD), (650, "À VÉRIFIER", WARN), (853, "MANQUANTE", BAD)]: html.append(f'<div class="sp" style="left:{cx + 8}px;top:752px;background:{c}">{t}</div>')
card(92, 784, 290, 66, "Archiviste", "classe dans Drive, dossier du mois", ROSE, model="haiku", icons=("google-drive",))
card(404, 784, 276, 66, "Vous tranchez", "vous choisissez la bonne pièce", ROSE, icons=("user",))
card(692, 784, 322, 66, "Chasseur de pièces", "brouillon de demande, 2 relances max", ROSE, model="haiku", icons=("gmail",))
path_arrow([(1014, 817), (1046, 817), (1046, 410), (1014, 410)], BLUE, "7 7", 4)
smalllab(700, 853, "la pièce reçue repart au collecteur", BLUE)
# ---- 4. CLÔTURE
card(92, 941, 290, 60, "Contrôleur", "montants cohérents, doublons repérés", PURPLE, model="sonnet")
path_arrow([(237, 850), (237, 941)], NAVY)
path_arrow([(542, 850), (542, 888), (237, 888)], NAVY, head=False)
path_arrow([(382, 971), (408, 971)], NAVY)
diamond(450, 971, "Vous", "validez ?", d=84)
path_arrow([(492, 971), (540, 971)], NAVY); smalllab(504, 951, "oui", NAVY)
card(540, 941, 236, 60, "Rédacteur du récap", "brouillon pour votre comptable", PURPLE, model="sonnet")
path_arrow([(776, 971), (812, 971)], NAVY)
card(812, 941, 202, 60, "Mois clôturé", "statut dans Notion", PURPLE, icons=("notion",))
path_arrow([(450, 1013), (450, 1038), (70, 1038), (70, 971), (92, 971)], ORANGE, "7 7", 4)
smalllab(462, 1018, "non", ORANGE)
html.append(f'<div class="loopl" style="left:110px;top:1029px;color:{ORANGE}">retour au contrôleur · 2 tours max</div>')
# ---- SORTIES
PT, PB = 1066, 1184
html_bg.append(f'<div class="pk" style="left:50px;top:{PT}px;width:980px;height:{PB - PT}px"></div>')
html.append(f'<div class="tabrow" style="top:{PT - 17}px"><span class="ct2" style="background:{GREEN}">SORTIES <span style="font-weight:600;letter-spacing:0;opacity:.9">&nbsp; ce que vous recevez chaque mois</span></span></div>')
html.append(f'<div class="numc" style="left:60px;top:{PT - 13}px;background:{GREEN}">5</div>')
role(PT, PB, "Livrables", "en sortie")
path_arrow([(913, 1001), (913, PT + 22)], GREEN, w=5); smalllab(925, 1036, "livre le pack", GREEN)
pk = [("Table rapprochée", "mouvement → pièce", "notion", "Notion · Mouvements"), ("Pièces classées", "un dossier par mois", "google-drive", "Drive"), ("Pièces manquantes", "liste + brouillons", "gmail", "Gmail · brouillons"), ("Récap comptable", "1 page, à relire", "gmail", "Gmail · brouillon"), ("Rappel de clôture", "prochaine clôture", "google-agenda", "Agenda")]
for i, (t, s_, n, w_) in enumerate(pk):
    html.append(f'<div class="pc" style="left:{66 + i * 189}px;top:{PT + 30}px"><b>{t}</b><i>{s_}</i><span><img src="{L[n]}">{w_}</span></div>')
# ---- BOUCLE mensuelle
DY = 1224
card(800, DY, 220, 52, "Vous corrigez", "rapprochements faux", NAVY, icons=("user",))
card(545, DY, 230, 52, "Corrections", "base Mouvements", NAVY, icons=("notion",))
card(290, DY, 230, 52, "Analyste", "règles de rapprochement", PURPLE, model="opus")
card(60, DY, 208, 52, "Règles", "après accord", PURPLE, icons=("claude",))
path_arrow([(908, PB), (908, DY)], NAVY)
for a, b in [(800, 775), (545, 520), (290, 268)]: path_arrow([(a, DY + 26), (b, DY + 26)], PURPLE)
smalllab(70, DY - 20, "boucle mensuelle : vos corrections affinent le rapprochement", PURPLE)
legend_html = f'<div class="lg"><span style="color:{AMBER}">◆</span> décision <span class="sep"></span><span style="color:{ORANGE}">- - ▶</span> retour pour correction <span class="sep"></span><span style="color:{BLUE}">- - ▶</span> pièce reçue <span class="sep"></span><span style="color:{PURPLE}">· · ▶</span> boucle mensuelle <span class="sep"></span><span style="color:{PURPLE}">■</span> harnais : lu par tous les agents</div>'
ICPS = ["Freelance", "TPE", "E-commerçant", "Profession libérale", "Association", "Gérant"]
icp_html = '<div class="icps"><span class="for">POUR</span>' + "".join(f'<span class="icp">{x}</span>' for x in ICPS) + '</div>'
SCHEMA_CSS = f""".uc{{position:absolute;left:50%;transform:translateX(-50%);top:174px;height:40px;padding:0 24px;border-radius:20px;background:#fff;font-size:22px;font-weight:800;display:flex;align-items:center;white-space:nowrap;box-shadow:0 4px 14px rgba(11,20,51,.08)}}
.row{{position:absolute;left:60px;width:960px;display:flex;gap:14px;justify-content:center;top:258px}}.dg{{position:absolute;left:0;top:0;width:1080px;height:1350px;transform:translate(0,28px) scale(.94);transform-origin:540px 280px}}.chip{{height:36px;padding:0 16px;border-radius:18px;font-size:18px;display:flex;align-items:center;gap:9px;font-weight:700}}.chip svg{{flex:none;width:26px;height:26px}}
.band{{position:absolute;border:2px solid;border-radius:26px}}.rl{{position:absolute;left:-20px;width:52px;display:flex;align-items:center;justify-content:center}}.rl span{{display:block;transform:rotate(-90deg);white-space:nowrap;text-align:center;font-family:'PM',Inter,sans-serif;font-weight:700;font-size:22px;line-height:1.1;color:#1E1B5E}}svg.map path.brace{{stroke-width:2.2px !important;opacity:.75 !important}}.numc{{position:absolute;width:34px;height:34px;border-radius:50%;color:#fff;font-size:17px;font-weight:800;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-sizing:border-box;line-height:1}}.tabrow{{position:absolute;left:50px;width:980px;height:34px;display:flex;justify-content:center;pointer-events:none}}.ct2 i{{font-style:normal;opacity:.7;margin:0 6px}}.ct2{{height:34px;padding:0 18px;border-radius:17px;color:#fff;font-size:14px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;white-space:nowrap}}.strip{{position:absolute;width:26px;border-radius:13px;background:{PURPLE};display:flex;align-items:center;justify-content:center}}.strip span{{writing-mode:vertical-rl;transform:rotate(180deg);color:#fff;font-size:12.5px;font-weight:800;letter-spacing:.6px;white-space:nowrap}}.cd.one{{padding:0 10px}}.cd.one .tx b{{font-size:15px;white-space:nowrap}}.cd.one .tx i{{font-size:12px;margin-top:1px}}.sp{{position:absolute;height:16px;padding:0 8px;border-radius:8px;color:#fff;font-size:11px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center}}.cd.br .tx i{{font-size:13.5px;line-height:1.3;margin-top:5px}}.tg{{position:absolute;height:30px;padding:0 14px;border-radius:15px;background:{NAVY};color:#fff;font-size:14px;font-weight:900;letter-spacing:.8px;display:flex;align-items:center}}
.cd{{position:absolute;background:#fff;border:2px solid;border-radius:16px;display:flex;align-items:center;gap:10px;padding:0 12px;box-shadow:0 5px 14px rgba(11,20,51,.09)}}.cd .ic{{position:static;width:32px;height:32px;flex:none}}
.cd .tx b{{display:flex;align-items:center;gap:7px;font-size:17px;font-weight:800;line-height:1.1;white-space:nowrap}}.cd .tx i{{display:block;font-style:normal;font-size:13px;color:{GREY};margin-top:3px;line-height:1.15}}
.mdl{{font-style:normal;font-size:11px;font-weight:800;color:#fff;padding:2px 8px;border-radius:9px;letter-spacing:.4px}}
.cd.wide .tx{{display:flex;align-items:center;gap:12px}}.cd.wide .tx i{{margin-top:0}}.cd.wide .tx b{{flex:none}}.cd.wide{{padding:0 16px}}
.ct{{position:absolute;border:5px solid {NAVY};border-radius:38px;background:rgba(255,255,255,.5);box-shadow:0 10px 30px rgba(11,20,51,.12)}}
.ctab{{position:absolute;height:34px;padding:0 16px 0 8px;border-radius:17px;background:{NAVY};color:#fff;font-size:14px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;gap:8px;white-space:nowrap}}.ctab img{{position:static;width:22px;height:22px}}.ctab span{{font-weight:600;letter-spacing:0;opacity:.85}}.ctab.green{{background:{GREEN};padding-left:16px}}
.dm{{position:absolute;text-align:center;font-size:12.5px;font-weight:800;line-height:1.15;display:flex;align-items:center;justify-content:center;height:40px;color:{NAVY}}}
.sl{{position:absolute;font-size:13.5px;font-weight:700;font-style:italic;white-space:nowrap;line-height:1.15}}
.loopl{{position:absolute;font-size:13px;font-weight:800;white-space:nowrap;background:#EDEBFF;padding:0 6px}}
.pk{{position:absolute;border:{'2px solid '+GREEN if OUTL else '0'};border-radius:30px;background:color-mix(in srgb,{GREEN} {PCT}%,#fff)}}
.pc{{position:absolute;width:176px;height:80px;background:#fff;border-radius:14px;padding:8px 10px;box-shadow:0 4px 12px rgba(11,20,51,.08)}}.pc b{{display:block;font-size:16px;font-weight:800;line-height:1.1}}.pc i{{display:block;font-style:normal;font-size:12.5px;color:{GREY};margin-top:2px}}.pc span{{display:flex;align-items:center;gap:6px;margin-top:5px;font-size:12.5px;font-weight:700;color:{NAVY}}}.pc span img{{position:static;width:18px;height:18px}}
.lg{{position:absolute;left:0;width:1080px;top:1254px;text-align:center;font-size:13.5px;font-weight:700;color:{GREY}}}.lg .sep{{display:inline-block;width:18px}}
.icps{{position:absolute;left:0;width:1080px;top:1284px;display:flex;justify-content:center;align-items:center;gap:10px}}.icps .for{{font-size:13px;font-weight:900;letter-spacing:1.5px;color:{GREY};margin-right:4px}}.icps .icp{{background:#fff;border-radius:19px;padding:8px 15px;font-size:16px;font-weight:700;box-shadow:0 3px 10px rgba(11,20,51,.07);white-space:nowrap}}
svg.map{{position:absolute;left:0;top:0}}svg.map path,svg.map line{{stroke-width:2.4px}}svg.map polygon{{stroke-width:2.4px}}
.cd{{box-shadow:none;border-width:1.2px}}.cd.nb{{border-color:transparent !important;box-shadow:0 1px 5px rgba(11,20,51,.07)}}.cd .tx b{{font-weight:600;font-size:16px}}.cd.sm .tx b,.cd.one .tx b{{font-size:14px}}.cd .tx i{{color:#7C83A6}}.mdl{{font-weight:700;font-size:10.5px;padding:1px 7px;opacity:.85}}
.pc{{box-shadow:none}}.pc b{{font-weight:600;font-size:15px}}.ct2{{font-weight:700;font-size:13px}}.dm{{font-weight:600}}.sl{{font-weight:600}}.loopl{{font-weight:700}}
svg.map path,svg.map line{{stroke-width:1.5px;opacity:.65}}svg.map polygon{{stroke-width:1.5px;opacity:.8}}"""
schema = f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Compta : du justificatif perdu à la clôture, schéma de flux</title><style>{BASE_CSS}{bgcss(__import__('os').environ.get('SCHEMA_BG','light'))}{SCHEMA_CSS}{MCSS}
h1{{top:90px;font-size:70px;line-height:1.12;letter-spacing:-2.2px}}h1 .st{{font-size:52px;font-weight:600;letter-spacing:-1.2px;color:#1B2250}}h1 .hl{{display:inline-block;background:#fff;color:#1E1B5E;border-radius:22px;padding:0 26px 4px;margin-bottom:2px;box-shadow:0 6px 18px rgba(11,20,51,.12)}}</style>
{BG}<h1><span class="hl">Compta :</span><br><span class="st">du justificatif perdu à la clôture</span></h1>
<div class="row"><div class="chip" style="background:#9FE3BF">{CHK}pièces rapprochées, manquants listés</div><div class="chip" style="background:#FFC9C4">{CRS}justificatifs perdus, clôture au dernier moment</div></div>
<div class="dg">{''.join(html_bg)}<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>{''.join(html)}</div>{legend_html}{icp_html}<script>const h=document.querySelector('h1');let s=70;while((h.scrollWidth>960||h.querySelector('.hl').offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>"""
(here / "schema-v3.html").write_text(schema, encoding="utf-8")
print("schema ok")

# ============================================================ SLIDES 2 à 4 : prompt à copier-coller (3 parties)
def sec(name, col): return f'<b style="color:{col}">{name}</b>'
C1, C2, C3, C4, C5, C6 = "#8DB8FF", "#C4B5FD", "#FFD93B", "#5EE6A0", "#FFB066", "#D8B4FE"
PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de clôture mensuelle : rapprocher mon relevé bancaire et mes justificatifs, relancer les pièces manquantes et préparer le récap pour mon comptable. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Aucun mail ne part sans moi. Tu prépares, tu ne donnes aucun conseil comptable ni fiscal : mon comptable décide.</p>
<p>{sec("ÉTAPE 1 · OUTILS GRATUITS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Gmail, Google Drive, Google Agenda, Notion. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Si Gmail ou Drive n’apparaissent pas, dis-le-moi et propose une alternative. La banque n’est pas connectée : je dépose chaque mois l’export CSV de mon relevé dans le dossier du projet. Explique-moi comment créer le label Gmail « factures » (filtre sur les pièces jointes) et un dossier Drive « Compta » avec un sous-dossier par mois. Teste chaque connexion : lis 3 mails du label, liste le dossier Drive, lis une page Notion et mes événements de la semaine.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée 3 bases :<br>• Pièces : fournisseur, date, montant, lien Drive, mois<br>• Mouvements : date, libellé, montant, pièce liée, statut (rapprochée, à vérifier, manquante), nombre de relances, mois<br>• Récaps : mois, statut (à compléter, clôturé), récap</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 6 questions : mon activité, mes catégories de dépenses, mon comptable et le format qu’il préfère, l’écart de montant toléré pour rapprocher, le délai entre deux relances, ce qui est personnel et à exclure. Puis écris CLAUDE.md (une dépense = un mouvement + une pièce, rien d’inventé, jamais d’envoi, aucun conseil fiscal, mes données bancaires ne sortent pas du projet) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• lecteur-releve (haiku) : lit l’export CSV du mois et crée une ligne par mouvement dans Mouvements. Outils : lecture de fichiers, Notion.<br>
• collecteur-factures (haiku) : lit les pièces jointes du label « factures », en tire fournisseur, date et montant, enregistre dans Pièces. Outils : Gmail (lecture), Notion.<br>
• rapprocheur (sonnet) : associe chaque mouvement à sa pièce (même montant, date proche, fournisseur) et pose le statut : rapprochée, à vérifier si plusieurs pièces possibles, manquante si aucune. Outils : Notion.<br>
• archiviste (haiku) : classe chaque pièce rapprochée dans le dossier Drive du mois. Outils : Drive, Notion.<br>
• chasseur-pieces (haiku) : pour chaque pièce manquante, rédige un brouillon de demande au fournisseur ou à moi-même, 2 relances au maximum. Outils : Gmail (brouillons), Notion.<br>
• controleur (sonnet) : vérifie que les montants sont cohérents et repère les doublons. Lecture seule.<br>
• redacteur (sonnet) : écrit le récap d’une page et le brouillon de mail pour mon comptable. Outils : Gmail (brouillons), Notion.<br>
• analyste (opus) : chaque mois, d’après mes corrections, propose 3 règles de rapprochement. Outils : Notion.<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail ni de donner un avis fiscal.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Chaque mois, lecteur-releve et collecteur-factures travaillent en parallèle, puis rapprocheur.<br>2. Rapprochée : archiviste classe la pièce dans Drive. À vérifier : JE TRANCHE entre les pièces possibles. Manquante : chasseur-pieces prépare un brouillon, JE L’ENVOIE moi-même ; la pièce reçue repart chez collecteur-factures.<br>3. controleur vérifie : non conforme, retour à l’agent concerné, 2 tours maximum.<br>4. JE VALIDE ; redacteur écrit le récap pour mon comptable ; JE L’ENVOIE moi-même.<br>5. Le mois passe à « clôturé » dans Récaps.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Chaque mois, je corrige les rapprochements faux ; analyste propose 3 règles de rapprochement ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le traitement (à la demande ou /loop) et le rappel de clôture dans Agenda. Aucun envoi automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc avec un faux relevé de 5 lignes (3 rapprochables, 1 avec deux pièces possibles, 1 sans pièce), montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un mail. Termine par la liste de ce qui reste à régler.</p>'''
CTA_SVG = f'<svg width="34" height="34" viewBox="0 0 64 64"><path d="M8 10h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30L16 58V46H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="{NAVY}"/><circle cx="20" cy="28" r="3.6" fill="#FFD93B"/><circle cx="32" cy="28" r="3.6" fill="#FFD93B"/><circle cx="44" cy="28" r="3.6" fill="#FFD93B"/></svg>'
def prompt_page(body, sub, term_h, cta, num, tot, bg=None):
    return f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA — prompt {num}/{tot}</title><style>{BASE_CSS}{bgcss(bg)}
h1{{top:72px;font-size:76px;line-height:1.1;letter-spacing:-2px}}h1 span{{background:#FFD93B;border-radius:22px;padding:0 18px}}.sub{{top:250px;font-size:32px;letter-spacing:-.4px}}
.term{{position:absolute;left:60px;top:322px;width:960px;height:{term_h}px;background:{NAVY};border-radius:34px;box-shadow:0 18px 44px rgba(11,20,51,.28);padding:0 40px}}
.bar{{height:68px;display:flex;align-items:center;gap:10px;color:#fff}}.bar .d{{width:14px;height:14px;border-radius:50%}}.bar img{{position:static;width:30px;height:30px;margin-left:14px}}.bar b{{font-size:20px;font-weight:800;margin-left:2px}}.bar .cp{{margin-left:auto;font-size:17px;font-weight:700;background:rgba(255,255,255,.14);padding:7px 16px;border-radius:14px}}
.code{{font-family:"JetBrains Mono","DejaVu Sans Mono",monospace;color:#EEF0FB;font-size:22px;line-height:1.42;font-weight:500}}.code p{{margin-bottom:13px}}.code b{{font-weight:800}}.code em{{font-style:normal;color:#8A92B8;margin-right:6px}}.code code{{font-family:inherit;background:rgba(255,255,255,.12);border-radius:6px;padding:1px 6px;color:#fff}}
.cta{{position:absolute;left:50%;top:{322 + term_h - 4}px;margin-left:-230px;width:460px;padding:20px 24px 18px;border-radius:12px;background:#FFD93B;text-align:center;transform:rotate(-3deg);box-shadow:0 14px 26px rgba(11,20,51,.28),0 2px 0 rgba(255,255,255,.5) inset}}
.cta .t{{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:900;font-size:30px;letter-spacing:-.6px;white-space:nowrap}}.cta .s{{font-size:20px;font-weight:700;margin-top:4px}}
.tape{{position:absolute;top:-16px;width:96px;height:32px;background:rgba(236,226,196,.82);box-shadow:0 2px 6px rgba(11,20,51,.18);border-left:2px dotted rgba(11,20,51,.12);border-right:2px dotted rgba(11,20,51,.12)}}</style>
{BG}<h1>Collez ce prompt<br>dans <span>Claude Code</span></h1><div class="sub">{sub}</div>
<div class="term"><div class="bar"><i class="d" style="background:#FF5F57"></i><i class="d" style="background:#FEBC2E"></i><i class="d" style="background:#28C840"></i><img src="{L["claude"]}"><b>Claude Code</b><span class="cp">Copier · {num}/{tot}</span></div><div class="code">{body}</div></div>
{('<div class="cta"><i class="tape" style="left:-34px;transform:rotate(-38deg)"></i><i class="tape" style="right:-34px;transform:rotate(38deg)"></i><div class="t">' + CTA_SVG + 'Commentez « SYSTÈME IA »</div><div class="s">pour recevoir le tuto détaillé</div></div>') if cta else ''}
<script>const c=document.querySelector('.code'),t=document.querySelector('.term');let f=22;while(c.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom-30&&f>14){{f-=.5;c.style.fontSize=f+'px'}}document.title+=' f='+f</script></html>'''
(here / "prompt-v3-1.html").write_text(prompt_page(PART1, "1/3 · outils, Notion et harnais", 940, False, 1, 3, "lav"), encoding="utf-8")
(here / "prompt-v3-2.html").write_text(prompt_page(PART2, "2/3 · les 8 sous-agents", 940, False, 2, 3, "sky"), encoding="utf-8")
(here / "prompt-v3-3.html").write_text(prompt_page(PART3, "3/3 · orchestration, boucle et test", 840, True, 3, 3, "night"), encoding="utf-8")
def txt(h):
    c = re.search(r'<div class="code">(.*?)</div></div>', h, re.S).group(1)
    c = c.replace('<br>', '\n').replace('</p>', '\n\n'); c = re.sub(r'<[^>]+>', '', c)
    return c.replace('&amp;', '&').replace('›', '').strip()
open(here / "prompt-claude-code.md", "w", encoding="utf-8").write("# Prompt à coller dans Claude Code : Système IA contenu LinkedIn (3 parties)\n\n" + "".join(f"## Partie {i}/3\n\n```\n{txt((here / f'prompt-v3-{i}.html').read_text(encoding='utf-8'))}\n```\n\n" for i in (1, 2, 3)) + "Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).\nPrompt non testé dans Claude Code.\n")
print("prompts ok")

# ============================================================ PAGES D'INFORMATION : entrées/outils, agents, processus, livrables, texte du post
L["doc"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4h16l8 8v28H11z"/><path d="M27 4v8h8M17 21h14M17 27h14M17 33h9"/></svg>').decode()
INFO_CSS = f"""h1{{top:90px;font-size:70px;line-height:1.12;letter-spacing:-2.2px}}h1 .st{{font-size:52px;font-weight:600;letter-spacing:-1.2px;color:#1B2250}}h1 .hl{{display:inline-block;background:#fff;color:#1E1B5E;border-radius:22px;padding:0 26px 4px;margin-bottom:2px;box-shadow:0 6px 18px rgba(11,20,51,.12)}}
.sec{{position:absolute;left:60px;height:32px;padding:0 16px;border-radius:16px;background:{NAVY};color:#fff;font-size:14px;font-weight:900;letter-spacing:.9px;display:flex;align-items:center}}
.row{{position:absolute;left:60px;width:960px;background:#fff;border-radius:18px;border-left:8px solid;box-shadow:0 5px 14px rgba(11,20,51,.08);display:flex;align-items:center;gap:16px;padding:0 20px}}
.row img{{position:static;width:40px;height:40px;flex:none}}.row .t b{{display:block;font-size:21px;font-weight:800;line-height:1.1}}.row .t i{{display:block;font-style:normal;font-size:16px;color:{GREY};margin-top:4px;line-height:1.25}}
.tl{{position:absolute;width:300px;height:112px;background:#fff;border-radius:18px;box-shadow:0 5px 14px rgba(11,20,51,.08);display:flex;align-items:center;gap:12px;padding:0 14px}}.tl img{{position:static;width:38px;height:38px;flex:none}}.tl b{{display:block;font-size:18px;font-weight:800;line-height:1.1}}.tl i{{display:block;font-style:normal;font-size:13.5px;color:{GREY};margin-top:3px;line-height:1.2}}
.mdl2{{font-style:normal;font-size:12px;font-weight:800;color:#fff;padding:2px 9px;border-radius:9px;margin-left:8px;vertical-align:2px}}
.ag{{position:absolute;left:60px;width:960px;height:94px;background:#fff;border-radius:16px;border-left:8px solid;box-shadow:0 5px 14px rgba(11,20,51,.08);display:flex;align-items:center;padding:0 18px;gap:18px}}
.ag .n{{width:230px;flex:none;font-size:22px;font-weight:900;line-height:1.1}}.ag .d{{flex:1;font-size:16.5px;line-height:1.28}}.ag .o{{width:150px;flex:none;font-size:13.5px;color:{GREY};line-height:1.25;border-left:2px solid #E3E4F5;padding-left:12px}}.ag .o b{{display:block;font-size:11.5px;letter-spacing:.8px;color:{NAVY}}}
.st7{{position:absolute;left:60px;width:960px;background:#fff;border-radius:18px;box-shadow:0 5px 14px rgba(11,20,51,.08);display:flex;align-items:center;gap:18px;padding:0 20px}}
.st7 .num{{width:54px;height:54px;border-radius:50%;flex:none;color:#fff;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center}}
.st7 .t{{flex:1}}.st7 .t b{{display:block;font-size:22px;font-weight:800;line-height:1.1}}.st7 .t i{{display:block;font-style:normal;font-size:16px;color:{GREY};margin-top:4px;line-height:1.25}}
.tg2{{flex:none;font-size:12.5px;font-weight:900;letter-spacing:.8px;color:#fff;border-radius:12px;padding:5px 11px;white-space:nowrap}}
.lv{{position:absolute;left:60px;width:960px;height:104px;background:#fff;border-radius:18px;border-left:8px solid {GREEN};box-shadow:0 5px 14px rgba(11,20,51,.08);display:flex;align-items:center;gap:16px;padding:0 20px}}
.lv .n{{width:40px;height:40px;border-radius:50%;background:{GREEN};color:#fff;font-weight:900;font-size:21px;display:flex;align-items:center;justify-content:center;flex:none}}.lv .t{{flex:1}}.lv .t b{{display:block;font-size:22px;font-weight:800;line-height:1.1}}.lv .t i{{display:block;font-style:normal;font-size:16px;color:{GREY};margin-top:4px;line-height:1.25}}
.lv .w{{width:210px;flex:none;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700;line-height:1.2;border-left:2px solid #E3E4F5;padding-left:14px}}.lv .w img{{position:static;width:28px;height:28px;flex:none}}
.how{{position:absolute;left:60px;width:960px;background:{NAVY};color:#fff;border-radius:22px;padding:18px 26px;font-size:18px;line-height:1.4;box-shadow:0 10px 24px rgba(11,20,51,.25)}}.how b{{color:#FFD93B}}
.note{{position:absolute;left:0;width:1080px;text-align:center;font-size:15px;font-weight:700;color:{GREY}}}
.cap{{position:absolute;left:60px;top:290px;width:960px;background:#fff;border-radius:26px;box-shadow:0 10px 26px rgba(11,20,51,.12);padding:30px 38px;font-size:23px;line-height:1.38}}.cap .arrow + p{{margin-top:14px}}.cap p{{margin-bottom:12px}}.cap .q{{font-style:italic;color:#3B4270}}.cap .arrow{{margin-bottom:5px}}.cap .arrow b{{color:#1E1B5E}}
.hashes{{position:absolute;left:60px;width:960px;display:flex;gap:12px;flex-wrap:wrap}}.hashes span{{background:#fff;border-radius:22px;padding:9px 16px;font-size:21px;font-weight:800;color:#1E1B5E;box-shadow:0 4px 12px rgba(11,20,51,.08)}}
"""
INFO_CSS += """
.row,.tl,.ag,.st7,.lv,.pc{box-shadow:none}.row{border-left-width:4px}.ag{border-left-width:4px}.st7{border-left-width:4px !important}.lv{border-left-width:4px}
.row .t b,.tl b,.lv .t b,.st7 .t b{font-weight:700}.ag .n{font-weight:700}.sec{font-weight:800}.mdl2{opacity:.85}
"""
def info_page(t1, t2, body, name, title, bg=None):
    h = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>{title}</title><style>{BASE_CSS}{INFO_CSS}{bgcss(bg)}{MCSS}</style>
{BG}<h1><span class="hl">{t1}</span><br><span class="st">{t2}</span></h1>{body}
<script>const h=document.querySelector('h1'),b=h.querySelector('.hl');let s=70;while((h.scrollWidth>960||b.offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>'''
    (here / name).write_text(h, encoding="utf-8")

CAPTION = [
 ("q", "« Range mes factures et rapproche-les de mon relevé. »"),
 ("p", "Ça, c’est une requête. Elle range une fois. Elle ne sait pas ce qui manque, ne relance personne et n’apprend rien d’un mois sur l’autre. Ce n’est pas un système de clôture."),
 ("p", "Un vrai système de clôture mensuelle, c’est :"),
 ("a", "<b>Des entrées claires</b> : relevé bancaire (export CSV), factures reçues par e-mail, pièces déposées dans Drive"),
 ("a", "<b>Des outils connectés</b> : Gmail, Google Drive, Notion, Google Agenda"),
 ("a", "<b>8 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>Un processus avec des décisions</b> : chaque mouvement est rapproché (rapprochée, à vérifier, manquante), un contrôleur vérifie, et c’est vous qui tranchez et qui envoyez"),
 ("a", "<b>Des livrables précis</b> : table rapprochée, pièces classées par mois, pièces manquantes avec brouillons de demande, récap pour le comptable, rappel de clôture"),
 ("a", "<b>Une boucle</b> : vos corrections affinent les règles de rapprochement chaque mois"),
 ("p", "L’objectif : ne plus chercher vos justificatifs la veille de la clôture, sans rien envoyer à votre place. Le système prépare, votre comptable décide."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le système IA complet ? Commentez « SYSTÈME IA »."),
]
HASH = ["#Comptabilité", "#Productivité", "#ClaudeCode", "#AgentsIA", "#IA"]
cap = '<div class="cap">' + "".join(f'<p class="{k}">{t}</p>' if k != "a" else f'<p class="arrow">→ {t}</p>' for k, t in CAPTION) + '</div>'
cap += '<div class="hashes" style="top:1224px">' + "".join(f"<span>{h}</span>" for h in HASH) + '</div>'
info_page("Le texte du post", "description et hashtags", cap, "info-texte-post.html", "Système IA : texte du post et hashtags", "mint")
plain = "\n\n".join(re.sub(r"<[^>]+>", "", t) if k != "a" else "→ " + re.sub(r"<[^>]+>", "", t) for k, t in CAPTION)
(here / "texte-du-post.md").write_text("# Texte du post LinkedIn : compta (à publier avec le carrousel)\n\n" + plain + "\n\n" + " ".join(HASH) + "\n", encoding="utf-8")
print("info pages ok")


# ============================================================ NOUVEAU FORMAT (18/11) : 4 slides = schéma, détail en encarts, prompt unique, CTA premium
CTA_KW = os.environ.get("CTA_KW", "SYSTÈME IA")
NEW_CSS = """
h1{top:92px;font-size:58px;line-height:1.1;letter-spacing:-1.8px}
h1 .hl{display:inline-block;background:#fff;color:#1E1B5E;border-radius:20px;padding:0 24px 3px;box-shadow:0 6px 18px rgba(11,20,51,.12)}
h1 .st{font-size:38px !important;margin-top:-2px}h1 .st::before{bottom:7px !important;height:11px !important}
.en{position:absolute;left:50px;width:980px;border-radius:26px;padding:28px 16px 14px}
.et{position:absolute;top:-16px;left:50%;transform:translateX(-50%);height:32px;padding:0 18px;border-radius:16px;color:#fff;font-size:14px;font-weight:800;letter-spacing:.7px;display:flex;align-items:center;white-space:nowrap}
.cols{display:flex;gap:12px;height:100%}.c{flex:1;display:flex;flex-direction:column;gap:6px;min-width:0}
.it{background:#fff;border-radius:14px;padding:4px 12px;display:flex;align-items:center;gap:10px;flex:1;min-height:0;min-width:0}
.it img{position:static;width:26px;height:26px;flex:none}
.it .t{flex:1;min-width:0}.it b{display:block;font-size:17px;font-weight:600;line-height:1.15;white-space:nowrap}
.it i{display:block;font-style:normal;font-size:14.5px;color:#6B7295;line-height:1.2;margin-top:1px;white-space:nowrap}
.it.s .t{display:flex;align-items:baseline;gap:8px}.it.s b{font-size:16px;display:inline}.it.s i{display:inline;font-size:14px;margin:0}
.md{font-style:normal;font-size:11px;font-weight:700;color:#fff;padding:1px 7px;border-radius:8px;margin-left:7px;vertical-align:2px}
.no{width:28px;height:28px;border-radius:50%;color:#fff;font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;flex:none}
.tg3{flex:none;font-size:11px;font-weight:800;color:#fff;padding:3px 9px;border-radius:9px;letter-spacing:.4px}
.it.note{background:transparent;justify-content:center;text-align:center;font-weight:600;font-size:15px;color:#3B4270}
"""
def lg(n): return f'<img src="{L[n]}">'
def it(lead, name, desc, cls="", chip=""): return f'<div class="it {cls}">{lead}<div class="t"><b>{name}</b><i>{desc}</i></div>{chip}</div>'
def en(y, h, col, title, L_, R_):
    return f'<div class="en" style="top:{y}px;height:{h}px;background:color-mix(in srgb,{col} 13%,#fff)"><span class="et" style="background:{col}">{title}</span><div class="cols"><div class="c">{"".join(L_)}</div><div class="c">{"".join(R_)}</div></div></div>'
def mdl(m, c): return f'<em class="md" style="background:{c}">{m}</em>'
def tag(t, c): return f'<span class="tg3" style="background:{c}">{t}</span>'
def num(n, c): return f'<span class="no" style="background:{c}">{n}</span>'
DEC = "#D98200"
EH, EG, EY0 = 250, 22, 252
EY = [EY0 + k * (EH + EG) for k in range(4)]
def it(lead, name, desc, cls="", chip="", ncol=None):
    st = f' style="color:{ncol}"' if ncol else ""
    return f'<div class="it {cls}">{lead}<div class="t"><b{st}>{name}</b><i>{desc}</i></div>{chip}</div>'
DKT = f"color-mix(in srgb,{TEAL} 58%,#0B1433)"
def ag(n, m, d): return it("", f"{n}{mdl(m, TEAL)}", d, ncol=DKT)
e1 = en(EY[0], EH, BLUE, "DONNÉES D’ENTRÉE ET OUTILS",
   [it(lg("doc"), "Relevé bancaire", "export CSV déposé (pas de connexion bancaire)"), it(lg("gmail"), "Factures reçues", "pièces jointes du label « factures »"),
    it(lg("google-drive"), "Pièces déposées", "tickets et reçus dans le dossier Drive"), it(lg("doc"), "Votre contexte", "catégories, comptable, règles (CLAUDE.md)")],
   [it(lg("claude"), "Claude Code", "orchestre (abonnement ou API)", "s"), it(lg("gmail"), "Gmail", "lecture, brouillons, jamais d’envoi", "s"), it(lg("google-drive"), "Google Drive", "classement des pièces par mois", "s"),
    it(lg("notion"), "Notion", "bases Pièces, Mouvements, Récaps", "s"), it(lg("google-agenda"), "Google Agenda", "rappel de clôture", "s"), it(lg("doc"), "2 fichiers", "CLAUDE.md · learnings.md", "s")])
e2 = en(EY[1], EH, TEAL, "SYSTÈME AGENT IA · LES 8 AGENTS",
   [ag("Lecteur de relevé", "haiku", "une ligne par mouvement dans Notion"), ag("Collecteur de factures", "haiku", "fournisseur, date, montant du PDF"),
    ag("Rapprocheur", "sonnet", "mouvement + pièce, statut posé"), ag("Archiviste", "haiku", "classe les pièces dans Drive")],
   [ag("Chasseur de pièces", "haiku", "demandes en brouillon, 2 relances max"), ag("Contrôleur", "sonnet", "montants cohérents, doublons"),
    ag("Rédacteur", "sonnet", "récap + brouillon pour le comptable"), ag("Analyste", "opus", "3 règles de rapprochement par mois")])
e3 = en(EY[2], EH, PURPLE, "SYSTÈME AGENT IA · LE PROCESSUS",
   [it(num(1, PURPLE), "Collecter", "relevé et factures en lignes, dans Notion", "", tag("AUTO", TEAL)), it(num(2, PURPLE), "Rapprocher", "chaque mouvement reçoit sa pièce", "", tag("AUTO", TEAL)),
    it(num(3, PURPLE), "Traiter les 3 cas", "classer, vous tranchez, ou demander la pièce", "", tag("DÉCISION", DEC)), it(num(4, PURPLE), "Relancer", "demande de pièce, 2 relances max", "", tag("AUTO", TEAL))],
   [it(num(5, PURPLE), "Contrôler", "montants, doublons ; sinon retour, 2 tours", "", tag("DÉCISION", DEC)), it(num(6, PURPLE), "Valider et envoyer", "vous validez, puis envoyez le récap", "", tag("DÉCISION", DEC)),
    it(num(7, PURPLE), "Apprendre, chaque mois", "vos corrections → règles, après accord", "", tag("BOUCLE", PURPLE)), '<div class="it note">3 décisions · 1 boucle mensuelle</div>'])
e4 = en(EY[3], EH, GREEN, "LIVRABLES EN SORTIE · OÙ LES TROUVER",
   [it(lg("notion"), "Table rapprochée", "mouvement → pièce, statut · Notion"), it(lg("google-drive"), "Pièces classées", "un dossier par mois · Google Drive"),
    it(lg("gmail"), "Pièces manquantes", "liste + brouillons de demande · Gmail"), it(lg("gmail"), "Récap pour le comptable", "1 page, à relire · brouillon Gmail")],
   [it(lg("google-agenda"), "Rappel de clôture", "prochaine clôture · Agenda"), it(lg("notion"), "Statut du mois", "à compléter ou clôturé · Notion, Récaps"),
    it(lg("doc"), "Règles de rapprochement", "3 par mois, après accord · learnings.md"), '<div class="it note">Rien n’est envoyé sans vous : vous relisez et envoyez.</div>'])
detail = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Compta : le détail de chaque section</title><style>{BASE_CSS}{bgcss("light")}{MCSS}{NEW_CSS}</style>
{BG}<h1><span class="hl">Le détail</span><br><span class="st">de chaque section</span></h1>{e1}{e2}{e3}{e4}</html>'''
(here / "info-detail.html").write_text(detail, encoding="utf-8")

# ---- prompt unique (version compacte mais complète)
PROMPT_ALL = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de clôture mensuelle : rapprocher mon relevé bancaire et mes justificatifs, relancer les pièces manquantes, préparer le récap pour mon comptable. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie aucun mail, ne donne aucun conseil fiscal.</p>
<p>{sec("1 · OUTILS", C1)}<br>Avec /mcp, vérifie Gmail, Google Drive, Google Agenda et Notion. Notion manquant : <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis /mcp. Gmail ou Drive absents : dis-le-moi. La banque n’est pas connectée : je dépose l’export CSV du mois dans le projet. Teste chaque connexion.</p>
<p>{sec("2 · NOTION", C2)}<br>Crée 3 bases : Pièces (fournisseur, date, montant, lien Drive), Mouvements (date, libellé, montant, pièce liée, statut : rapprochée, à vérifier, manquante, relances) et Récaps (mois, statut, récap).</p>
<p>{sec("3 · HARNAIS", C3)}<br>Pose-moi 6 questions (activité, catégories, comptable et son format, écart de montant toléré, délai entre relances, dépenses personnelles à exclure), puis écris CLAUDE.md (une dépense = un mouvement + une pièce, rien d’inventé, jamais d’envoi) et un learnings.md vide. Montre-les-moi avant.</p>
<p>{sec("4 · 8 SOUS-AGENTS", C4)} dans .claude/agents/ (name, description, tools, model)<br>lecteur-releve (haiku) : CSV en lignes · collecteur-factures (haiku) : PDF du label « factures » · rapprocheur (sonnet) : associe mouvement et pièce, pose le statut · archiviste (haiku) : classe dans Drive · chasseur-pieces (haiku) : brouillon de demande, 2 relances max · controleur (sonnet) : montants, doublons, lecture seule · redacteur (sonnet) : récap + brouillon pour le comptable · analyste (opus) : 3 règles par mois. Tous lisent CLAUDE.md et learnings.md.</p>
<p>{sec("5 · ORCHESTRATION", C5)}<br>Chaque mois : lecteur et collecteur en parallèle, puis rapprocheur. Rapprochée : archiviste. À vérifier : je tranche. Manquante : chasseur prépare un brouillon, je l’envoie moi-même. Puis controleur (non conforme : retour, 2 tours max), je valide, redacteur écrit le récap et je l’envoie. Chaque mois : analyste, règles ajoutées après mon accord.</p>
<p>{sec("6 · TEST", C3)}<br>Fais un tour à blanc avec un faux relevé de 5 lignes, montre chaque livrable et attends mon feu vert. Termine par la liste de ce qui reste à régler.</p>'''
PROMPT_CSS = """
h1{top:92px;font-size:58px;line-height:1.1;letter-spacing:-1.8px}
h1 .hl{display:inline-block;background:#fff;color:#1E1B5E;border-radius:20px;padding:0 24px 3px;box-shadow:0 6px 18px rgba(11,20,51,.12)}
h1 .st{font-size:38px !important;margin-top:-2px}h1 .st::before{bottom:7px !important;height:11px !important}
.term{position:absolute;left:50px;top:232px;width:980px;height:1086px;background:#0B1433;border-radius:30px;box-shadow:0 18px 44px rgba(11,20,51,.25);padding:0 34px}
.bar{height:58px;display:flex;align-items:center;gap:9px;color:#fff}.bar .d{width:13px;height:13px;border-radius:50%}.bar img{position:static;width:26px;height:26px;margin-left:12px}.bar b{font-size:18px;font-weight:800}.bar .cp{margin-left:auto;font-size:15px;font-weight:700;background:rgba(255,255,255,.14);padding:6px 14px;border-radius:12px}
.code{font-family:"JetBrains Mono","DejaVu Sans Mono",monospace;color:#EEF0FB;font-size:22px;line-height:1.4;font-weight:500}.code p{margin-bottom:12px}.code b{font-weight:800}.code em{font-style:normal;color:#8A92B8;margin-right:6px}.code code{font-family:inherit;background:rgba(255,255,255,.12);border-radius:6px;padding:1px 6px;color:#fff}
"""
prompt1 = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Compta : le prompt à coller dans Claude Code</title><style>{BASE_CSS}{bgcss("mint")}{MCSS}{PROMPT_CSS}</style>
{BG}<h1><span class="hl">Un seul prompt</span><br><span class="st">à coller dans Claude Code</span></h1>
<div class="term"><div class="bar"><i class="d" style="background:#FF5F57"></i><i class="d" style="background:#FEBC2E"></i><i class="d" style="background:#28C840"></i><img src="{L["claude"]}"><b>Claude Code</b><span class="cp">Copier</span></div><div class="code">{PROMPT_ALL}</div></div>
<script>const c=document.querySelector('.code'),t=document.querySelector('.term');let f=24;while(c.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom-30&&f>13){{f-=.5;c.style.fontSize=f+'px'}}document.title+=' f='+f</script></html>'''
(here / "prompt-unique.html").write_text(prompt1, encoding="utf-8")
(here / "prompt-compact.md").write_text("# Prompt compact (affiché sur la slide)\n\n```\n" + txt(prompt1) + "\n```\n\nVersion détaillée en 3 parties : prompt-claude-code.md\n", encoding="utf-8")

# ---- slide finale : CTA premium
CTA_CSS = """
h1{top:172px;font-size:62px;line-height:1.12;letter-spacing:-1.8px}
h1 .hl{display:inline-block;background:#fff;color:#1E1B5E;border-radius:22px;padding:0 26px 4px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
h1 .st{font-size:40px !important;color:#fff !important;margin-top:2px}h1 .st::before{bottom:7px !important;height:11px !important}
.stp{position:absolute;left:90px;display:flex;align-items:center;gap:16px;color:#fff;font-size:36px;font-weight:800;letter-spacing:-.5px}
.stp span{width:50px;height:50px;border-radius:50%;background:#FFD93B;color:#0B1433;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center}
.cbox{position:absolute;left:90px;width:900px;top:480px;height:170px;background:#fff;border-radius:36px;box-shadow:0 20px 50px rgba(0,0,0,.35);display:flex;align-items:center;gap:22px;padding:0 26px}
.cbox .av{width:78px;height:78px;border-radius:50%;flex:none}.cbox .av img{position:static;width:78px;height:78px}
.cbox .inp{flex:1;height:108px;border-radius:48px;background:#EEF1FA;display:flex;align-items:center;padding:0 34px;gap:8px}
.cbox .kw{font-size:56px;font-weight:900;color:#1E1B5E;letter-spacing:.5px;white-space:nowrap}.cbox .cur{width:5px;height:60px;background:#2F6FED;border-radius:3px}
.cbox .snd{height:70px;padding:0 28px;border-radius:35px;background:#2F6FED;color:#fff;font-size:26px;font-weight:800;display:flex;align-items:center}
.arr{position:absolute;left:0;width:1080px;top:676px;display:flex;justify-content:center}
.list{position:absolute;left:90px;width:900px;top:872px;border-radius:36px;background:rgba(255,255,255,.1);padding:34px 44px;display:flex;flex-direction:column;gap:30px}
.list div{display:flex;align-items:center;gap:20px;color:#fff;font-size:35px;font-weight:600;line-height:1.15}
.list svg{flex:none}
.site{position:absolute;left:0;width:1080px;top:1214px;text-align:center}
.site span{display:inline-block;background:#FFD93B;color:#0B1433;font-size:34px;font-weight:900;padding:18px 44px;border-radius:44px;letter-spacing:-.3px}
"""
CK = '<svg width="46" height="46" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#18C27A"/><path d="M8 14.5l4 4 8-9" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ARROW = '<svg width="70" height="86" viewBox="0 0 70 86"><path d="M35 4v60M12 44l23 26 23-26" stroke="#FFD93B" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
cta = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Compta : recevez le système IA complet</title><style>{BASE_CSS}{bgcss("night")}{MCSS}{CTA_CSS}</style>
{BG}<h1><span class="hl">Recevez le système IA</span><br><span class="st">complet, en un commentaire</span></h1>
<div class="stp" style="top:392px"><span>1</span>Commentez ce mot-clé sous le post</div>
<div class="cbox"><div class="av"><img src="{L["user"]}"></div><div class="inp"><span class="kw">{CTA_KW}</span><i class="cur"></i></div><div class="snd">Publier</div></div>
<div class="arr">{ARROW}</div>
<div class="stp" style="top:790px"><span>2</span>Je vous envoie, en message</div>
<div class="list"><div>{CK}Le prompt complet, version détaillée</div><div>{CK}Le tuto pas à pas</div><div>{CK}Le schéma en haute définition</div></div>
<div class="site"><span>Découvrir Reflex IA · reflex-ia.com</span></div></html>'''
(here / "cta.html").write_text(cta, encoding="utf-8")
print("nouveau format ok")
