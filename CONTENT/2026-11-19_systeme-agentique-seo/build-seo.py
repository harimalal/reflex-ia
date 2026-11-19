#!/usr/bin/env python3
"""Système IA — article SEO : schéma de flux complet (entrées → Claude Code et sous-agents → pack livré, décisions et boucles)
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
L["db"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3.2" stroke-linejoin="round"><ellipse cx="22" cy="11" rx="14" ry="6"/><path d="M8 11v22c0 3.3 6.3 6 14 6s14-2.7 14-6V11M8 22c0 3.3 6.3 6 14 6s14-2.7 14-6"/></svg>').decode()
L["chat"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3.6" stroke-linecap="round"><path d="M17 7l-4 30M31 7l-4 30M7 17h31M5 28h31"/></svg>').decode()
AMBERD = "#E0921A"; SLATE = "#5B6285"
band(296, 414, BLUE, 1, "ENTRÉES"); band(476, 594, TEAL, 2, "PRÉPARER"); band(656, 866, ROSE, 3, "ÉCRIRE EN BOUCLE"); band(928, 1046, PURPLE, 4, "FINIR ET PUBLIER")
def role(y0, y1, l1, l2):
    xl, xr, r = 24, 42, 12; xm = (xl + xr) / 2; ym = (y0 + y1) / 2
    svg.append(f'<path d="M{xr} {y0 + 3} Q{xm} {y0 + 3} {xm} {y0 + 3 + r} L{xm} {ym - r} Q{xm} {ym} {xl} {ym} Q{xm} {ym} {xm} {ym + r} L{xm} {y1 - 3 - r} Q{xm} {y1 - 3} {xr} {y1 - 3}" stroke="#1E1B5E" fill="none" stroke-linecap="round" class="brace"/>')
    html.append(f'<div class="rl" style="top:{y0}px;height:{y1 - y0}px"><span>{l1}<br>{l2}</span></div>')
role(296, 414, "Données", "d’entrée"); role(476, 1046, "Système", "agent IA")
# ---- 1. ENTRÉES
card(72, 328, 212, 58, "Mot-clé et sujet", "intention de recherche", BLUE, icons=("web",))
card(304, 328, 224, 58, "Résultats Google", "lus par le Chercheur", BLUE, icons=("link",))
card(548, 328, 224, 58, "Votre site", "lu par le Stratège", BLUE, icons=("notion",))
card(792, 328, 218, 58, "Vos règles", "lues par tous", BLUE, icons=("doc",))
path_arrow([(151, 386), (151, 508)], BLUE)
# ---- 2. PRÉPARER
card(66, 508, 260, 58, "Chercheur", "SERP, questions, concurrents", TEAL, model="sonnet")
card(366, 508, 260, 58, "Stratège", "angle, plan, titres", TEAL, model="opus")
card(666, 508, 344, 58, "Vous validez le plan", "angle et titres, avant d’écrire", PURPLE, icons=("user",))
path_arrow([(326, 537), (366, 537)], TEAL); path_arrow([(626, 537), (666, 537)], PURPLE)
path_arrow([(838, 566), (838, 625), (150, 625), (150, 720)], NAVY); smalllab(170, 632, "plan validé", NAVY)
# ---- 3. BOUCLE RÉDACTEUR / ÉVALUATEUR
card(90, 720, 255, 58, "Rédacteur", "brouillon, dans votre voix", ROSE, model="sonnet")
card(500, 720, 250, 58, "Évaluateur", "note sur 10, 3 corrections", ROSE, model="sonnet")
path_arrow([(345, 749), (500, 749)], ROSE); smalllab(376, 722, "brouillon", ROSE)
path_arrow([(750, 749), (796, 749)], ROSE)
diamond(840, 749, "Note", "≥ 8 ?", d=88)
path_arrow([(840, 705), (840, 690), (300, 690), (300, 720)], ORANGE, "7 7", 4); smalllab(520, 695, "non : on corrige, 3 tours max", ORANGE)
path_arrow([(840, 793), (840, 830), (166, 830), (166, 960)], GREEN, w=5); smalllab(560, 806, "oui : note ≥ 8, on passe à la finition", GREEN)
# ---- 4. FINIR ET PUBLIER
card(66, 960, 260, 58, "Vérificateur", "chiffres et sources", PURPLE, model="sonnet")
card(366, 960, 260, 58, "Illustrateur", "images, alt, balises méta", PURPLE, model="haiku")
card(666, 960, 344, 58, "Vous relisez et publiez", "vous seul publiez", PURPLE, icons=("user",))
path_arrow([(326, 989), (366, 989)], PURPLE); path_arrow([(626, 989), (666, 989)], PURPLE)
# ---- 5. SORTIES
PT, PB = 1108, 1226
html_bg.append(f'<div class="pk" style="left:50px;top:{PT}px;width:980px;height:{PB - PT}px"></div>')
html.append(f'<div class="tabrow" style="top:{PT - 17}px"><span class="ct2" style="background:{GREEN}">SORTIES</span></div>')
html.append(f'<div class="numc" style="left:60px;top:{PT - 13}px;background:{GREEN}">5</div>')
role(PT, PB, "Livrables", "en sortie")
path_arrow([(838, 1018), (838, PT + 30)], GREEN, w=5); smalllab(852, 1066, "livre le pack", GREEN)
pk = [("Article prêt à relire", "texte, titres, méta", "notion", "Notion · Articles"), ("Fiche de preuves", "chaque chiffre, sa source", "notion", "Notion · Articles"), ("Images et alt", "choisies, avec légende", "link", "Unsplash"), ("Notes d’évaluation", "note par critère, tours", "notion", "Notion · Articles")]
for i, (t, s_, n, w_) in enumerate(pk):
    html.append(f'<div class="pc" style="left:{66 + i * 235}px;top:{PT + 30}px;width:220px"><b>{t}</b><i>{s_}</i><span><img src="{L[n]}">{w_}</span></div>')
legend_html = f'<div class="lg"><span style="color:{AMBER}">◆</span> décision <span class="sep"></span><span style="color:{ORANGE}">- - ▶</span> corrections : retour au Rédacteur <span class="sep"></span><span style="color:{GREEN}">▶</span> note suffisante <span class="sep"></span><span style="color:{PURPLE}">■</span> harnais : lu par tous les agents</div>'
ICPS = ["Rédacteur web", "Blogueur", "Agence SEO", "Indépendant", "Équipe contenu"]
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
schema = f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Article SEO : relu et noté avant publication, schéma de flux</title><style>{BASE_CSS}{bgcss(__import__('os').environ.get('SCHEMA_BG','light'))}{SCHEMA_CSS}{MCSS}
h1{{top:90px;font-size:70px;line-height:1.12;letter-spacing:-2.2px}}h1 .st{{font-size:52px;font-weight:600;letter-spacing:-1.2px;color:#1B2250}}h1 .hl{{display:inline-block;background:#fff;color:#1E1B5E;border-radius:22px;padding:0 26px 4px;margin-bottom:2px;box-shadow:0 6px 18px rgba(11,20,51,.12)}}</style>
{BG}<h1><span class="hl">Article SEO :</span><br><span class="st">noté avant d’être publié</span></h1>
<div class="row"><div class="chip" style="background:#9FE3BF">{CHK}article utile, sourcé, noté</div><div class="chip" style="background:#FFC9C4">{CRS}texte creux, mots-clés bourrés</div></div>
<div class="dg">{''.join(html_bg)}<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>{''.join(html)}</div>{legend_html}{icp_html}<script>const h=document.querySelector('h1');let s=70;while((h.scrollWidth>960||h.querySelector('.hl').offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>"""
(here / "schema-v3.html").write_text(schema, encoding="utf-8")
print("schema ok")

# ============================================================ SLIDES 2 à 4 : prompt à copier-coller (3 parties)
def sec(name, col): return f'<b style="color:{col}">{name}</b>'
C1, C2, C3, C4, C5, C6 = "#8DB8FF", "#C4B5FD", "#FFD93B", "#5EE6A0", "#FFB066", "#D8B4FE"
PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA d’articles SEO : je lui donne une liste de mots-clés, il traite tout d’un coup avec le même processus du premier au dernier, et rend un poste de pilotage Notion (file d’articles, notes, articles prêts à relire). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est publié sans moi : tu proposes, je décide.</p>
<p>{sec("ÉTAPE 1 · OUTILS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Notion et Unsplash. La recherche web est intégrée à Claude Code. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Si Unsplash n’apparaît pas, dis-le-moi : je choisirai les images moi-même, et je vérifierai leur licence. Teste chaque connexion : une recherche web, la lecture d’une page Notion, une recherche d’image.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée la base Articles : mot-clé, intention de recherche, statut (plan à valider, en rédaction, en relecture, prêt, publié), note sur 10, nombre de tours, lien de l’article, date. Ajoute une vue Tableau groupée par statut. Chaque article a sa page : plan, brouillon, fiche de preuves, notes de chaque tour.</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 7 questions : mon site et mes lecteurs, mon ton et mes mots interdits, la longueur visée, les intentions de recherche qui m’intéressent, les sources acceptées, le seuil de note (8/10 par défaut), les articles existants à relier. Puis écris CLAUDE.md : la grille de notation (intention couverte, faits sourcés, ton et voix, lisibilité, mots-clés naturels), 3 tours maximum, jamais de chiffre sans source, « à confirmer » sinon, aucune promesse de position dans Google, jamais de publication. Écris aussi learnings.md, vide. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• chercheur (sonnet) : pour un mot-clé, lit les pages qui se classent, relève l’intention, les questions posées et ce qui manque aux concurrents. Outils : recherche web, Notion.<br>
• strategue (opus) : propose l’angle, le plan (titres et sous-titres), les questions à couvrir et les liens internes. Outils : Notion.<br>
• redacteur (sonnet) : écrit le brouillon d’après le plan validé et mes règles de voix ; n’invente aucun chiffre. Outils : Notion.<br>
• evaluateur (sonnet) : note le brouillon sur 10 d’après la grille de CLAUDE.md et donne 3 corrections au plus, précises ; il ne réécrit jamais. Outils : lecture seule.<br>
• verificateur (sonnet) : vérifie chaque chiffre et chaque affirmation, ajoute la source ou marque « à confirmer ». Outils : recherche web, Notion.<br>
• illustrateur (haiku) : choisit les images, écrit les légendes, le texte alternatif, le titre et la description méta. Outils : Unsplash, Notion.<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit de publier.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Tu traites TOUTE ma liste de mots-clés d’un coup, avec exactement le même processus du premier au dernier : chercheur, puis strategue. Les plans arrivent dans Notion au statut « plan à valider » et JE VALIDE.<br>2. Plan validé : redacteur écrit, evaluateur note. Sous 8/10, le brouillon retourne au redacteur avec les corrections ; 3 tours au maximum. Au 3e tour sans 8/10, l’article me revient avec ses notes et JE DÉCIDE.<br>3. Note suffisante : verificateur puis illustrateur. Notion est mis à jour (statut, note, tours, fiche de preuves).<br>4. JE RELIS ET JE PUBLIE moi-même.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Quand je corrige un article, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Propose-moi comment lancer le traitement (à la demande ou /loop). Aucune publication automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc avec 3 mots-clés. Montre le plan de chacun, les notes de chaque tour, la fiche de preuves et la file d’articles dans Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut publier, que l’Évaluateur ne réécrit rien, et qu’aucun chiffre n’est resté sans source. Termine par la liste de ce qui reste à régler.</p>'''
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
(here / "prompt-v3-2.html").write_text(prompt_page(PART2, "2/3 · les 6 sous-agents", 940, False, 2, 3, "sky"), encoding="utf-8")
(here / "prompt-v3-3.html").write_text(prompt_page(PART3, "3/3 · orchestration, boucle et test", 840, True, 3, 3, "night"), encoding="utf-8")
def txt(h):
    c = re.search(r'<div class="code">(.*?)</div></div>', h, re.S).group(1)
    c = c.replace('<br>', '\n').replace('</p>', '\n\n'); c = re.sub(r'<[^>]+>', '', c)
    return c.replace('&amp;', '&').replace('›', '').strip()
open(here / "prompt-claude-code.md", "w", encoding="utf-8").write("# Prompt à coller dans Claude Code : Système IA article SEO (3 parties)\n\n" + "".join(f"## Partie {i}/3\n\n```\n{txt((here / f'prompt-v3-{i}.html').read_text(encoding='utf-8'))}\n```\n\n" for i in (1, 2, 3)) + "Appel à l'action (dernière slide) : commenter « SYSTÈME IA » pour recevoir le tuto détaillé (le tuto reste à écrire).\nPrompt non testé dans Claude Code.\n")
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
 ("q", "« Voici un mot-clé et les 5 premiers résultats Google. Rédige un article de 1 500 mots qui répond à l’intention de recherche. »"),
 ("p", "Ça, c’est un prompt, et un bon. Mais il faut le relancer à la main pour chaque mot-clé. Au 20e article, le ton dérive, un chiffre n’a plus de source, et personne ne relit avec la même grille."),
 ("p", "Un système traite toute votre liste de mots-clés, avec le même processus du premier au dernier, et rend un poste de pilotage Notion : la file des articles, les notes de chaque tour, les articles prêts à relire avec leurs sources."),
 ("p", "Il prépare, écrit, puis note avant de vous rendre l’article :"),
 ("a", "<b>Des entrées claires</b> : un mot-clé, les résultats qui se classent déjà, votre site, vos règles (ton, mots interdits, longueur)"),
 ("a", "<b>Des outils connectés</b> : la recherche web de Claude Code, Notion, et Unsplash pour les images"),
 ("a", "<b>6 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>Une boucle de qualité</b> : le Rédacteur écrit, l’Évaluateur note sur 10 avec 3 corrections maximum, et l’article repart jusqu’à 8/10, 3 tours au plus"),
 ("a", "<b>Un humain aux deux points clés</b> : vous validez le plan avant l’écriture, vous relisez et publiez à la fin"),
 ("a", "<b>Des preuves</b> : chaque chiffre est vérifié et sourcé, sinon marqué « à confirmer »"),
 ("a", "<b>Un poste de pilotage Notion</b> : file d’articles, notes, fiche de preuves"),
 ("p", "L’objectif : des articles utiles, sourcés et dans votre voix, sans promesse de position dans Google. Rien n’est publié sans vous."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le système IA complet ? Commentez « SYSTÈME IA »."),
]
HASH = ["#SEO", "#RédactionWeb", "#ClaudeCode", "#AgentsIA", "#IA"]
cap = '<div class="cap">' + "".join(f'<p class="{k}">{t}</p>' if k != "a" else f'<p class="arrow">→ {t}</p>' for k, t in CAPTION) + '</div>'
cap += '<div class="hashes" style="top:1224px">' + "".join(f"<span>{h}</span>" for h in HASH) + '</div>'
info_page("Le texte du post", "description et hashtags", cap, "info-texte-post.html", "Système IA : texte du post et hashtags", "mint")

_p = here / "info-texte-post.html"
_h = _p.read_text(encoding="utf-8")
_h = _h.replace("</html>", "<script>const cp=document.querySelector('.cap');let fz=23;while(cp.getBoundingClientRect().bottom>1195&&fz>14){fz-=.5;cp.style.fontSize=fz+'px'}document.title+=' f='+fz</script></html>")
_p.write_text(_h, encoding="utf-8")
plain = "\n\n".join(re.sub(r"<[^>]+>", "", t) if k != "a" else "→ " + re.sub(r"<[^>]+>", "", t) for k, t in CAPTION)
(here / "texte-du-post.md").write_text("# Texte du post LinkedIn : article SEO (à publier avec le carrousel)\n\n" + plain + "\n\n" + " ".join(HASH) + "\n", encoding="utf-8")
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
   [it(lg("web"), "Mot-clé et sujet", "requête cible, intention, angle"), it(lg("link"), "Résultats Google", "les pages qui se classent, lues"),
    it(lg("notion"), "Votre site", "articles existants pour le maillage"), it(lg("doc"), "Vos règles", "ton, mots interdits, longueur (CLAUDE.md)")],
   [it(lg("claude"), "Claude Code", "orchestre (abonnement ou API)", "s"), it(lg("web"), "Recherche web", "intégrée à Claude Code", "s"), it(lg("notion"), "Notion", "plan, brouillon, notes", "s"),
    it(lg("link"), "Unsplash", "images (droits à vérifier)", "s"), it(lg("doc"), "2 fichiers", "CLAUDE.md · learnings.md", "s"), it(lg("user"), "Publication", "par vous, dans votre site", "s")])
e2 = en(EY[1], EH, TEAL, "SYSTÈME AGENT IA · LES 6 AGENTS",
   [ag("Chercheur", "sonnet", "SERP, questions, plans concurrents"), ag("Stratège", "opus", "angle, plan, titres"),
    ag("Rédacteur", "sonnet", "brouillon dans votre voix"), ag("Évaluateur", "sonnet", "note sur 10, 3 corrections")],
   [ag("Vérificateur", "sonnet", "chaque chiffre et sa source"), ag("Illustrateur", "haiku", "images, alt, balises méta"),
    '<div class="it note">Tous lisent CLAUDE.md et learnings.md · aucun ne publie</div>'])
e3 = en(EY[2], EH, ROSE, "SYSTÈME AGENT IA · LE PROCESSUS",
   [it(num(1, ROSE), "Chercher", "ce qui se classe, ce qui manque", "", tag("AUTO", TEAL)), it(num(2, ROSE), "Planifier", "angle, plan, titres", "", tag("AUTO", TEAL)),
    it(num(3, ROSE), "Valider le plan", "vous seul décidez de l’angle", "", tag("VOUS", NAVY)), it(num(4, ROSE), "Rédiger", "brouillon dans votre voix", "", tag("AUTO", TEAL))],
   [it(num(5, ROSE), "Noter", "≥ 8/10 ? sinon corrections, 3 tours", "", tag("DÉCISION", DEC)), it(num(6, ROSE), "Vérifier", "chiffres et sources, ou « à confirmer »", "", tag("AUTO", TEAL)),
    it(num(7, ROSE), "Illustrer", "images, texte alternatif, méta", "", tag("AUTO", TEAL)), it(num(8, ROSE), "Relire et publier", "vous seul publiez", "", tag("VOUS", NAVY))])
e4 = en(EY[3], EH, GREEN, "LIVRABLES EN SORTIE · OÙ LES TROUVER",
   [it(lg("notion"), "Article prêt à relire", "texte, titres, méta · Notion"), it(lg("notion"), "Fiche de preuves", "chaque chiffre, sa source · Notion"),
    it(lg("link"), "Images et alt", "choisies, avec légende · Unsplash"), it(lg("notion"), "Notes d’évaluation", "note par critère, tours · Notion")],
   [it(lg("notion"), "File d’articles", "par statut, vue Tableau · Notion"), it(lg("notion"), "Journal des corrections", "ce qui change à chaque tour"),
    it(lg("doc"), "learnings.md", "écarts à ne plus refaire, après accord"), '<div class="it note">Rien n’est publié sans vous : vous relisez et publiez.</div>'])
detail = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Article SEO : le détail de chaque section</title><style>{BASE_CSS}{bgcss("light")}{MCSS}{NEW_CSS}</style>
{BG}<h1><span class="hl">Le détail</span><br><span class="st">de chaque section</span></h1>{e1}{e2}{e3}{e4}</html>'''
(here / "info-detail.html").write_text(detail, encoding="utf-8")

# ---- prompt unique (version compacte mais complète)
PROMPT_ALL = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA d’articles SEO : toute ma liste de mots-clés traitée d’un coup, même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, ne publie rien.</p>
<p>{sec("1 · OUTILS", C1)}<br>Avec /mcp, vérifie Notion et Unsplash. Notion manquant : <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis /mcp. Unsplash absent : je choisirai les images. La recherche web est intégrée. Teste chaque connexion.</p>
<p>{sec("2 · NOTION", C2)}<br>Crée la base Articles (mot-clé, intention, statut : plan à valider, en rédaction, en relecture, prêt, publié ; note ; tours ; lien) avec une vue Tableau par statut.</p>
<p>{sec("3 · HARNAIS", C3)}<br>Pose-moi 7 questions (site et lecteurs, ton et mots interdits, longueur, intentions visées, sources acceptées, seuil de note, maillage), puis écris CLAUDE.md (grille de 5 critères, 3 tours maximum, jamais de chiffre sans source, jamais de publication) et un learnings.md vide. Montre-les-moi avant.</p>
<p>{sec("4 · 6 SOUS-AGENTS", C4)} dans .claude/agents/ (name, description, tools, model)<br>chercheur (sonnet) : résultats, questions, plans concurrents · strategue (opus) : angle, plan, titres · redacteur (sonnet) : brouillon dans ma voix · evaluateur (sonnet) : note sur 10 et 3 corrections, sans réécrire · verificateur (sonnet) : chaque chiffre et sa source, « à confirmer » sinon · illustrateur (haiku) : images, alt, méta. Tous lisent CLAUDE.md et learnings.md.</p>
<p>{sec("5 · ORCHESTRATION", C5)}<br>Pour chaque mot-clé : chercheur, strategue, puis je valide les plans dans Notion. redacteur écrit, evaluateur note : sous 8/10, retour au redacteur avec les corrections, 3 tours maximum, puis l’article me revient avec ses notes. Ensuite verificateur, illustrateur, mise à jour de Notion. Je relis et je publie moi-même.</p>
<p>{sec("6 · TEST", C3)}<br>Fais un tour à blanc avec 3 mots-clés, montre le plan, les notes de chaque tour et la fiche de preuves, et attends mon feu vert. Termine par la liste de ce qui reste à régler.</p>'''
PROMPT_CSS = """
h1{top:92px;font-size:58px;line-height:1.1;letter-spacing:-1.8px}
h1 .hl{display:inline-block;background:#fff;color:#1E1B5E;border-radius:20px;padding:0 24px 3px;box-shadow:0 6px 18px rgba(11,20,51,.12)}
h1 .st{font-size:38px !important;margin-top:-2px}h1 .st::before{bottom:7px !important;height:11px !important}
.term{position:absolute;left:50px;top:232px;width:980px;height:1086px;background:#0B1433;border-radius:30px;box-shadow:0 18px 44px rgba(11,20,51,.25);padding:0 34px}
.bar{height:58px;display:flex;align-items:center;gap:9px;color:#fff}.bar .d{width:13px;height:13px;border-radius:50%}.bar img{position:static;width:26px;height:26px;margin-left:12px}.bar b{font-size:18px;font-weight:800}.bar .cp{margin-left:auto;font-size:15px;font-weight:700;background:rgba(255,255,255,.14);padding:6px 14px;border-radius:12px}
.code{font-family:"JetBrains Mono","DejaVu Sans Mono",monospace;color:#EEF0FB;font-size:22px;line-height:1.4;font-weight:500}.code p{margin-bottom:12px}.code b{font-weight:800}.code em{font-style:normal;color:#8A92B8;margin-right:6px}.code code{font-family:inherit;background:rgba(255,255,255,.12);border-radius:6px;padding:1px 6px;color:#fff}
"""
prompt1 = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Article SEO : le prompt à coller dans Claude Code</title><style>{BASE_CSS}{bgcss("sand")}{MCSS}{PROMPT_CSS}</style>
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
cta = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Article SEO : recevez le système IA complet</title><style>{BASE_CSS}{bgcss("night")}{MCSS}{CTA_CSS}</style>
{BG}<h1><span class="hl">Recevez le système IA</span><br><span class="st">complet, en un commentaire</span></h1>
<div class="stp" style="top:392px"><span>1</span>Commentez ce mot-clé sous le post</div>
<div class="cbox"><div class="av"><img src="{L["user"]}"></div><div class="inp"><span class="kw">{CTA_KW}</span><i class="cur"></i></div><div class="snd">Publier</div></div>
<div class="arr">{ARROW}</div>
<div class="stp" style="top:790px"><span>2</span>Je vous envoie, en message</div>
<div class="list"><div>{CK}Le prompt complet, version détaillée</div><div>{CK}Le tuto pas à pas</div><div>{CK}Le schéma en haute définition</div></div>
<div class="site"><span>Découvrir Reflex IA · reflex-ia.com</span></div></html>'''
(here / "cta.html").write_text(cta, encoding="utf-8")


# ============================================================ SLIDE OUTPUT VISUEL : Notion, file d’articles, évaluation, article (exemple fictif)
PIL_CSS = """
h1{top:92px;font-size:58px;line-height:1.1;letter-spacing:-1.8px}
h1 .hl{display:inline-block;background:#fff;color:#1E1B5E;border-radius:20px;padding:0 24px 3px;box-shadow:0 6px 18px rgba(11,20,51,.12)}
h1 .st{font-size:38px !important;margin-top:-2px}h1 .st::before{bottom:7px !important;height:11px !important}
.pn{position:absolute;left:50px;width:980px;border-radius:26px;padding:30px 16px 14px}
.pt{position:absolute;top:-16px;left:50%;transform:translateX(-50%);height:32px;padding:0 18px;border-radius:16px;color:#fff;font-size:14px;font-weight:800;letter-spacing:.7px;display:flex;align-items:center;white-space:nowrap}
.card2{background:#fff;border-radius:16px;overflow:hidden;height:100%}
.hd2{height:42px;display:flex;align-items:center;gap:10px;padding:0 18px;border-bottom:1px solid #E8E8F0;font-weight:800;font-size:17px}.hd2 img{position:static;width:22px;height:22px}
.hd2 i{font-style:normal;font-weight:600;color:#8A91B0;font-size:14px;margin-left:auto}
.bd{display:flex;gap:12px;height:100%}.col{flex:1;background:#F6F7FB;border-radius:14px;padding:10px}.col .ch2{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;margin-bottom:8px}.col .ch2 span{font-size:12.5px;font-weight:800;color:#fff;border-radius:9px;padding:1px 8px}
.tk{background:#fff;border-radius:10px;padding:8px 10px;margin-bottom:7px;box-shadow:0 1px 4px rgba(11,20,51,.08)}.tk b{display:block;font-size:14px;font-weight:700;line-height:1.2}.tk i{display:inline-block;font-style:normal;font-size:12px;font-weight:700;border-radius:7px;padding:1px 7px;margin-top:4px}
.ev{display:flex;gap:18px;padding:12px 18px}.ev .rows{flex:1}.ev .side{width:340px;flex:none}
.sr{display:flex;align-items:center;gap:12px;height:40px;font-size:14.5px;font-weight:700}.sr .lb{width:190px;flex:none}.sr .bar{flex:1;height:12px;background:#EEF0F7;border-radius:7px;overflow:hidden}.sr .bar i{display:block;height:100%;border-radius:7px}.sr .sc{width:44px;text-align:right;font-weight:800}
.tour{background:#F6F7FB;border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:13.5px;line-height:1.3;color:#262B4A}.tour b{display:block;font-weight:800;font-size:14.5px;margin-bottom:2px;color:#0B1433}.tour.ok{background:color-mix(in srgb,#12A56B 12%,#fff)}
.thr{font-size:12.5px;font-weight:700;color:#6B7295;margin-top:2px}
.art{display:flex;gap:18px;padding:14px 18px}.art .tx{flex:1;min-width:0}.art h3{font-size:21px;font-weight:800;letter-spacing:-.4px;line-height:1.2}.art .mt{font-size:12.5px;color:#8A91B0;font-weight:600;margin:4px 0 8px}.art p{font-size:14.5px;line-height:1.42;color:#262B4A;margin-bottom:7px}
.art .h2{font-size:16.5px;font-weight:800;margin:8px 0 3px;color:#0B1433}.art sup{font-size:10px;font-weight:800;color:#1264A3}.cf{background:#FFE9C7;color:#9A5B00;border-radius:5px;padding:0 4px;font-weight:700}
.art .im{width:270px;flex:none}.art .ph{height:112px;border-radius:12px;background:linear-gradient(135deg,#7FB3FF,#C4B5FD 55%,#FFD6A5)}.art .cp{font-size:11.5px;color:#6B7295;margin:6px 0 8px;line-height:1.3}
.st2{display:flex;gap:6px;flex-wrap:wrap}.st2 span{font-size:12px;font-weight:800;border-radius:9px;padding:3px 9px}
.fnote{position:absolute;left:0;width:1080px;top:1322px;text-align:center;font-size:13px;font-weight:600;color:#6B7295}
"""
def tk(t, tag, col): return f'<div class="tk"><b>{t}</b><i style="color:{col};background:color-mix(in srgb,{col} 14%,#fff)">{tag}</i></div>'
def cl(t, n, col, items): return f'<div class="col"><div class="ch2">{t}<span style="background:{col}">{n}</span></div>{"".join(items)}</div>'
board = f'''<div class="pn" style="top:250px;height:276px;background:color-mix(in srgb,{BLUE} 13%,#fff)"><span class="pt" style="background:{BLUE}">NOTION · LA FILE D’ARTICLES</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Articles<i>vue Tableau · par statut</i></div><div style="padding:10px"><div class="bd">
{cl("Plan à valider", 4, AMBERD, [tk("Choisir un logiciel de facturation", "Plan prêt · à valider", AMBERD), tk("Facture électronique : calendrier", "Plan prêt · à valider", AMBERD)])}
{cl("En relecture", 3, GREEN, [tk("Devis ou facture : les différences", "Note 8,4 · tour 2", GREEN), tk("Mentions obligatoires, facture", "Note 8,2 · tour 1", GREEN)])}
{cl("Publiés ce mois", 6, SLATE, [tk("Relancer une facture impayée", "Note 8,8 · 2 tours", SLATE), tk("Facturer en micro-entreprise", "Note 8,4 · 3 tours", SLATE)])}
</div></div></div></div>'''
def sr(lb, v, col=GREEN): return f'<div class="sr"><span class="lb">{lb}</span><span class="bar"><i style="width:{v * 10}%;background:{col}"></i></span><span class="sc">{str(v).replace(".", ",")}</span></div>'
evalu = f'''<div class="pn" style="top:570px;height:330px;background:color-mix(in srgb,{ROSE} 12%,#fff)"><span class="pt" style="background:{ROSE}">ÉVALUATION · CE QUE NOTE L’ÉVALUATEUR</span><div class="card2">
<div class="hd2"><img src="{L["claude"]}">Choisir un logiciel de facturation<i>tour 2 sur 3 · 8,4 / 10 · validé</i></div>
<div class="ev"><div class="rows">{sr("Intention couverte", 9.0)}{sr("Faits sourcés", 8.0)}{sr("Ton et voix", 8.5)}{sr("Lisibilité", 8.5)}{sr("Mots-clés naturels", 8.0)}<div class="thr">Seuil : 8 / 10 · 3 tours maximum</div></div>
<div class="side"><div class="tour"><b>Tour 1 · 6,8 / 10</b>3 corrections : introduction trop longue, 2 chiffres sans source, titres répétitifs</div><div class="tour ok"><b>Tour 2 · 8,4 / 10 · validé</b>aucune correction bloquante, passage à la vérification</div></div></div></div></div>'''
article = f'''<div class="pn" style="top:944px;height:358px;background:color-mix(in srgb,{GREEN} 13%,#fff)"><span class="pt" style="background:{GREEN}">L’ARTICLE · PRÊT À RELIRE</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Article · brouillon vérifié<i>1 point à confirmer</i></div>
<div class="art"><div class="tx"><h3>Choisir un logiciel de facturation : le guide 2026</h3><div class="mt">Méta : 148 caractères · 3 liens internes · 1 480 mots</div>
<p>Une facture doit mentionner la date, le numéro, l’identité des deux parties et le détail des prestations.<sup>[1]</sup> La facturation électronique devient obligatoire par étapes à partir de septembre 2026 <span class="cf">à confirmer</span></p>
<div class="h2">Trois critères pour choisir</div><p>La conformité, l’export vers votre comptable et le prix à l’usage.<sup>[2]</sup></p><p>Comparez au moins trois outils pendant un mois d’essai gratuit.<sup>[3]</sup></p></div>
<div class="im"><div class="ph"></div><div class="cp">Image 1 sur 3 · Unsplash · texte alternatif rédigé · crédit indiqué</div><div class="st2"><span style="color:{BLUE};background:color-mix(in srgb,{BLUE} 14%,#fff)">5 sources</span><span style="color:#0C7A52;background:color-mix(in srgb,#12A56B 14%,#fff)">4 vérifiées</span><span style="color:#9A5B00;background:#FFE9C7">1 à confirmer</span></div></div></div></div></div>'''
pil = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Article SEO : votre poste de pilotage</title><style>{BASE_CSS}{bgcss("sky")}{MCSS}{PIL_CSS}</style>
{BG}<h1><span class="hl">Votre poste de pilotage</span><br><span class="st">la file, les notes, l’article à relire</span></h1>{board}{evalu}{article}<div class="fnote">Exemple fictif : articles, notes, chiffres et dates inventés pour illustrer · rien n’est publié sans vous</div></html>'''
(here / "pilotage.html").write_text(pil, encoding="utf-8")
print("pilotage ok")

print("nouveau format ok")
