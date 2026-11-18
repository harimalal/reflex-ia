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
# ---- 1. ENTRÉES
tagpill(60, 280, "1 · ENTRÉES"); smalllab(194, 288, "ce que le système surveille", GREY)
card(XS[0], 322, 300, 78, "Sites et offres", "pages tarifs, offres, blog, recrutement", BLUE, icons=("web",))
card(XS[1], 322, 300, 78, "Newsletters", "reçues sur une adresse dédiée, label « concurrents »", BLUE, icons=("gmail",))
card(XS[2], 322, 300, 78, "Réseaux sociaux", "posts publics que vous déposez (lien ou texte)", BLUE, icons=("link",))
for cx in CTR: path_arrow([(cx, 400), (cx, 466)], BLUE)
# ---- 2. CLAUDE CODE (conteneur)
CT, CB = 438, 984
html_bg.append(f'<div class="ct" style="left:50px;top:{CT}px;width:980px;height:{CB - CT}px"></div>')
html.append(f'<div class="ctab" style="left:246px;top:{CT - 17}px"><img src="{L["claude"]}">2 · CLAUDE CODE <span>orchestre</span></div>')
card(80, 466, 260, 74, "Collecteur sites", "lit les pages, repère ce qui a changé", BLUE, model="haiku")
card(395, 466, 290, 74, "Collecteur mails", "lit les newsletters, extrait offres et promos", BLUE, model="haiku")
card(740, 466, 260, 74, "Collecteur réseaux", "thèmes, fréquence, formats des posts", BLUE, model="haiku")
svg.append(f'<line x1="210" y1="556" x2="870" y2="556" stroke="{BLUE}" stroke-width="4" stroke-linecap="round"/>')
path_arrow([(210, 540), (210, 556)], BLUE, head=False); path_arrow([(870, 540), (870, 556)], BLUE, head=False); path_arrow([(540, 540), (540, 576)], BLUE)
smalllab(556, 559, "chaque signal est rangé dans la base Signaux", BLUE)
card(80, 576, 260, 68, "Harnais", "liste concurrents · critères · règles", PURPLE, cls="har")
smalllab(80, 648, "alimente tous les agents", PURPLE)
card(395, 576, 290, 68, "Base Signaux", "concurrent · type · source · date · importance", NAVY, icons=("notion",))
card(740, 576, 260, 68, "Analyste", "classe l’importance, dit ce que ça change", AMBER, model="sonnet")
path_arrow([(685, 610), (740, 610)], NAVY)
path_arrow([(870, 644), (870, 674)], NAVY, w=4, head=False); svg.append(f'<line x1="210" y1="674" x2="870" y2="674" stroke="{NAVY}" stroke-width="4" stroke-linecap="round"/>')
for cx in CTR: path_arrow([(cx, 674), (cx, 694)], NAVY)
smalllab(884, 648, "signal fort :<br>alerte immédiate", NAVY)
card(80, 694, 260, 72, "Alerte immédiate", "Rédacteur : prix ou offre qui change", GREEN, model="sonnet")
card(395, 694, 290, 72, "Brief hebdo", "Rédacteur : 1 page, 5 signaux clés", GREEN, model="sonnet")
card(740, 694, 260, 72, "3 actions", "Stratège : réagir, ajuster, communiquer", PURPLE, model="opus")
for cx in CTR: path_arrow([(cx, 766), (cx, 796)], NAVY)
card(80, 796, 920, 42, "Relecteur", "chaque affirmation a sa source et sa date, sinon « à confirmer »", ORANGE, model="sonnet", cls="wide")
path_arrow([(210, 838), (210, 860)], NAVY)
diamond(210, 904, "Sourcé", "?"); path_arrow([(254, 904), (376, 904)], NAVY); smalllab(290, 884, "oui", NAVY)
diamond(420, 904, "Vous", "validez ?"); path_arrow([(464, 904), (560, 904)], NAVY); smalllab(500, 884, "oui", NAVY)
card(560, 870, 440, 68, "Planificateur", "crée les rappels Agenda : revue du lundi, fin des offres", NAVY, model="haiku", icons=("google-agenda",))
path_arrow([(166, 904), (68, 904), (68, 730), (80, 730)], ORANGE, "7 7", 4)
path_arrow([(420, 948), (420, 966), (68, 966), (68, 904)], ORANGE, "7 7", 4, head=False)
smalllab(84, 884, "non", ORANGE); smalllab(430, 950, "non", ORANGE)
html.append(f'<div class="loopl" style="left:128px;top:954px;color:{ORANGE}">retour aux rédacteurs · 2 tours max</div>')
# ---- 3. SORTIES : pack livré
PT, PB = 1006, 1130
html_bg.append(f'<div class="pk" style="left:50px;top:{PT}px;width:980px;height:{PB - PT}px"></div>')
html.append(f'<div class="ctab green" style="left:66px;top:{PT - 17}px">3 · SORTIES <span>ce que vous recevez chaque lundi</span></div>')
path_arrow([(780, 938), (780, PT + 22)], GREEN, w=5)
smalllab(792, 954, "livre le pack", GREEN)
pk = [("Brief hebdo", "1 page, 5 signaux clés", "notion", "Notion · Briefs"), ("Alertes", "prix, offre, annonce", "notion", "Notion · Signaux"), ("Comparatif", "offres et prix", "notion", "Notion · Concurrents"), ("Radar réseaux", "thèmes, fréquence", "notion", "Notion · Concurrents"), ("3 actions", "+ rappels Agenda", "google-agenda", "Notion · Agenda")]
for i, (t, s, n, w_) in enumerate(pk):
    html.append(f'<div class="pc" style="left:{66 + i * 189}px;top:{PT + 30}px"><b>{t}</b><i>{s}</i><span><img src="{L[n]}">{w_}</span></div>')
# ---- 4. BOUCLE d'apprentissage (de droite à gauche)
DY = 1156
card(800, DY, 220, 56, "Vous décidez", "agir, ignorer, ajuster", NAVY, icons=("user",))
card(545, DY, 230, 56, "Vos retours", "signal utile ou inutile", NAVY, icons=("notion",))
card(290, DY, 230, 56, "Stratège", "règles de pertinence", PURPLE, model="opus")
card(60, DY, 205, 56, "Règles apprises", "après votre accord", PURPLE, icons=("claude",))
path_arrow([(908, PB), (908, DY)], NAVY); path_arrow([(800, DY + 28), (775, DY + 28)], PURPLE); path_arrow([(545, DY + 28), (520, DY + 28)], PURPLE); path_arrow([(290, DY + 28), (265, DY + 28)], PURPLE)
path_arrow([(60, DY + 28), (26, DY + 28), (26, 610), (80, 610)], PURPLE, "3 8", 5)
smalllab(70, PB + 6, "boucle hebdo : vos retours règlent la pertinence", PURPLE)
legend_html = f'<div class="lg"><span style="color:{AMBER}">◆</span> décision <span class="sep"></span><span style="color:{ORANGE}">- - ▶</span> retour pour correction <span class="sep"></span><span style="color:{PURPLE}">· · ▶</span> apprentissage</div>'
ICPS = ["Dirigeant de TPE", "Fondateur", "Marketing", "E-commerçant", "Consultant", "Agence"]
icp_html = '<div class="icps"><span class="for">POUR</span>' + "".join(f'<span class="icp">{x}</span>' for x in ICPS) + '</div>'
SCHEMA_CSS = f""".uc{{position:absolute;left:50%;transform:translateX(-50%);top:174px;height:40px;padding:0 24px;border-radius:20px;background:#fff;font-size:22px;font-weight:800;display:flex;align-items:center;white-space:nowrap;box-shadow:0 4px 14px rgba(11,20,51,.08)}}
.row{{position:absolute;left:60px;width:960px;display:flex;gap:14px;justify-content:center;top:258px}}.dg{{position:absolute;left:0;top:0;width:1080px;height:1350px;transform:translate(0,34px) scale(.97);transform-origin:540px 280px}}.chip{{height:36px;padding:0 16px;border-radius:18px;font-size:18px;display:flex;align-items:center;gap:9px;font-weight:700}}.chip svg{{flex:none;width:26px;height:26px}}
.tg{{position:absolute;height:30px;padding:0 14px;border-radius:15px;background:{NAVY};color:#fff;font-size:14px;font-weight:900;letter-spacing:.8px;display:flex;align-items:center}}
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
schema = f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Veille concurrentielle : du signal à la décision, schéma de flux</title><style>{BASE_CSS}{SCHEMA_CSS}
h1{{top:90px;font-size:70px;line-height:1.12;letter-spacing:-2.2px}}h1 .st{{font-size:52px;font-weight:600;letter-spacing:-1.2px;color:#1B2250}}h1 .hl{{display:inline-block;background:#fff;color:#1E1B5E;border-radius:22px;padding:0 26px 4px;margin-bottom:2px;box-shadow:0 6px 18px rgba(11,20,51,.12)}}</style>
{BG}<h1><span class="hl">Veille concurrentielle :</span><br><span class="st">du signal à la décision</span></h1>
<div class="row"><div class="chip" style="background:#9FE3BF">{CHK}brief hebdo et alertes prêts à décider</div><div class="chip" style="background:#FFC9C4">{CRS}veille manuelle, jamais le temps</div></div>
<div class="dg">{''.join(html_bg)}<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>{''.join(html)}</div>{legend_html}{icp_html}<script>const h=document.querySelector('h1');let s=70;while((h.scrollWidth>960||h.querySelector('.hl').offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>"""
(here / "schema-v3.html").write_text(schema, encoding="utf-8")
print("schema ok")

# ============================================================ SLIDES 2 à 4 : prompt à copier-coller (3 parties)
def sec(name, col): return f'<b style="color:{col}">{name}</b>'
C1, C2, C3, C4, C5, C6 = "#8DB8FF", "#C4B5FD", "#FFD93B", "#5EE6A0", "#FFB066", "#D8B4FE"
PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de veille concurrentielle : sites, newsletters, offres et réseaux sociaux de mes concurrents, avec des sous-agents, des décisions et une boucle d’apprentissage. Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. N’utilise que des informations publiques.</p>
<p>{sec("ÉTAPE 1 · OUTILS GRATUITS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour les sites, utilise la recherche et la lecture de pages intégrées. Explique-moi comment créer dans Gmail un label « concurrents » et un filtre qui y range les newsletters reçues sur mon adresse dédiée. Teste chaque connexion.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée 3 bases :<br>• Concurrents : nom, site, pages à surveiller (tarifs, offres, blog, recrutement), comptes réseaux, offre et prix actuels, thèmes et fréquence des posts<br>• Signaux : concurrent, type (prix, offre, site, newsletter, réseau, recrutement), lien, date, résumé, importance (faible, moyenne, forte), statut (nouveau, à confirmer, vérifié, utile, inutile)<br>• Briefs : semaine, brief, 3 actions, statut (brouillon, validé)</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 6 questions : mon offre et mes prix, ma cible, mon positionnement, mes 3 à 5 concurrents (site, pages, comptes), ce qui compte pour moi, ce qu’est un signal « fort ». Puis écris CLAUDE.md (mon contexte, critères d’importance, garde-fous : toujours citer source et date, ne rien inventer, marquer « à confirmer » ce qui n’est pas vérifié, ne jamais contacter un concurrent) et un learnings.md vide. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• collecteur-sites (haiku) : lit les pages listées dans Concurrents, compare à la version enregistrée, note chaque changement de prix, d’offre ou de texte dans Signaux. Outils : lecture de pages, Notion.<br>
• collecteur-mails (haiku) : lit les mails du label « concurrents », extrait offres, promos et annonces, les note dans Signaux. Outils : Gmail (lecture), Notion.<br>
• collecteur-reseaux (haiku) : lit les liens ou textes de posts que je dépose, note thèmes, fréquence et formats. Outils : lecture de pages, Notion.<br>
• analyste (sonnet) : classe chaque nouveau signal (type, importance), dit en une phrase ce que ça change pour moi, met à jour offre, prix et thèmes dans Concurrents. Outils : Notion.<br>
• strategue (opus) : chaque lundi, propose 3 actions (réagir, ajuster mon offre, communiquer) ; le vendredi, d’après mes retours utile ou inutile, propose des règles de pertinence. Outils : Notion.<br>
• redacteur (sonnet) : écrit l’alerte immédiate pour un signal fort et le brief hebdo d’une page. Outils : Notion.<br>
• relecteur (sonnet) : vérifie que chaque affirmation a une source et une date, sinon la marque « à confirmer ». Lecture seule.<br>
• planificateur (haiku) : crée dans Agenda le rappel de revue du lundi et les fins d’offre concurrente, après mon accord. Outils : Agenda, Notion.<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer un mail, de s’inscrire ou de contacter un concurrent.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Chaque lundi, les 3 collecteurs travaillent en parallèle et rangent chaque signal dans Signaux (je peux aussi déposer un lien).<br>2. analyste classe les signaux et met à jour Concurrents.<br>3. Signal fort : redacteur écrit tout de suite une alerte.<br>4. strategue propose 3 actions ; redacteur écrit le brief hebdo.<br>5. relecteur contrôle les sources : s’il en manque, retour au rédacteur concerné, 2 tours maximum.<br>6. JE VALIDE (ou je commente et on retourne en 4) ; planificateur crée les rappels Agenda.<br>7. Brief, alertes, comparatif et radar sont rangés dans Notion.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Chaque vendredi, je marque dans Signaux chaque signal « utile » ou « inutile » ; strategue propose 3 règles de pertinence ; après mon accord, elles vont dans learnings.md, relu par tous les agents. Propose-moi comment planifier la collecte (lundi) et la boucle (vendredi) : /loop ou tâche planifiée. Aucun envoi automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc sur 2 concurrents, montre chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer ni publier. Si un réseau social bloque la lecture, dis-le-moi au lieu d’inventer. Termine par la liste de ce qui reste à régler.</p>'''
CTA_SVG = f'<svg width="34" height="34" viewBox="0 0 64 64"><path d="M8 10h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30L16 58V46H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="{NAVY}"/><circle cx="20" cy="28" r="3.6" fill="#FFD93B"/><circle cx="32" cy="28" r="3.6" fill="#FFD93B"/><circle cx="44" cy="28" r="3.6" fill="#FFD93B"/></svg>'
def prompt_page(body, sub, term_h, cta, num, tot):
    return f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA — prompt {num}/{tot}</title><style>{BASE_CSS}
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
(here / "prompt-v3-1.html").write_text(prompt_page(PART1, "1/3 · outils, Notion et harnais", 940, False, 1, 3), encoding="utf-8")
(here / "prompt-v3-2.html").write_text(prompt_page(PART2, "2/3 · les 8 sous-agents", 940, False, 2, 3), encoding="utf-8")
(here / "prompt-v3-3.html").write_text(prompt_page(PART3, "3/3 · orchestration, boucle et test", 840, True, 3, 3), encoding="utf-8")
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
def info_page(t1, t2, body, name, title):
    h = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>{title}</title><style>{BASE_CSS}{INFO_CSS}</style>
{BG}<h1><span class="hl">{t1}</span><br><span class="st">{t2}</span></h1>{body}
<script>const h=document.querySelector('h1'),b=h.querySelector('.hl');let s=70;while((h.scrollWidth>960||b.offsetWidth>720)&&s>40){{s-=1;h.style.fontSize=s+'px'}}</script></html>'''
    (here / name).write_text(h, encoding="utf-8")

# ---- page 2 : entrées + outils
inp = [("web", "Sites et offres", "pages tarifs, offres, blog et recrutement de chaque concurrent, lues chaque lundi"),
       ("gmail", "Newsletters", "reçues sur une adresse dédiée et rangées dans le label « concurrents » (Gmail)"),
       ("link", "Réseaux sociaux", "posts publics que vous déposez (lien ou texte) : la lecture automatique est souvent bloquée"),
       ("notion", "Votre liste", "concurrents, pages à surveiller et comptes, dans la base Concurrents (Notion)"),
       ("doc", "Votre contexte", "offre, prix, cible, critères de « signal fort » (fichier CLAUDE.md)")]
b = '<div class="sec" style="top:268px">DONNÉES D’ENTRÉE</div>'
for i, (ic, t, d) in enumerate(inp):
    b += f'<div class="row" style="top:{312 + i * 108}px;height:96px;border-color:{BLUE}"><img src="{L[ic]}"><div class="t"><b>{t}</b><i>{d}</i></div></div>'
b += '<div class="sec" style="top:874px">OUTILS CONNECTÉS</div>'
tools2 = [("claude", "Claude Code", "orchestre les agents"), ("gmail", "Gmail", "lecture des newsletters, jamais d’envoi"), ("notion", "Notion", "3 bases : Concurrents, Signaux, Briefs"),
          ("google-agenda", "Google Agenda", "rappels de revue et de fin d’offre"), ("web", "Web", "recherche et lecture de pages intégrées"), ("doc", "2 fichiers", "CLAUDE.md = vos règles · learnings.md = règles apprises")]
for i, (ic, t, d) in enumerate(tools2):
    b += f'<div class="tl" style="left:{60 + (i % 3) * 330}px;top:{918 + (i // 3) * 124}px"><img src="{L[ic]}"><div><b>{t}</b><i>{d}</i></div></div>'
b += '<div class="note" style="top:1196px">Gratuits : Gmail, Notion (offre gratuite), Agenda, web. Claude Code : abonnement Claude ou API.</div>'
info_page("Ce qui entre", "données et outils", b, "info-entrees.html", "Système IA : données d’entrée et outils")

# ---- page 3 : agents
AG = [("Collecteur sites", "haiku", BLUE, "Lit les pages listées, compare à la version enregistrée, note chaque changement de prix, d’offre ou de texte.", "Pages web, Notion"),
      ("Collecteur mails", "haiku", BLUE, "Lit les newsletters du label « concurrents », extrait offres, promos et annonces.", "Gmail, Notion"),
      ("Collecteur réseaux", "haiku", BLUE, "Lit les posts que vous déposez, note thèmes, fréquence et formats de communication.", "Pages web, Notion"),
      ("Analyste", "sonnet", AMBER, "Classe chaque signal (type, importance), dit ce que ça change pour vous, met à jour offres et prix.", "Notion"),
      ("Stratège", "opus", PURPLE, "Propose 3 actions chaque lundi ; le vendredi, règle la pertinence d’après vos retours.", "Notion"),
      ("Rédacteur", "sonnet", GREEN, "Écrit l’alerte immédiate (signal fort) et le brief hebdo d’une page.", "Notion"),
      ("Relecteur", "sonnet", ORANGE, "Vérifie que chaque affirmation a une source et une date, sinon « à confirmer ».", "Lecture seule"),
      ("Planificateur", "haiku", NAVY, "Crée les rappels Agenda : revue du lundi, fin des offres concurrentes, après votre accord.", "Agenda, Notion")]
b = ""
for i, (n, m, c, d, o) in enumerate(AG):
    b += f'<div class="ag" style="top:{272 + i * 114}px;height:104px;border-color:{c}"><div class="n">{n}<em class="mdl2" style="background:{c}">{m}</em></div><div class="d">{d}</div><div class="o"><b>OUTILS</b>{o}</div></div>'
b += '<div class="note" style="top:1196px">Tous lisent CLAUDE.md et learnings.md. Aucun ne peut envoyer un mail, s’inscrire ni contacter un concurrent.</div>'
b += '<div class="note" style="top:1226px;font-weight:600">Claude Code orchestre : il lance chaque agent au bon moment et transmet le résultat au suivant.</div>'
info_page("Les 8 agents", "qui fait quoi", b, "info-agents.html", "Système IA : les agents et ce qu’ils font")

# ---- page 4 : processus
ST = [("Lister vos concurrents", "Vous renseignez une fois leurs pages, newsletters et comptes (base Concurrents), puis vous complétez.", "VOUS", NAVY),
      ("Collecter", "Chaque lundi, les 3 collecteurs lisent sites, newsletters et posts déposés, en parallèle, et rangent chaque signal dans la base Signaux.", "AUTO", BLUE),
      ("Analyser", "L’Analyste classe chaque signal (type, importance faible, moyenne ou forte), dit ce que ça change pour vous, met à jour offres et prix.", "AUTO", AMBER),
      ("Rédiger", "Signal fort : le Rédacteur écrit une alerte tout de suite. Le Stratège propose 3 actions, le Rédacteur écrit le brief du lundi.", "AUTO", GREEN),
      ("Vérifier les sources", "Le Relecteur contrôle source et date de chaque affirmation, sinon « à confirmer ». Pas sourcé : retour au rédacteur, 2 tours maximum.", "DÉCISION · AUTO", AMBER),
      ("Décider", "Vous lisez le brief et les 3 actions : vous validez ou vous commentez (retour à l’étape 4). Le Planificateur crée alors les rappels Agenda.", "DÉCISION · VOUS", AMBER),
      ("Apprendre, chaque vendredi", "Vous marquez chaque signal utile ou inutile ; le Stratège propose 3 règles de pertinence ; après accord, elles rejoignent learnings.md.", "BOUCLE", PURPLE)]
b = ""
for i, (t, d, g, c) in enumerate(ST):
    b += f'<div class="st7" style="top:{272 + i * 148}px;height:136px;border-left:8px solid {c}"><div class="num" style="background:{c}">{i + 1}</div><div class="t"><b>{t}</b><i>{d}</i></div><span class="tg2" style="background:{c}">{g}</span></div>'
info_page("Le processus", "7 étapes, 2 décisions", b, "info-process.html", "Système IA : description du processus")

# ---- page 5 : livrables
LV = [("Brief hebdo", "1 page : 5 signaux clés par concurrent, avec leurs sources", "notion", "Notion · base Briefs"),
      ("Alertes", "changement de prix ou d’offre, annonce forte, tout de suite", "notion", "Notion · base Signaux"),
      ("Comparatif offres et prix", "mis à jour à chaque changement détecté", "notion", "Notion · base Concurrents"),
      ("Radar communication", "thèmes, fréquence et formats des posts par concurrent", "notion", "Notion · base Concurrents"),
      ("3 actions recommandées", "réagir, ajuster votre offre ou communiquer, à valider", "notion", "Notion · base Briefs"),
      ("Rappels", "revue du lundi, fin des offres concurrentes", "google-agenda", "Agenda · événements"),
      ("Règles de pertinence", "3 règles datées, ajoutées après votre accord (vendredi)", "doc", "Fichier learnings.md")]
b = ""
for i, (t, d, ic, w) in enumerate(LV):
    b += f'<div class="lv" style="top:{272 + i * 112}px"><div class="n">{i + 1}</div><div class="t"><b>{t}</b><i>{d}</i></div><div class="w"><img src="{L[ic]}">{w}</div></div>'
b += '<div class="how" style="top:1068px"><b>Comment les recevoir :</b> chaque lundi, un brief dans la base <b>Briefs</b> de Notion avec ses 3 actions (brouillon → validé) ; signaux, alertes, comparatif et radar se lisent dans <b>Signaux</b> et <b>Concurrents</b> ; les rappels arrivent dans votre Agenda.<br><b>Rien n’est envoyé sans vous :</b> le système lit, résume et propose, vous décidez.</div>'
info_page("Ce que vous recevez", "les livrables et où les trouver", b, "info-livrables.html", "Système IA : les livrables")

# ---- page finale : texte du post (description + hashtags)
CAPTION = [
 ("q", "« Fais-moi une veille sur mes concurrents. Résume ce qu’ils font. »"),
 ("p", "Ça, c’est une requête. Ça donne un résumé, une seule fois. Ce n’est pas un système de veille."),
 ("p", "Un vrai système de veille concurrentielle, c’est :"),
 ("a", "<b>Des sources suivies</b> : sites et offres, newsletters, réseaux sociaux, listés dans une base"),
 ("a", "<b>Des outils connectés</b> : Gmail, Notion, Google Agenda, le web"),
 ("a", "<b>8 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>Un processus avec des décisions</b> : chaque signal est classé, chaque affirmation sourcée, et c’est vous qui décidez"),
 ("a", "<b>Des livrables précis</b> : brief hebdo, alertes, comparatif offres et prix, radar de communication, 3 actions, rappels"),
 ("a", "<b>Une boucle</b> : vos retours utile ou inutile règlent la pertinence chaque semaine"),
 ("p", "L’objectif : savoir ce que font vos concurrents sans y passer vos lundis, avec des sources et sans rien inventer. Rien n’est envoyé sans vous."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le tuto détaillé ? Commentez « SYSTÈME IA »."),
]
HASH = ["#VeilleConcurrentielle", "#IA", "#ClaudeCode", "#AgentsIA", "#Marketing"]
cap = '<div class="cap">' + "".join(f'<p class="{k}">{t}</p>' if k != "a" else f'<p class="arrow">→ {t}</p>' for k, t in CAPTION) + '</div>'
cap += '<div class="hashes" style="top:1224px">' + "".join(f"<span>{h}</span>" for h in HASH) + '</div>'
info_page("Le texte du post", "description et hashtags", cap, "info-texte-post.html", "Système IA : texte du post et hashtags")
plain = "\n\n".join(re.sub(r"<[^>]+>", "", t) if k != "a" else "→ " + re.sub(r"<[^>]+>", "", t) for k, t in CAPTION)
(here / "texte-du-post.md").write_text("# Texte du post LinkedIn : veille concurrentielle (à publier avec le carrousel)\n\n" + plain + "\n\n" + " ".join(HASH) + "\n", encoding="utf-8")
print("info pages ok")
