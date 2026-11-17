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

# ------------------------------------------------------------------ SLIDE 1 : schéma métro
YL = [600, 760, 920]
LINES = [("Veille", "Haiku", BLUE, YL[0], "above"), ("Rédaction", "Sonnet", GREEN, YL[1], "above"), ("Analyse", "Opus", PURPLE, YL[2], "below")]
HX0, HX1, VX0, VX1, OX = 290, 490, 905, 1020, 705
TOP, BOT = YL[0] - 72, YL[2] + 72
svg, html = [], []
def st(x, y, r, col, sw=8): svg.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" stroke="{col}" stroke-width="{sw}"/>')
def lab(x, y, name, pos="below", w=100, off=0):
    top = f"top:{y + off}px" if pos == "below" else f"bottom:{1350 - (y - off)}px"
    html.append(f'<div class="lab" style="left:{x - w // 2}px;width:{w}px;{top}"><b>{name}</b></div>')
def img(x, y, n, s): html.append(f'<img src="{L[n]}" style="left:{x - s // 2}px;top:{y - s // 2}px;width:{s}px;height:{s}px">')
for _, _, col, y, _ in LINES: svg.append(f'<line x1="105" y1="{y}" x2="{VX0}" y2="{y}" stroke="{col}" stroke-width="14" stroke-linecap="round"/>')
# boucle (retour vers le harnais)
lx = OX + 88
svg.append(f'<path d="M{lx} {YL[2] + 40} V{BOT + 20} H{(HX0 + HX1) // 2} V{BOT + 6}" stroke="{PURPLE}" stroke-width="5" stroke-dasharray="4 9" stroke-linecap="round" fill="none"/><path d="M{(HX0 + HX1) // 2 - 11} {BOT + 14} L{(HX0 + HX1) // 2} {BOT - 2} L{(HX0 + HX1) // 2 + 11} {BOT + 14} Z" fill="{PURPLE}"/>')
html.append(f'<div class="loop" style="left:{(HX0 + HX1) // 2 + 205}px;top:{BOT + 7}px">↻ boucle chaque semaine : le harnais s’améliore</div>')
html.append(f'<div class="hub" style="left:{HX0}px;top:{TOP}px;width:{HX1 - HX0}px;height:{BOT - TOP}px"></div>')
html.append(f'<div class="val" style="left:{VX0}px;top:{TOP}px;width:{VX1 - VX0}px;height:{BOT - TOP}px"></div>')
for _, _, col, y, _ in LINES:
    for x in (HX0, HX1, VX0): html.append(f'<div class="port" style="left:{x - 11}px;top:{y - 11}px;border-color:{col}"></div>')
tools = {0: [(105, "gmail", "Gmail"), (210, "web", "Web")], 1: [(105, "notion", "Notion")], 2: [(105, "notion", "Notion")]}
for i, (_, _, col, y, pos) in enumerate(LINES):
    for x, n, t in tools[i]:
        st(x, y, 35, col); img(x, y, n, 44 if n != "web" else 40); lab(x, y, t, w=90, off=44)
skills = {0: ["Collecter les sources", "Trier et noter"], 1: ["Choisir l’angle", "Écrire le post"], 2: ["Comparer les posts", "Tirer les règles"]}
for i, (_, _, col, y, pos) in enumerate(LINES):
    for x, t in zip((545, 645), skills[i]): st(x, y, 15, col, 7); lab(x, y, t, pos=pos, w=100, off=28)
outs = {0: ("notion", "Idées classées", "dans Notion"), 1: ("notion", "3 posts à valider", "dans Notion"), 2: ("claude", "Règles mises<br>à jour", "dans le harnais")}
for i, (_, _, col, y, _) in enumerate(LINES):
    n, t, s = outs[i]
    html.append(f'<div class="oc" style="left:{OX}px;top:{y - 38}px;border-color:{col}"><img src="{L[n]}"><div><b>{t}</b><i>{s}</i></div></div>')
for name, model, col, y, _ in LINES: html.append(f'<div class="pill" style="left:68px;top:{y - 80}px;background:{col}">{name} · {model}</div>')
for x, n, t in [(68, "1", "OUTILS"), (HX0, "2", "CLAUDE CODE"), (520, "3", "AGENTS"), (OX, "4", "LIVRABLES"), (VX0 - 6, "5", "VOUS")]:
    html.append(f'<div class="tag" style="left:{x}px"><span class="n">{n}</span>{t}</div>')
html.append(f'<div class="hubin" style="left:{HX0}px;top:{TOP + 16}px;width:{HX1 - HX0}px"><img src="{L["claude"]}" style="width:58px;height:58px"><b>Claude Code</b><i>chef d’orchestre</i><u>HARNAIS</u><span>Ma voix</span><span>Ma ligne éditoriale</span><span>Règles apprises</span><span>Garde-fous</span><u style="margin-top:10px">MODÈLES</u><span>Haiku · Sonnet · Opus</span></div>')
html.append(f'<div class="valin" style="left:{VX0}px;top:{TOP + 20}px;width:{VX1 - VX0}px"><svg width="58" height="58" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#fff" opacity=".14"/><circle cx="32" cy="24" r="10" fill="#fff"/><path d="M12 54c2-12 10-18 20-18s18 6 20 18z" fill="#fff"/></svg><b>Vous validez</b><em>✓</em><i>avant<br>publication</i><s></s><i>puis l’agent planifie :</i><div class="lg"><img src="{L["google-agenda"]}"><img src="{L["notion"]}"></div></div>')
def row(n, t, d, c=NAVY): return f'<div class="r"><img src="{L[n]}"><div><b>{t}</b><i>{d}</i></div></div>' if n else f'<div class="r"><span class="dot" style="border-color:{c};{"background:"+c if c == "#18C27A" else ""}"></span><div><b>{t}</b><i>{d}</i></div></div>'
cols = [("OUTILS", "tous gratuits", [("gmail", "Gmail", "newsletters de veille"), ("web", "Web", "recherche intégrée"), ("notion", "Notion", "idées, posts, métriques"), ("google-agenda", "Agenda", "rappels de publication")]),
        ("AGENTS", "1 modèle chacun", [("claude", "Claude Code", "orchestre et garde votre voix"), (None, "Veille · Haiku", "collecte et trie vite", BLUE), (None, "Rédaction · Sonnet", "écrit dans votre voix", GREEN), (None, "Analyse · Opus", "tire les règles de la semaine", PURPLE)]),
        ("LIVRABLES", "où les trouver", [("notion", "Idées classées", "base Notion « Idées »"), ("notion", "3 posts à valider", "base Notion « Posts »"), ("claude", "Règles mises à jour", "fichier learnings.md"), (None, "Vous validez", "rien n’est publié sans vous", "#18C27A")])]
for i, (t, c, rows) in enumerate(cols):
    html.append(f'<div class="card" style="left:{60 + i * 330}px"><div class="h"><b>{t}</b><i>{c}</i></div>' + "".join(row(*r) for r in rows) + '</div>')
SCHEMA_CSS = f'''.tag{{position:absolute;top:466px;height:32px;padding:0 16px 0 4px;border-radius:16px;background:{NAVY};color:#fff;font-weight:800;font-size:15px;display:flex;align-items:center;gap:9px;letter-spacing:.3px}}.tag .n{{width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:14px}}
.row{{position:absolute;left:60px;width:960px;display:flex;gap:14px;justify-content:center}}.chip{{height:40px;padding:0 18px;border-radius:20px;font-size:19px;display:flex;align-items:center;gap:9px;font-weight:700}}.chip svg{{flex:none}}
.pill{{position:absolute;height:28px;padding:0 14px;border-radius:14px;color:#fff;font-weight:800;font-size:16px;display:flex;align-items:center}}
.lab{{position:absolute;text-align:center;line-height:1.12;font-size:16px}}.lab b{{display:block;font-weight:800}}
.loop{{position:absolute;transform:translateX(-50%);white-space:nowrap;font-size:14px;font-weight:800;color:{PURPLE};background:#fff;border:2px solid {PURPLE};border-radius:14px;padding:3px 12px;top:{BOT + 7}px}}
.hub{{position:absolute;background:#fff;border:5px solid {NAVY};border-radius:44px;box-shadow:0 10px 30px rgba(11,20,51,.15)}}
.hubin{{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center}}.hubin img{{position:static}}.hubin b{{font-size:24px;font-weight:900;margin-top:6px}}.hubin i{{font-style:normal;font-size:15px;color:{GREY};margin-bottom:8px}}.hubin u{{text-decoration:none;font-size:13px;font-weight:800;letter-spacing:1.2px;background:{NAVY};color:#fff;padding:3px 12px;border-radius:12px;margin-bottom:6px}}
.hubin span{{display:block;width:166px;padding:4px 0;margin:3px 0;border-radius:15px;background:#EEF0FB;font-weight:700;font-size:15px}}
.val{{position:absolute;background:{NAVY};border-radius:40px;box-shadow:0 10px 30px rgba(11,20,51,.25)}}
.valin{{position:absolute;display:flex;flex-direction:column;align-items:center;text-align:center;color:#fff}}.valin b{{font-size:22px;font-weight:900;margin-top:10px;line-height:1.1}}.valin em{{font-style:normal;margin-top:12px;width:40px;height:40px;border-radius:50%;background:#18C27A;color:#fff;font-size:24px;display:flex;align-items:center;justify-content:center;font-weight:900}}.valin i{{font-style:normal;font-size:14px;opacity:.85;margin-top:8px;line-height:1.2}}
.valin s{{display:block;width:60px;height:2px;background:rgba(255,255,255,.3);margin:20px 0 10px}}.valin .lg{{display:flex;gap:8px;margin-top:10px}}.valin .lg img{{position:static;width:44px;height:44px;background:#fff;border-radius:12px;padding:5px}}
.port{{position:absolute;width:22px;height:22px;border-radius:50%;background:#fff;border:6px solid}}
.oc{{position:absolute;width:176px;height:76px;background:#fff;border:4px solid;border-radius:18px;display:flex;align-items:center;gap:8px;padding:0 8px;box-shadow:0 6px 16px rgba(11,20,51,.12)}}.oc img{{position:static;width:34px;height:34px;flex:none}}.oc b{{display:block;font-size:15px;font-weight:800;line-height:1.1}}.oc i{{display:block;font-style:normal;font-size:13px;color:{GREY};margin-top:3px}}
.card{{position:absolute;top:{BOT + 54}px;width:300px;height:250px;background:#fff;border-radius:26px;padding:12px 16px;box-shadow:0 8px 24px rgba(11,20,51,.1)}}
.card .h{{display:flex;align-items:baseline;gap:8px;margin-bottom:6px}}.card .h b{{font-size:15px;font-weight:900;letter-spacing:1px;background:{NAVY};color:#fff;padding:4px 12px;border-radius:12px}}.card .h i{{font-style:normal;font-size:14px;color:{GREY}}}
.card .r{{display:flex;align-items:center;gap:10px;height:48px}}.card .r img{{position:static;width:32px;height:32px;flex:none}}.card .dot{{width:32px;height:32px;flex:none;border-radius:50%;background:#fff;border:7px solid {NAVY}}}.card .r b{{display:block;font-size:17px;font-weight:800;line-height:1.1}}.card .r i{{display:block;font-style:normal;font-size:14px;color:{GREY};margin-top:2px;line-height:1.15}}
svg.map{{position:absolute;left:0;top:0}}'''
schema = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA Consultant — schéma workflow</title><style>{BASE_CSS}{SCHEMA_CSS}
h1{{top:118px;font-size:88px;line-height:1.12;letter-spacing:-2.5px}}.sub{{top:322px;font-size:46px;letter-spacing:-1px}}</style>
{BG}<h1><span>Système IA</span><br>Consultant</h1><div class="sub">de la veille au post, en boucle</div>
<div class="row" style="top:396px"><div class="chip" style="background:#9FE3BF">{CHK}3 posts prêts à valider chaque semaine</div><div class="chip" style="background:#FFC9C4">{CRS}pas d’idées, pas le temps d’écrire</div></div>
<svg class="map" width="1080" height="1350" viewBox="0 0 1080 1350">{''.join(svg)}</svg>{''.join(html)}</html>'''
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
def prompt_page(body, sub, term_h, cta, num):
    return f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA Consultant — prompt {num}/2</title><style>{BASE_CSS}
h1{{top:108px;font-size:76px;line-height:1.1;letter-spacing:-2px}}.sub{{top:280px;font-size:32px;letter-spacing:-.4px}}
.term{{position:absolute;left:60px;top:344px;width:960px;height:{term_h}px;background:{NAVY};border-radius:34px;box-shadow:0 18px 44px rgba(11,20,51,.28);padding:0 40px}}
.bar{{height:68px;display:flex;align-items:center;gap:10px;color:#fff}}.bar .d{{width:14px;height:14px;border-radius:50%}}.bar img{{position:static;width:30px;height:30px;margin-left:14px}}.bar b{{font-size:20px;font-weight:800;margin-left:2px}}.bar .cp{{margin-left:auto;font-size:17px;font-weight:700;background:rgba(255,255,255,.14);padding:7px 16px;border-radius:14px}}
.code{{font-family:"JetBrains Mono","DejaVu Sans Mono",monospace;color:#EEF0FB;font-size:22px;line-height:1.42;font-weight:500}}.code p{{margin-bottom:13px}}.code b{{font-weight:800}}.code em{{font-style:normal;color:#8A92B8;margin-right:6px}}.code code{{font-family:inherit;background:rgba(255,255,255,.12);border-radius:6px;padding:1px 6px;color:#fff}}
.cta{{position:absolute;left:60px;top:{344 + term_h + 28}px;width:960px;height:{1290 - (344 + term_h + 28)}px;border-radius:38px;background:#FFD93B;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 12px 30px rgba(11,20,51,.16)}}
.cta .t{{display:flex;align-items:center;gap:18px;font-weight:900;font-size:58px;letter-spacing:-1.2px}}.cta .s{{font-size:32px;font-weight:700;margin-top:10px}}</style>
{BG}<h1>Collez ce prompt<br>dans <span>Claude Code</span></h1><div class="sub">{sub}</div>
<div class="term"><div class="bar"><i class="d" style="background:#FF5F57"></i><i class="d" style="background:#FEBC2E"></i><i class="d" style="background:#28C840"></i><img src="{L["claude"]}"><b>Claude Code</b><span class="cp">Copier · {num}/2</span></div><div class="code">{body}</div></div>
{('<div class="cta"><div class="t">' + CTA_SVG + 'Commentez « SYSTÈME IA »</div><div class="s">pour recevoir le tuto détaillé</div></div>') if cta else ''}
<script>const c=document.querySelector('.code'),t=document.querySelector('.term');let f=22;while(c.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom-30&&f>14){{f-=.5;c.style.fontSize=f+'px'}}document.title+=' f='+f</script></html>'''
(here / "prompt-1.html").write_text(prompt_page(PART1, "1/2 · outils, Notion et harnais", 946, False, 1), encoding="utf-8")
(here / "prompt-2.html").write_text(prompt_page(PART2, "2/2 · agents, boucle et test", 690, True, 2), encoding="utf-8")
print("ok")
