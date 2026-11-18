#!/usr/bin/env python3
"""Système IA — contenu LinkedIn (v3) : schéma de flux complet (entrées → Claude Code et sous-agents → pack livré, décisions et boucles)
+ 3 slides de prompt à copier-coller. Rendu : node render.cjs <html> <png> (Playwright, 2160×2700)."""
import base64, math, pathlib, re
here = pathlib.Path(__file__).parent
def logo(n): return "data:image/png;base64," + base64.b64encode((here / "logos" / f"{n}.png").read_bytes()).decode()
L = {n: logo(n) for n in ("gmail", "notion", "google-agenda", "claude")}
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
    ic = "".join(f'<img class="ic" src="{L[n]}">' for n in icons)
    m = f'<em class="mdl" style="background:{col}">{model}</em>' if model else ""
    html.append(f'<div class="cd {cls}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border-color:{col}">{ic}<div class="tx"><b>{title}{m}</b><i>{sub}</i></div></div>')
def diamond(cx, cy, l1, l2, d=88):
    h = d // 2
    svg.append(f'<polygon points="{cx},{cy - h} {cx + h},{cy} {cx},{cy + h} {cx - h},{cy}" fill="#FFF3CC" stroke="{AMBER}" stroke-width="4" stroke-linejoin="round"/>')
    html.append(f'<div class="dm" style="left:{cx - 44}px;top:{cy - 20}px;width:88px">{l1}<br>{l2}</div>')
def smalllab(x, y, text, col=NAVY): html.append(f'<div class="sl" style="left:{x}px;top:{y}px;color:{col}">{text}</div>')

CTR = (210, 540, 870)           # centres des 3 colonnes
XS = (60, 390, 720)             # entrées : 3 cartes de 300
RED = "#E5384D"
# ---- 1. ENTRÉES
tagpill(60, 280, "1 · ENTRÉES"); smalllab(194, 288, "d’où viennent les demandes", GREY)
card(XS[0], 322, 300, 78, "Demandes par e-mail", "messages rangés dans le label « prospects »", BLUE, icons=("gmail",))
card(XS[1], 322, 300, 78, "Formulaire du site", "chaque envoi arrive par e-mail", BLUE, icons=("doc",))
card(XS[2], 322, 300, 78, "Contacts déposés", "nom, société ou site, collés par vous", BLUE, icons=("user",))
for cx in CTR: path_arrow([(cx, 400), (cx, 420)], BLUE, head=False)
svg.append(f'<line x1="210" y1="420" x2="870" y2="420" stroke="{BLUE}" stroke-width="4" stroke-linecap="round"/>')
path_arrow([(210, 420), (210, 466)], BLUE)
# ---- 2. CLAUDE CODE (conteneur)
CT, CB = 438, 984
html_bg.append(f'<div class="ct" style="left:50px;top:{CT}px;width:980px;height:{CB - CT}px"></div>')
html.append(f'<div class="ctab" style="left:246px;top:{CT - 17}px"><img src="{L["claude"]}">2 · CLAUDE CODE <span>orchestre</span></div>')
card(80, 466, 260, 74, "Qualificateur", "extrait besoin, budget, délai : crée la fiche", BLUE, model="haiku")
card(395, 466, 290, 74, "Enrichisseur", "cherche sur le web public, complète la fiche", BLUE, model="haiku")
card(740, 466, 260, 74, "Scoreur", "note chaud, tiède ou froid, justifie", AMBER, model="sonnet")
path_arrow([(340, 503), (395, 503)], BLUE); path_arrow([(685, 503), (740, 503)], BLUE)
card(80, 576, 260, 68, "Harnais", "critères de score · ton · garde-fous", PURPLE, cls="har")
smalllab(80, 648, "alimente tous les agents", PURPLE)
card(395, 576, 290, 68, "Base Leads", "société · besoin · budget · délai · score · statut", NAVY, icons=("notion",))
path_arrow([(540, 540), (540, 576)], NAVY); smalllab(554, 547, "tout est écrit dans la fiche", NAVY)
path_arrow([(870, 540), (870, 566)], NAVY); diamond(870, 610, "Score", "?")
path_arrow([(870, 654), (870, 674)], NAVY, w=4, head=False); svg.append(f'<line x1="210" y1="674" x2="870" y2="674" stroke="{NAVY}" stroke-width="4" stroke-linecap="round"/>')
for cx in CTR: path_arrow([(cx, 674), (cx, 694)], NAVY)
for cx, t, c in [(210, "CHAUD", RED), (540, "TIÈDE", AMBER), (870, "FROID", BLUE)]: html.append(f'<div class="sp" style="left:{cx + 10}px;top:676px;background:{c}">{t}</div>')
card(80, 694, 260, 96, "Réponse immédiate", "Rédacteur : brouillon « chaud »<br>Planificateur : 3 créneaux", RED, cls="br")
card(395, 694, 290, 96, "Réponse + relances", "Rédacteur : brouillon « tiède »<br>Planificateur : relances J+3, J+7", AMBER, cls="br")
card(740, 694, 260, 96, "Réponse polie", "Rédacteur : ressources utiles<br>statut « archivé »", BLUE, cls="br")
for cx in CTR: path_arrow([(cx, 790), (cx, 812)], NAVY)
card(80, 812, 920, 42, "Relecteur", "ton, faits sourcés, aucune promesse de prix ou de délai non validée", ORANGE, model="sonnet", cls="wide")
path_arrow([(210, 854), (210, 874)], NAVY)
diamond(210, 918, "Conforme", "?"); path_arrow([(254, 918), (376, 918)], NAVY); smalllab(290, 898, "oui", NAVY)
diamond(420, 918, "Vous", "validez ?"); path_arrow([(464, 918), (560, 918)], NAVY); smalllab(500, 898, "oui", NAVY)
card(560, 884, 250, 68, "Vous envoyez", "depuis Gmail : rien ne part sans vous", NAVY, icons=("user", "gmail"))
path_arrow([(810, 918), (850, 918)], NAVY); diamond(894, 918, "Lead", "répond ?")
smalllab(960, 898, "oui", BLUE); smalllab(914, 944, "non : relance", NAVY)
path_arrow([(938, 918), (1016, 918), (1016, 420), (876, 420)], BLUE, "7 7", 4)
html.append(f'<div class="sl" style="color:{BLUE};transform:rotate(-90deg);transform-origin:left top;white-space:nowrap;left:1046px;top:780px">le lead repart au début</div>')
path_arrow([(166, 918), (68, 918), (68, 742), (80, 742)], ORANGE, "7 7", 4)
path_arrow([(420, 962), (420, 972), (68, 972), (68, 918)], ORANGE, "7 7", 4, head=False)
smalllab(84, 898, "non", ORANGE); smalllab(430, 950, "non", ORANGE)
html.append(f'<div class="loopl" style="left:128px;top:962px;color:{ORANGE}">retour au rédacteur · 2 tours max</div>')
# ---- 3. SORTIES : pack livré
PT, PB = 1006, 1130
html_bg.append(f'<div class="pk" style="left:50px;top:{PT}px;width:980px;height:{PB - PT}px"></div>')
html.append(f'<div class="ctab green" style="left:66px;top:{PT - 17}px">3 · SORTIES <span>ce que vous recevez pour chaque lead</span></div>')
path_arrow([(685, 952), (685, PT + 22)], GREEN, w=5)
smalllab(697, 984, "livre le pack", GREEN)
pk = [("Fiche lead", "score + justification", "notion", "dans Notion"), ("Réponse", "brouillon à relire", "gmail", "dans Gmail"), ("Créneaux", "3 propositions (chaud)", "google-agenda", "dans Agenda"), ("Relances", "J+3 et J+7, 2 max", "google-agenda", "Agenda · Gmail"), ("Récap vendredi", "leads, scores, RDV", "notion", "dans Notion")]
for i, (t, s_, n, w_) in enumerate(pk):
    html.append(f'<div class="pc" style="left:{66 + i * 189}px;top:{PT + 30}px"><b>{t}</b><i>{s_}</i><span><img src="{L[n]}">{w_}</span></div>')
# ---- 4. BOUCLE d'apprentissage (de droite à gauche)
DY = 1156
card(800, DY, 220, 56, "Vous suivez", "RDV, gagné ou perdu", NAVY, icons=("user",))
card(545, DY, 230, 56, "Résultats", "statuts mis à jour", NAVY, icons=("notion",))
card(290, DY, 230, 56, "Analyste", "règles de scoring", PURPLE, model="opus")
card(60, DY, 205, 56, "Règles apprises", "après votre accord", PURPLE, icons=("claude",))
path_arrow([(908, PB), (908, DY)], NAVY); path_arrow([(800, DY + 28), (775, DY + 28)], PURPLE); path_arrow([(545, DY + 28), (520, DY + 28)], PURPLE); path_arrow([(290, DY + 28), (265, DY + 28)], PURPLE)
path_arrow([(60, DY + 28), (26, DY + 28), (26, 610), (80, 610)], PURPLE, "3 8", 5)
smalllab(70, PB + 6, "boucle hebdo : vos résultats affinent le score", PURPLE)
legend_html = f'<div class="lg"><span style="color:{AMBER}">◆</span> décision <span class="sep"></span><span style="color:{ORANGE}">- - ▶</span> retour pour correction <span class="sep"></span><span style="color:{BLUE}">- - ▶</span> le lead répond <span class="sep"></span><span style="color:{PURPLE}">· · ▶</span> apprentissage</div>'
ICPS = ["Freelance", "Consultant", "Agence", "Coach", "Formateur", "TPE de services"]
icp_html = '<div class="icps"><span class="for">POUR</span>' + "".join(f'<span class="icp">{x}</span>' for x in ICPS) + '</div>'
SCHEMA_CSS = f""".uc{{position:absolute;left:50%;transform:translateX(-50%);top:174px;height:40px;padding:0 24px;border-radius:20px;background:#fff;font-size:22px;font-weight:800;display:flex;align-items:center;white-space:nowrap;box-shadow:0 4px 14px rgba(11,20,51,.08)}}
.row{{position:absolute;left:60px;width:960px;display:flex;gap:14px;justify-content:center;top:258px}}.dg{{position:absolute;left:0;top:0;width:1080px;height:1350px;transform:translate(0,34px) scale(.97);transform-origin:540px 280px}}.chip{{height:36px;padding:0 16px;border-radius:18px;font-size:18px;display:flex;align-items:center;gap:9px;font-weight:700}}.chip svg{{flex:none;width:26px;height:26px}}
.sp{{position:absolute;height:16px;padding:0 8px;border-radius:8px;color:#fff;font-size:11px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center}}.cd.br .tx i{{font-size:13.5px;line-height:1.3;margin-top:5px}}.tg{{position:absolute;height:30px;padding:0 14px;border-radius:15px;background:{NAVY};color:#fff;font-size:14px;font-weight:900;letter-spacing:.8px;display:flex;align-items:center}}
.cd{{position:absolute;background:#fff;border:3px solid;border-radius:16px;display:flex;align-items:center;gap:10px;padding:0 12px;box-shadow:0 5px 14px rgba(11,20,51,.09)}}.cd .ic{{position:static;width:32px;height:32px;flex:none}}
.cd .tx b{{display:flex;align-items:center;gap:7px;font-size:17px;font-weight:800;line-height:1.1;white-space:nowrap}}.cd .tx i{{display:block;font-style:normal;font-size:13px;color:{GREY};margin-top:3px;line-height:1.15}}
.mdl{{font-style:normal;font-size:11px;font-weight:800;color:#fff;padding:2px 8px;border-radius:9px;letter-spacing:.4px}}
.cd.wide .tx{{display:flex;align-items:center;gap:12px}}.cd.wide .tx i{{margin-top:0}}.cd.wide .tx b{{flex:none}}.cd.wide{{padding:0 16px}}
.ct{{position:absolute;border:5px solid {NAVY};border-radius:38px;background:rgba(255,255,255,.5);box-shadow:0 10px 30px rgba(11,20,51,.12)}}
.ctab{{position:absolute;height:34px;padding:0 16px 0 8px;border-radius:17px;background:{NAVY};color:#fff;font-size:14px;font-weight:900;letter-spacing:.6px;display:flex;align-items:center;gap:8px;white-space:nowrap}}.ctab img{{position:static;width:22px;height:22px}}.ctab span{{font-weight:600;letter-spacing:0;opacity:.85}}.ctab.green{{background:{GREEN};padding-left:16px}}
.dm{{position:absolute;text-align:center;font-size:12.5px;font-weight:800;line-height:1.15;display:flex;align-items:center;justify-content:center;height:40px;color:{NAVY}}}
.sl{{position:absolute;font-size:13.5px;font-weight:700;font-style:italic;white-space:nowrap;line-height:1.15}}
.loopl{{position:absolute;font-size:13px;font-weight:800;white-space:nowrap;background:#EDEBFF;padding:0 6px}}
.pk{{position:absolute;border:4px solid {GREEN};border-radius:30px;background:rgba(207,244,226,.65)}}
.pc{{position:absolute;width:176px;height:80px;background:#fff;border-radius:14px;padding:8px 10px;box-shadow:0 4px 12px rgba(11,20,51,.08)}}.pc b{{display:block;font-size:16px;font-weight:800;line-height:1.1}}.pc i{{display:block;font-style:normal;font-size:12.5px;color:{GREY};margin-top:2px}}.pc span{{display:flex;align-items:center;gap:6px;margin-top:5px;font-size:12.5px;font-weight:700;color:{NAVY}}}.pc span img{{position:static;width:18px;height:18px}}
.lg{{position:absolute;left:0;width:1080px;top:1230px;text-align:center;font-size:13.5px;font-weight:700;color:{GREY}}}.lg .sep{{display:inline-block;width:18px}}
.icps{{position:absolute;left:0;width:1080px;top:1264px;display:flex;justify-content:center;align-items:center;gap:10px}}.icps .for{{font-size:13px;font-weight:900;letter-spacing:1.5px;color:{GREY};margin-right:4px}}.icps .icp{{background:#fff;border-radius:19px;padding:8px 15px;font-size:16px;font-weight:700;box-shadow:0 3px 10px rgba(11,20,51,.07);white-space:nowrap}}
svg.map{{position:absolute;left:0;top:0}}"""
schema = f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Prospection : de la demande au rendez-vous, schéma de flux</title><style>{BASE_CSS}{bgcss('peach')}{SCHEMA_CSS}
h1{{top:90px;font-size:70px;line-height:1.12;letter-spacing:-2.2px}}h1 .st{{font-size:52px;font-weight:600;letter-spacing:-1.2px;color:#1B2250}}h1 .hl{{display:inline-block;background:#fff;color:#1E1B5E;border-radius:22px;padding:0 26px 4px;margin-bottom:2px;box-shadow:0 6px 18px rgba(11,20,51,.12)}}</style>
{BG}<h1><span class="hl">Prospection :</span><br><span class="st">de la demande au rendez-vous</span></h1>
<div class="row"><div class="chip" style="background:#9FE3BF">{CHK}réponse prête, créneaux proposés</div><div class="chip" style="background:#FFC9C4">{CRS}demandes oubliées, relances jamais faites</div></div>
<div class="dg">{''.join(html_bg)}<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>{''.join(html)}</div>{legend_html}{icp_html}<script>const h=document.querySelector('h1');let s=70;while((h.scrollWidth>960||h.querySelector('.hl').offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>"""
(here / "schema-v3.html").write_text(schema, encoding="utf-8")
print("schema ok")

# ============================================================ SLIDES 2 à 4 : prompt à copier-coller (3 parties)
def sec(name, col): return f'<b style="color:{col}">{name}</b>'
C1, C2, C3, C4, C5, C6 = "#8DB8FF", "#C4B5FD", "#FFD93B", "#5EE6A0", "#FFB066", "#D8B4FE"
PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de prospection : de la demande entrante au rendez-vous, avec des sous-agents, un score chaud, tiède ou froid, des relances et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. N’utilise que des informations publiques ; aucun mail ne part sans moi.</p>
<p>{sec("ÉTAPE 1 · OUTILS GRATUITS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour la recherche sur les sociétés, utilise la recherche et la lecture de pages intégrées. Explique-moi comment créer dans Gmail un label « prospects » et un filtre pour les demandes du formulaire et les e-mails entrants. Teste chaque connexion : lis 3 mails du label, une page Notion et mes disponibilités de la semaine.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée 2 bases :<br>• Leads : société, contact, source (mail, formulaire, déposé), besoin, budget, délai, site, score (chaud, tiède, froid), justification, statut (nouveau, qualifié, réponse prête, envoyé, relancé, RDV, gagné, perdu, archivé), prochaine relance<br>• Récaps : semaine, leads reçus, scores, RDV obtenus, règles proposées</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 6 questions : mon offre et mes tarifs indicatifs, ma cible idéale, ce qui rend un lead chaud, tiède ou froid (adéquation, budget, urgence), mon ton, mes créneaux de rendez-vous, ce que je ne promets jamais. Puis écris CLAUDE.md (offre, cible, critères de score, 3 modèles de réponse chaud, tiède, froid, garde-fous : jamais de prix ni de délai non validé, jamais d’envoi) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• qualificateur (haiku) : lit un nouveau message du label « prospects » ou un contact que je dépose, en tire société, besoin, budget et délai, crée la fiche dans Leads. Outils : Gmail (lecture), Notion.<br>
• enrichisseur (haiku) : cherche sur le web public l’activité, la taille et le site de la société, complète la fiche en citant la source. Outils : recherche et lecture de pages, Notion.<br>
• scoreur (sonnet) : note le lead chaud, tiède ou froid selon les critères du harnais et justifie en une phrase. Outils : Notion.<br>
• redacteur (sonnet) : rédige la réponse selon le score (3 modèles) et la dépose en brouillon Gmail. Outils : Gmail (brouillons), Notion.<br>
• planificateur (haiku) : chaud : propose 3 créneaux selon mon Agenda ; tiède : crée les rappels de relance à J+3 et J+7, 2 au maximum, après mon accord. Outils : Agenda, Notion.<br>
• relecteur (sonnet) : vérifie ton, faits sourcés et absence de promesse de prix ou de délai non validée. Lecture seule.<br>
• analyste (opus) : chaque vendredi, compare scores et résultats (RDV, gagné, perdu, sans réponse), propose 3 règles de scoring et écrit le récap. Outils : Notion.<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail ni de contacter un lead.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Un message arrive (ou je dépose un contact) : qualificateur crée la fiche, enrichisseur la complète.<br>2. scoreur note le lead : chaud, tiède ou froid.<br>3. redacteur écrit la réponse du bon modèle ; planificateur propose 3 créneaux (chaud) ou prépare les relances J+3 et J+7 (tiède). Froid : réponse polie, statut archivé.<br>4. relecteur contrôle : non conforme, retour au rédacteur, 2 tours maximum.<br>5. JE VALIDE puis J’ENVOIE moi-même depuis Gmail (ou je commente et on retourne en 3).<br>6. Si le lead répond, il repart à l’étape 1 et la fiche est mise à jour ; sinon les relances s’arrêtent après 2 tentatives.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Chaque vendredi, je mets à jour les statuts (RDV, gagné, perdu) ; analyste propose 3 règles de scoring et écrit le récap ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment lancer le tri des nouveaux messages (à la demande ou /loop) et l’analyse du vendredi. Aucun envoi automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc avec 3 faux leads (un chaud, un tiède, un froid), montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer un mail. Termine par la liste de ce qui reste à régler.</p>'''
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
(here / "prompt-v3-1.html").write_text(prompt_page(PART1, "1/3 · outils, Notion et harnais", 940, False, 1, 3, "sand"), encoding="utf-8")
(here / "prompt-v3-2.html").write_text(prompt_page(PART2, "2/3 · les 7 sous-agents", 940, False, 2, 3, "sky"), encoding="utf-8")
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
def info_page(t1, t2, body, name, title, bg=None):
    h = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>{title}</title><style>{BASE_CSS}{INFO_CSS}{bgcss(bg)}</style>
{BG}<h1><span class="hl">{t1}</span><br><span class="st">{t2}</span></h1>{body}
<script>const h=document.querySelector('h1'),b=h.querySelector('.hl');let s=70;while((h.scrollWidth>960||b.offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>'''
    (here / name).write_text(h, encoding="utf-8")

# ---- page 2 : entrées + outils
inp = [("gmail", "Demandes par e-mail", "messages reçus, rangés dans le label « prospects » (Gmail)"),
       ("doc", "Formulaire du site", "chaque envoi arrive par e-mail dans le même label"),
       ("user", "Contacts déposés", "nom, société ou site, collés par vous (salon, recommandation, lien)"),
       ("google-agenda", "Vos disponibilités", "créneaux libres de votre Agenda, pour proposer un rendez-vous"),
       ("doc", "Votre contexte", "offre, cible idéale, critères chaud, tiède, froid, ton (fichier CLAUDE.md)")]
b = '<div class="sec" style="top:268px">DONNÉES D’ENTRÉE</div>'
for i, (ic, t, d) in enumerate(inp):
    b += f'<div class="row" style="top:{312 + i * 108}px;height:96px;border-color:{BLUE}"><img src="{L[ic]}"><div class="t"><b>{t}</b><i>{d}</i></div></div>'
b += '<div class="sec" style="top:874px">OUTILS CONNECTÉS</div>'
tools2 = [("claude", "Claude Code", "orchestre les agents"), ("gmail", "Gmail", "lecture + brouillons, jamais d’envoi"), ("notion", "Notion", "2 bases : Leads, Récaps"),
          ("google-agenda", "Google Agenda", "créneaux et rappels de relance"), ("web", "Web", "recherche publique sur la société"), ("doc", "2 fichiers", "CLAUDE.md = vos règles · learnings.md = règles apprises")]
for i, (ic, t, d) in enumerate(tools2):
    b += f'<div class="tl" style="left:{60 + (i % 3) * 330}px;top:{918 + (i // 3) * 124}px"><img src="{L[ic]}"><div><b>{t}</b><i>{d}</i></div></div>'
b += '<div class="note" style="top:1196px">Gratuits : Gmail, Notion (offre gratuite), Agenda, web. Claude Code : abonnement Claude ou API.</div>'
info_page("Ce qui entre", "données et outils", b, "info-entrees.html", "Système IA : données d’entrée et outils", "mint")

# ---- page 3 : agents
AG = [("Qualificateur", "haiku", BLUE, "Lit le nouveau message ou le contact déposé, en tire société, besoin, budget, délai et crée la fiche.", "Gmail, Notion"),
      ("Enrichisseur", "haiku", BLUE, "Cherche sur le web public l’activité, la taille et le site de la société, cite la source.", "Pages web, Notion"),
      ("Scoreur", "sonnet", AMBER, "Note le lead chaud, tiède ou froid selon vos critères et justifie en une phrase.", "Notion"),
      ("Rédacteur", "sonnet", GREEN, "Écrit la réponse du bon modèle (chaud, tiède, froid) et la dépose en brouillon Gmail.", "Gmail brouillons, Notion"),
      ("Planificateur", "haiku", NAVY, "Chaud : propose 3 créneaux de votre Agenda. Tiède : crée les relances J+3 et J+7 (2 max).", "Agenda, Notion"),
      ("Relecteur", "sonnet", ORANGE, "Vérifie ton, faits sourcés, aucune promesse de prix ou de délai non validée.", "Lecture seule"),
      ("Analyste", "opus", PURPLE, "Chaque vendredi, compare scores et résultats, propose 3 règles de scoring et écrit le récap.", "Notion")]
b = ""
for i, (n, m, c, d, o) in enumerate(AG):
    b += f'<div class="ag" style="top:{272 + i * 128}px;height:116px;border-color:{c}"><div class="n">{n}<em class="mdl2" style="background:{c}">{m}</em></div><div class="d">{d}</div><div class="o"><b>OUTILS</b>{o}</div></div>'
b += '<div class="note" style="top:1182px">Tous lisent CLAUDE.md et learnings.md. Aucun ne peut envoyer un mail ni contacter un lead.</div>'
b += '<div class="note" style="top:1214px;font-weight:600">Claude Code orchestre : il lance chaque agent au bon moment et transmet le résultat au suivant.</div>'
info_page("Les 7 agents", "qui fait quoi", b, "info-agents.html", "Système IA : les agents et ce qu’ils font", "sky")

# ---- page 4 : processus
ST = [("Recevoir", "Un message arrive dans « prospects » ou vous déposez un contact : le Qualificateur crée la fiche (société, besoin, budget, délai).", "AUTO", BLUE),
      ("Enrichir", "L’Enrichisseur complète la fiche avec des informations publiques sur la société, en citant la source.", "AUTO", BLUE),
      ("Scorer", "Le Scoreur note le lead chaud, tiède ou froid et le justifie en une phrase.", "DÉCISION · AUTO", AMBER),
      ("Répondre", "Le Rédacteur choisit le modèle du score. Chaud : 3 créneaux proposés. Tiède : relances J+3 et J+7. Froid : réponse polie, archivé.", "AUTO", GREEN),
      ("Vérifier", "Le Relecteur contrôle ton, faits et promesses. Non conforme : retour au rédacteur, 2 tours maximum.", "DÉCISION · AUTO", ORANGE),
      ("Valider et envoyer", "Vous relisez le brouillon, validez et envoyez vous-même depuis Gmail. Si le lead répond, il repart à l’étape 1.", "DÉCISION · VOUS", AMBER),
      ("Apprendre, chaque vendredi", "Vous mettez à jour les statuts (RDV, gagné, perdu) ; l’Analyste propose 3 règles de scoring ; après accord, elles rejoignent learnings.md.", "BOUCLE", PURPLE)]
b = ""
for i, (t, d, g, c) in enumerate(ST):
    b += f'<div class="st7" style="top:{272 + i * 148}px;height:136px;border-left:8px solid {c}"><div class="num" style="background:{c}">{i + 1}</div><div class="t"><b>{t}</b><i>{d}</i></div><span class="tg2" style="background:{c}">{g}</span></div>'
info_page("Le processus", "7 étapes, 3 décisions", b, "info-process.html", "Système IA : description du processus", "rose")

# ---- page 5 : livrables
LV = [("Fiche lead scorée", "société, besoin, budget, délai, score chaud, tiède ou froid et justification", "notion", "Notion · base Leads"),
      ("Brouillon de réponse", "modèle chaud, tiède ou froid, prêt à relire et à envoyer", "gmail", "Gmail · brouillons"),
      ("Créneaux proposés", "3 créneaux libres de votre Agenda pour un rendez-vous (leads chauds)", "google-agenda", "Agenda"),
      ("Relances J+3 et J+7", "rappels et brouillons, 2 maximum (leads tièdes)", "google-agenda", "Agenda · Gmail"),
      ("Récap du vendredi", "leads reçus, scores, RDV obtenus, règles proposées", "notion", "Notion · base Récaps"),
      ("Règles de scoring", "3 règles datées, ajoutées après votre accord", "doc", "Fichier learnings.md")]
b = ""
for i, (t, d, ic, w) in enumerate(LV):
    b += f'<div class="lv" style="top:{272 + i * 124}px"><div class="n">{i + 1}</div><div class="t"><b>{t}</b><i>{d}</i></div><div class="w"><img src="{L[ic]}">{w}</div></div>'
b += '<div class="how" style="top:1036px"><b>Comment les recevoir :</b> une fiche par lead dans la base <b>Leads</b> de Notion (nouveau → réponse prête → envoyé → RDV, gagné ou perdu) ; le brouillon attend dans <b>Gmail</b> ; créneaux et relances apparaissent dans votre <b>Agenda</b>.<br><b>Rien n’est envoyé sans vous :</b> vous relisez et vous envoyez vous-même.</div>'
info_page("Ce que vous recevez", "les livrables et où les trouver", b, "info-livrables.html", "Système IA : les livrables", "lav")

# ---- page finale : texte du post (description + hashtags)
CAPTION = [
 ("q", "« Réponds à mes prospects. Sois pro et sympathique. »"),
 ("p", "Ça, c’est un prompt. Il répond une fois, sans savoir qui est chaud, qui est froid, ni quand relancer. Ce n’est pas un système de prospection."),
 ("p", "Un vrai système de prospection, c’est :"),
 ("a", "<b>Des entrées claires</b> : mails, formulaire du site, contacts déposés, vos disponibilités"),
 ("a", "<b>Des outils connectés</b> : Gmail, Notion, Google Agenda, le web"),
 ("a", "<b>7 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>Un processus avec des décisions</b> : un score chaud, tiède ou froid, un contrôle, et c’est vous qui envoyez"),
 ("a", "<b>Des livrables précis</b> : fiche lead scorée, brouillon de réponse, créneaux, relances J+3 et J+7, récap du vendredi"),
 ("a", "<b>Une boucle</b> : vos résultats (RDV, gagné, perdu) affinent le score chaque semaine"),
 ("p", "L’objectif : ne plus laisser une demande sans réponse ni une relance oubliée, sans rien envoyer à votre place."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le tuto détaillé ? Commentez « SYSTÈME IA »."),
]
HASH = ["#Prospection", "#Vente", "#ClaudeCode", "#AgentsIA", "#IA"]
cap = '<div class="cap">' + "".join(f'<p class="{k}">{t}</p>' if k != "a" else f'<p class="arrow">→ {t}</p>' for k, t in CAPTION) + '</div>'
cap += '<div class="hashes" style="top:1224px">' + "".join(f"<span>{h}</span>" for h in HASH) + '</div>'
info_page("Le texte du post", "description et hashtags", cap, "info-texte-post.html", "Système IA : texte du post et hashtags", "peach")
plain = "\n\n".join(re.sub(r"<[^>]+>", "", t) if k != "a" else "→ " + re.sub(r"<[^>]+>", "", t) for k, t in CAPTION)
(here / "texte-du-post.md").write_text("# Texte du post LinkedIn : prospection (à publier avec le carrousel)\n\n" + plain + "\n\n" + " ".join(HASH) + "\n", encoding="utf-8")
print("info pages ok")
