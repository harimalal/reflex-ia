#!/usr/bin/env python3
"""Use case « Système IA / Consultant » : 3 slides 4:5 (schéma métro + 2 slides de prompt à copier-coller).
Usage : python3 build-usecase.py  → schema.html, prompt-1.html, prompt-2.html ; rendu : node render.cjs <html> <png> (Playwright, 2160×2700)."""
import base64, pathlib
here = pathlib.Path(__file__).parent
def logo(n): return "data:image/png;base64," + base64.b64encode((here / "logos" / f"{n}.png").read_bytes()).decode()
L = {n: logo(n) for n in ("gmail", "notion", "google-agenda", "claude")}
L["web"] = "data:image/svg+xml;base64," + base64.b64encode(b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" fill="none" stroke="#0B1433" stroke-width="3" stroke-linecap="round"><circle cx="22" cy="22" r="18"/><ellipse cx="22" cy="22" rx="8" ry="18"/><path d="M4 22h36M7 12h30M7 32h30"/></svg>').decode()
BLUE, GREEN, PURPLE, NAVY, GREY = "#2F6FED", "#12A56B", "#8B5CF6", "#0B1433", "#5B6285"
CHK = '<svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#18C27A"/><path d="M8 14.5l4 4 8-9" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
CRS = '<svg width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="14" r="14" fill="#E5384D"/><path d="M9 9l10 10M19 9L9 19" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>'
BASE_CSS = f'''*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:{NAVY};background:linear-gradient(160deg,#F1ECFF 0%,#E3E4FF 55%,#EEF2FF 100%)}}
.bg{{position:absolute;border-radius:50%;background:rgba(255,255,255,.35)}}
.badge{{position:absolute;left:50%;transform:translateX(-50%);top:36px;height:48px;padding:0 24px;border-radius:30px;background:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;gap:7px;box-shadow:0 4px 14px rgba(11,20,51,.1)}}.badge i{{width:11px;height:11px;border-radius:50%;background:#FF3B4E}}
h1{{position:absolute;left:60px;width:960px;text-align:center;font-weight:900;white-space:nowrap;color:#000}}h1 span{{background:#FFD93B;border-radius:22px;padding:0 18px}}
.sub{{position:absolute;left:60px;width:960px;text-align:center;white-space:nowrap;font-weight:800;color:{NAVY}}}
img{{position:absolute}}'''
BG = '<div class="bg" style="width:420px;height:420px;right:-120px;top:-150px"></div><div class="bg" style="width:300px;height:300px;right:-60px;top:70px"></div><div class="badge">REFLEX<i></i>IA</div>'

# ------------------------------------------------------------------ SLIDE 1 : carte de métro en boucle (qui alimente quoi)
RX0, RX1, RY0, RY1 = 150, 930, 415, 850
RM, CX = (RY0 + RY1) // 2, (RX0 + RX1) // 2
svg, html = [], []
def seg(x1, y1, x2, y2, col): svg.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="14" stroke-linecap="round"/>')
seg(RX0, RY0, RX1, RY0, BLUE); seg(RX1, RY0, RX1, RY1, GREEN); seg(RX1, RY1, RX0, RY1, NAVY); seg(RX0, RY1, RX0, RY0, PURPLE)
def chev(x, y, d):  # petit triangle blanc : sens de circulation
    pts = {"r": f"{x-6},{y-8} {x+8},{y} {x-6},{y+8}", "l": f"{x+6},{y-8} {x-8},{y} {x+6},{y+8}", "d": f"{x-8},{y-6} {x+8},{y-6} {x},{y+8}", "u": f"{x-8},{y+6} {x+8},{y+6} {x},{y-8}"}[d]
    svg.append(f'<polygon points="{pts}" fill="#fff"/>')
chev(830, RY0, "r"); chev(RX1, 500, "d"); chev(470, RY1, "l"); chev(RX0, 690, "u")
def st(x, y, r, col, sw=8): svg.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{col}" stroke-width="{sw}"/>')
def img(x, y, n, s): html.append(f'<img src="{L[n]}" style="left:{x - s // 2}px;top:{y - s // 2}px;width:{s}px;height:{s}px">')
def lab(x, y, name, sub="", where="below", w=110):
    align = "center"; left = x - w // 2
    if where == "below": pos = f"top:{y + 44}px"
    elif where == "above": pos = f"bottom:{1350 - (y - 44)}px"
    elif where == "right": pos, left, align = f"top:{y - 14}px", x + 30, "left"
    else: pos, left, align = f"top:{y - 14}px", x - 30 - w, "right"
    html.append(f'<div class="lab" style="left:{left}px;width:{w}px;{pos};text-align:{align}"><b>{name}</b>' + (f'<i>{sub}</i>' if sub else '') + '</div>')
def pill(x, y, text, col): html.append(f'<div class="pill" style="left:{x}px;top:{y - 15}px;background:{col}">{text}</div>')
def interchange(x, y, n, num, title, sub, where):
    svg.append(f'<circle cx="{x}" cy="{y}" r="36" fill="#fff" stroke="{NAVY}" stroke-width="9"/>')
    img(x, y, n, 40); html.append(f'<div class="num" style="left:{x + 30}px;top:{y - 48}px">{num}</div>')
    lab(x, y + (6 if where == "below" else -6), title, sub, where, w=120)
interchange(RX1, RY0, "notion", 1, "Idées", "base Notion", "above"); interchange(RX1, RY1, "notion", 2, "Posts", "base Notion", "below")
interchange(RX0, RY1, "notion", 3, "Métriques", "saisies par vous", "below"); interchange(RX0, RY0, "claude", 4, "Règles", "learnings.md", "above")
st(300, RY0, 35, BLUE); img(300, RY0, "gmail", 44); lab(300, RY0, "Gmail", where="above", w=90)
st(410, RY0, 35, BLUE); img(410, RY0, "web", 40); lab(410, RY0, "Web", where="above", w=90)
st(700, RY0, 15, BLUE, 7); lab(700, RY0, "Trier et noter", where="above", w=110)
st(RX1, 575, 15, GREEN, 7); lab(RX1, 575, "Choisir l’angle", where="left", w=130)
st(RX1, 725, 15, GREEN, 7); lab(RX1, 725, "Écrire le post", where="left", w=130)
svg.append(f'<circle cx="800" cy="{RY1}" r="30" fill="#fff" stroke="{NAVY}" stroke-width="8"/><circle cx="800" cy="{RY1 - 7}" r="7" fill="{NAVY}"/><path d="M788 {RY1 + 14}c1-9 6-13 12-13s11 4 12 13z" fill="{NAVY}"/>')
lab(800, RY1, "Vous validez", where="below", w=110)
st(680, RY1, 35, NAVY); img(680, RY1, "google-agenda", 44); lab(680, RY1, "Agenda", "rappel", where="below", w=90)
st(560, RY1, 15, NAVY, 7); lab(560, RY1, "Vous publiez", "sur LinkedIn", where="below", w=110)
st(RX0, 745, 15, PURPLE, 7); lab(RX0, 745, "Comparer les posts", where="right", w=130)
st(RX0, 545, 15, PURPLE, 7); lab(RX0, 545, "Tirer les règles", where="right", w=130)
pill(CX - 75, RY0, "Veille · Haiku", BLUE); pill(RX1 - 95, RM, "Rédaction · Sonnet", GREEN)
pill(RX0 - 78, RM, "Analyse · Opus", PURPLE); pill(360, RY1, "Vous", NAVY)
HX0, HX1, HY0, HY1 = 385, 695, 557, 707
html.append(f'<div class="hub" style="left:{HX0}px;top:{HY0}px;width:{HX1 - HX0}px;height:{HY1 - HY0}px"><div class="hh"><img src="{L["claude"]}"><div><b>Claude Code</b><i>chef d’orchestre</i></div></div><div class="hc"><span>Ma voix</span><span>Ma ligne</span><span>Règles apprises</span><span>Garde-fous</span></div></div>')
def arrow(x1, y1, x2, y2, col, dash="6 8", w=4):
    import math
    a = math.atan2(y2 - y1, x2 - x1); hx, hy = x2 - 12 * math.cos(a), y2 - 12 * math.sin(a)
    px, py = -math.sin(a) * 8, math.cos(a) * 8
    svg.append(f'<line x1="{x1}" y1="{y1}" x2="{hx:.1f}" y2="{hy:.1f}" stroke="{col}" stroke-width="{w}" stroke-dasharray="{dash}" stroke-linecap="round"/><polygon points="{x2},{y2} {hx + px:.1f},{hy + py:.1f} {hx - px:.1f},{hy - py:.1f}" fill="{col}"/>')
arrow(CX, HY0, CX, RY0 + 22, NAVY); arrow(HX1, RM, RX1 - 98, RM, NAVY); arrow(HX0, RM, RX0 + 82, RM, NAVY)
arrow(RX0 + 28, RY0 + 26, HX0 + 4, HY0 + 22, PURPLE, "3 8", 5)
html.append(f'<div class="fl" style="left:{CX + 12}px;top:{RY0 + 40}px">voix + règles</div><div class="fl" style="left:{HX1 + 10}px;top:{RM - 28}px">voix + règles</div><div class="fl" style="left:{RX0 + 92}px;top:{RM - 28}px">voix + règles</div><div class="fl" style="left:{RX0 + 140}px;top:{RY0 + 69}px;color:{PURPLE}">règles apprises</div>')
def row(n, t, d, c=NAVY): return f'<div class="r"><img src="{L[n]}"><div><b>{t}</b><i>{d}</i></div></div>' if n else f'<div class="r"><span class="dot" style="border-color:{c}"></span><div><b>{t}</b><i>{d}</i></div></div>'
cols = [("OUTILS", "tous gratuits", [("gmail", "Gmail", "newsletters de veille"), ("web", "Web", "recherche intégrée"), ("notion", "Notion", "idées, posts, métriques"), ("google-agenda", "Agenda", "rappels de publication")]),
        ("AGENTS", "1 modèle chacun", [("claude", "Claude Code", "orchestre, garde votre voix"), (None, "Veille · Haiku", "collecte et trie vite", BLUE), (None, "Rédaction · Sonnet", "écrit dans votre voix", GREEN), (None, "Analyse · Opus", "tire les règles", PURPLE)]),
        ("BOUCLE", "qui alimente quoi", [(None, "Veille → Idées", "sujets triés", BLUE), (None, "Idées → Rédaction", "3 posts à valider", GREEN), (None, "Métriques → Analyse", "ce qui a marché", PURPLE), (None, "Règles → Claude Code", "relues par tous", NAVY)])]
for i, (t, c, rows) in enumerate(cols):
    html.append(f'<div class="card" style="left:{60 + i * 330}px"><div class="h"><b>{t}</b><i>{c}</i></div>' + "".join(row(*r) for r in rows) + '</div>')
ICPS = ["Consultant", "Coach", "Formateur", "Freelance", "Dirigeant de TPE", "Expert indépendant"]
icp_html = '<div class="icps"><span class="for">POUR</span>' + "".join(f'<span class="icp">{x}</span>' for x in ICPS) + '</div>'
SCHEMA_CSS = f""".chip{{height:40px;padding:0 18px;border-radius:20px;font-size:19px;display:flex;align-items:center;gap:9px;font-weight:700}}.chip svg{{flex:none}}.row{{position:absolute;left:60px;width:960px;display:flex;gap:14px;justify-content:center}}
.uc{{position:absolute;left:50%;transform:translateX(-50%);top:200px;height:46px;padding:0 26px;border-radius:23px;background:#fff;font-size:24px;font-weight:800;display:flex;align-items:center;white-space:nowrap;box-shadow:0 4px 14px rgba(11,20,51,.08)}}
.pill{{position:absolute;height:30px;padding:0 14px;border-radius:15px;color:#fff;font-weight:800;font-size:16px;display:flex;align-items:center;white-space:nowrap;box-shadow:0 0 0 4px #EDEBFF}}
.lab{{position:absolute;line-height:1.12;font-size:16px}}.lab b{{display:block;font-weight:800}}.lab i{{display:block;font-style:normal;font-size:13px;color:{GREY};margin-top:2px}}
.num{{position:absolute;width:24px;height:24px;border-radius:50%;background:{NAVY};color:#fff;font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;border:3px solid #fff;margin-left:-12px}}
.hub{{position:absolute;background:#fff;border:5px solid {NAVY};border-radius:30px;box-shadow:0 10px 30px rgba(11,20,51,.15);padding:12px 16px}}.hh{{display:flex;align-items:center;gap:12px}}.hh img{{position:static;width:50px;height:50px}}.hh b{{display:block;font-size:24px;font-weight:900}}.hh i{{display:block;font-style:normal;font-size:15px;color:{GREY}}}
.hc{{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}}.hc span{{background:#EEF0FB;border-radius:14px;padding:4px 11px;font-weight:700;font-size:14.5px}}
.fl{{position:absolute;font-size:14px;font-style:italic;font-weight:600;color:#3B4270;white-space:nowrap}}
.card{{position:absolute;top:962px;width:300px;height:236px;background:#fff;border-radius:24px;padding:11px 16px;box-shadow:0 8px 24px rgba(11,20,51,.1)}}
.card .h{{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}}.card .h b{{font-size:14px;font-weight:900;letter-spacing:1px;background:{NAVY};color:#fff;padding:4px 12px;border-radius:12px}}.card .h i{{font-style:normal;font-size:14px;color:{GREY}}}
.card .r{{display:flex;align-items:center;gap:10px;height:44px}}.card .r img{{position:static;width:30px;height:30px;flex:none}}.card .dot{{width:30px;height:30px;flex:none;border-radius:50%;background:#fff;border:7px solid {NAVY}}}.card .r b{{display:block;font-size:16px;font-weight:800;line-height:1.1}}.card .r i{{display:block;font-style:normal;font-size:13.5px;color:{GREY};margin-top:1px;line-height:1.1}}
.icps{{position:absolute;left:0;width:1080px;top:1228px;display:flex;justify-content:center;align-items:center;gap:10px}}.icps .for{{font-size:14px;font-weight:900;letter-spacing:1.5px;color:{GREY};margin-right:4px}}.icps .icp{{background:#fff;border-radius:20px;padding:9px 16px;font-size:17px;font-weight:700;box-shadow:0 3px 10px rgba(11,20,51,.07);white-space:nowrap}}
svg.map{{position:absolute;left:0;top:0}}"""
schema = f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA : veille et posts LinkedIn, schéma workflow</title><style>{BASE_CSS}{SCHEMA_CSS}
h1{{top:88px;font-size:100px;line-height:1.02;letter-spacing:-3px}}</style>
{BG}<h1>Système IA</h1><div class="uc">Veille et posts LinkedIn, en boucle</div>
<div class="row" style="top:262px"><div class="chip" style="background:#9FE3BF">{CHK}3 posts prêts à valider chaque semaine</div><div class="chip" style="background:#FFC9C4">{CRS}pas d’idées, pas le temps d’écrire</div></div>
<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>{''.join(html)}{icp_html}</html>"""
(here / "schema.html").write_text(schema, encoding="utf-8")

# ------------------------------------------------------------------ SLIDES 2 et 3 : prompt à copier-coller
def sec(name, col): return f'<b style="color:{col}">{name}</b>'
C_OUT, C_NOT, C_HAR, C_AGE, C_LOOP, C_TEST = "#8DB8FF", "#C4B5FD", "#FFD93B", "#5EE6A0", "#D8B4FE", "#FFB066"
PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de consultant solo : de la veille au post LinkedIn, en boucle. Avance étape par étape et demande ma validation avant d’écrire quoi que ce soit.</p>
<p>{sec("ÉTAPE 1 · OUTILS GRATUITS", C_OUT)}<br>Avec /mcp, vérifie ce qui est connecté : Gmail, Google Agenda, Notion. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Si Gmail n’apparaît pas, dis-le-moi et propose une alternative. Pour la veille, utilise la recherche web intégrée. Teste chaque connexion : lis 3 mails du label « veille », une page Notion et mes événements de la semaine.</p>
<p>{sec("ÉTAPE 2 · NOTION", C_NOT)}<br>Crée 3 bases :<br>• Idées : sujet, source, note sur 5 (sert à classer)<br>• Posts : titre, texte, statut (liste de choix : brouillon, validé, publié), date<br>• Métriques : post, vues, réactions, commentaires (je les remplis moi-même)</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C_HAR)}<br>Pose-moi 6 questions : mon métier, ma cible, mon ton, mes 3 sujets, mes 3 sujets interdits, ma fréquence de publication. Puis écris CLAUDE.md (voix, ligne éditoriale, garde-fous : aucun chiffre inventé, rien n’est publié sans ma validation) et un learnings.md vide pour les règles apprises. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · AGENTS", C_AGE)} (un fichier chacun dans .claude/agents/)<br>• veille (model: haiku) : lit mes newsletters Gmail du label « veille » et le web, note chaque idée dans Idées avec sa source et une note sur 5.<br>• redaction (model: sonnet) : prend les 3 meilleures idées, écrit 3 posts (accroche, 8 lignes max, question finale) selon CLAUDE.md et learnings.md, les range dans Posts en brouillon.<br>• analyse (model: opus) : lit Métriques, compare les posts, me propose 3 règles datées ; après mon accord, les ajoute à learnings.md.<br>Dans l’en-tête de chaque fichier, renseigne name, description, tools (uniquement les outils utiles) et model.</p>
<p>{sec("ÉTAPE 5 · BOUCLE", C_LOOP)}<br>Lundi : veille → rédaction → je valide → rappel de publication dans Google Agenda. Vendredi : analyse met à jour learnings.md. Propose-moi comment planifier ces deux passages (/loop ou tâche planifiée). Aucune publication automatique : je publie moi-même.</p>
<p>{sec("ÉTAPE 6 · TEST", C_TEST)}<br>Fais un premier tour à blanc, montre-moi chaque livrable et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer ni publier sans moi. Termine par la liste de ce qui reste à régler.</p>'''
CTA_SVG = f'<svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 10h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30L16 58V46H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="{NAVY}"/><circle cx="20" cy="28" r="3.6" fill="#FFD93B"/><circle cx="32" cy="28" r="3.6" fill="#FFD93B"/><circle cx="44" cy="28" r="3.6" fill="#FFD93B"/></svg>'
CTA_SVG_S = CTA_SVG.replace('width="64" height="64"', 'width="34" height="34"')
def prompt_page(body, sub, term_h, cta, num):
    return f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA Consultant — prompt {num}/2</title><style>{BASE_CSS}
h1{{top:108px;font-size:76px;line-height:1.1;letter-spacing:-2px}}.sub{{top:280px;font-size:32px;letter-spacing:-.4px}}
.term{{position:absolute;left:60px;top:344px;width:960px;height:{term_h}px;background:{NAVY};border-radius:34px;box-shadow:0 18px 44px rgba(11,20,51,.28);padding:0 40px}}
.bar{{height:68px;display:flex;align-items:center;gap:10px;color:#fff}}.bar .d{{width:14px;height:14px;border-radius:50%}}.bar img{{position:static;width:30px;height:30px;margin-left:14px}}.bar b{{font-size:20px;font-weight:800;margin-left:2px}}.bar .cp{{margin-left:auto;font-size:17px;font-weight:700;background:rgba(255,255,255,.14);padding:7px 16px;border-radius:14px}}
.code{{font-family:"JetBrains Mono","DejaVu Sans Mono",monospace;color:#EEF0FB;font-size:23px;line-height:1.42;font-weight:500}}.code p{{margin-bottom:13px}}.code b{{font-weight:800}}.code em{{font-style:normal;color:#8A92B8;margin-right:6px}}.code code{{font-family:inherit;background:rgba(255,255,255,.12);border-radius:6px;padding:1px 6px;color:#fff}}
.cta{{position:absolute;left:50%;top:{344 + term_h - 4}px;margin-left:-230px;width:460px;padding:20px 24px 18px;border-radius:12px;background:#FFD93B;text-align:center;transform:rotate(-3deg);box-shadow:0 14px 26px rgba(11,20,51,.28),0 2px 0 rgba(255,255,255,.5) inset}}
.cta .t{{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:900;font-size:30px;letter-spacing:-.6px;white-space:nowrap}}.cta .s{{font-size:20px;font-weight:700;margin-top:4px}}
.tape{{position:absolute;top:-16px;width:96px;height:32px;background:rgba(236,226,196,.82);box-shadow:0 2px 6px rgba(11,20,51,.18);border-left:2px dotted rgba(11,20,51,.12);border-right:2px dotted rgba(11,20,51,.12)}}</style>
{BG}<h1>Collez ce prompt<br>dans <span>Claude Code</span></h1><div class="sub">{sub}</div>
<div class="term"><div class="bar"><i class="d" style="background:#FF5F57"></i><i class="d" style="background:#FEBC2E"></i><i class="d" style="background:#28C840"></i><img src="{L["claude"]}"><b>Claude Code</b><span class="cp">Copier · {num}/2</span></div><div class="code">{body}</div></div>
{('<div class="cta"><i class="tape" style="left:-34px;transform:rotate(-38deg)"></i><i class="tape" style="right:-34px;transform:rotate(38deg)"></i><div class="t">' + CTA_SVG_S + 'Commentez « SYSTÈME IA »</div><div class="s">pour recevoir le tuto détaillé</div></div>') if cta else ''}
<script>const c=document.querySelector('.code'),t=document.querySelector('.term');let f=23;while(c.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom-30&&f>14){{f-=.5;c.style.fontSize=f+'px'}}document.title+=' f='+f</script></html>'''
(here / "prompt-1.html").write_text(prompt_page(PART1, "1/2 · outils, Notion et harnais", 946, False, 1), encoding="utf-8")
(here / "prompt-2.html").write_text(prompt_page(PART2, "2/2 · agents, boucle et test", 830, True, 2), encoding="utf-8")
print("ok")
