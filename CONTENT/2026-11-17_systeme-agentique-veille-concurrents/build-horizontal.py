#!/usr/bin/env python3
"""Variante « horizontale » du schéma Veille concurrentielle : entrées (gauche) → Claude Code et agents autour d'une mémoire partagée Notion (centre) → sorties (droite),
avec harnais, boucle de correction et boucle d'apprentissage. Réutilise l'en-tête, les styles et les helpers de build-veille.py. Sortie : schema-horizontal.html."""
src = open(__file__.replace("build-horizontal.py", "build-veille.py"), encoding="utf-8").read()
exec(src.split("# ============================================================ SLIDE 1")[0])
exec(src.split("# ============================================================ SLIDE 1 : schéma de flux")[1].split("CTR = (210, 540, 870)")[0])

# ---------------------------------------------------------------- mise en page
tagpill(18, 296, "1 · ENTRÉES")
html.append(f'<div class="ctab green" style="left:738px;top:296px">3 · SORTIES <span>livrées chaque lundi</span></div>')
CX0, CX1, CY0, CY1 = 150, 708, 318, 1056
html_bg.append(f'<div class="ct" style="left:{CX0}px;top:{CY0}px;width:{CX1 - CX0}px;height:{CY1 - CY0}px"></div>')
html.append(f'<div class="ctab" style="left:{CX0 + 24}px;top:{CY0 - 17}px"><img src="{L["claude"]}">2 · CLAUDE CODE <span>orchestre les agents</span></div>')
smalllab(340, 762, "mémoire partagée<br>(base Notion)", NAVY)
smalllab(170, 440, "chaque lundi : les 3 collecteurs<br>lisent en parallèle", BLUE)

ROWS = [340, 472, 604, 736, 868]          # lignes des agents (h 90)
AX, AW, AH = 505, 190, 90
# entrées + collecteurs (lignes 472, 572, 672)
inputs = [("Sites et offres", "tarifs, offres, blog", "web"), ("Newsletters", "label Gmail", "gmail"), ("Réseaux sociaux", "posts déposés", "link")]
colls = [("Collecteur sites", "repère ce qui a changé"), ("Collecteur mails", "extrait offres, promos"), ("Collecteur réseaux", "thèmes, fréquence")]
for i, ((t, s, ic), (ct, cs)) in enumerate(zip(inputs, colls)):
    y = 472 + i * 100
    card(14, y, 126, 84, t, s, BLUE, icons=(ic,), cls="sm")
    card(166, y, 142, 84, ct, cs, BLUE, model="haiku", cls="sm")
    path_arrow([(140, y + 42), (166, y + 42)], BLUE); path_arrow([(308, y + 42), (338, y + 42)], BLUE)
# mémoire partagée
card(338, 340, 132, 84, "Concurrents", "offres, prix, thèmes", NAVY, icons=("notion",), cls="sm")
card(338, 472, 132, 284, "Signaux", "concurrent · type · source · date · importance", NAVY, icons=("notion",), cls="sm mem")
# agents
AGT = [("Analyste", "sonnet", AMBER, "classe chaque signal, met à jour offres et prix"), ("Stratège", "opus", PURPLE, "propose 3 actions chaque lundi"),
       ("Rédacteur", "sonnet", GREEN, "écrit le brief hebdo et les alertes"), ("Relecteur", "sonnet", ORANGE, "vérifie source et date de chaque affirmation"),
       ("Planificateur", "haiku", NAVY, "crée les rappels Agenda après votre accord")]
for (t, m, c, s), y in zip(AGT, ROWS): card(AX, y, AW, AH, t, s, c, model=m)
# lectures / écritures avec la mémoire
path_arrow([(AX, 372), (470, 372)], AMBER)                        # Analyste écrit dans Concurrents
path_arrow([(470, 478), (AX + 6, 428)], NAVY, "6 5", 3)            # Analyste lit Signaux
path_arrow([(470, 500), (AX, 500)], NAVY, "6 5", 3)                # Stratège lit Signaux
path_arrow([(470, 640), (AX, 640)], NAVY, "6 5", 3)                # Rédacteur lit Signaux
# chaîne entre agents
mid = AX + AW // 2
for a, b in [(430, 472), (562, 604), (694, 736)]: path_arrow([(mid, a), (mid, b)], NAVY)
path_arrow([(mid, 826), (mid, 830)], NAVY, head=False); path_arrow([(mid, 864), (mid, 868)], NAVY, head=False)
svg.append(f'<polygon points="{mid},830 {mid + 17},847 {mid},864 {mid - 17},847" fill="#FFF3CC" stroke="{AMBER}" stroke-width="3.5" stroke-linejoin="round"/>')
html.append(f'<div class="sl" style="left:{AX}px;top:835px;width:{mid - 24 - AX}px;text-align:right;color:{NAVY}">sourcé,<br>validé ?</div>')
# boucle de correction (non)
path_arrow([(mid + 17, 847), (704, 847), (704, 684), (AX + AW, 684)], ORANGE, "7 7", 4)
html.append(f'<div class="sl" style="left:716px;top:770px;color:{ORANGE};line-height:1.25">non : retour<br>au rédacteur<br>(2 tours max)</div>')
smalllab(mid + 26, 826, "oui", NAVY)
# harnais (barre) et rail vers les agents
card(166, 806, 304, 176, "Harnais", "voix · critères de signal fort · garde-fous · règles apprises", PURPLE, cls="har tall")
smalllab(180, 940, "lu par tous les agents", PURPLE)
RX = 484
path_arrow([(470, 894), (RX, 894)], PURPLE, "3 5", 3, head=False)
svg.append(f'<line x1="{RX}" y1="894" x2="{RX}" y2="350" stroke="{PURPLE}" stroke-width="4" stroke-dasharray="4 7" stroke-linecap="round"/>')
for y in ROWS: path_arrow([(RX, y + 66), (AX, y + 66)], PURPLE, "3 5", 3)
# sorties (colonne de droite)
OXC, OW = 736, 314
outs = [(340, 44, "Comparatif offres et prix", "Notion · Concurrents", "notion", GREEN, 362), (386, 44, "Radar communication", "Notion · Concurrents", "notion", GREEN, 408),
        (472, 90, "3 actions à valider", "Notion · Briefs : réagir, ajuster, communiquer", "notion", GREEN, 517), (604, 44, "Brief hebdo", "Notion · Briefs : 5 signaux clés", "notion", GREEN, 624),
        (650, 44, "Alertes immédiates", "Notion · Signaux : prix, offre", "notion", GREEN, 672), (868, 90, "Rappels Agenda", "revue du lundi, fin des offres concurrentes", "google-agenda", GREEN, 913)]
for y, h, t, s, ic, c, ya in outs:
    card(OXC, y, OW, h, t, s, c, icons=(ic,), cls="one")
    path_arrow([(AX + AW, ya), (OXC, ya)], GREEN, w=4)
# boucle d'apprentissage (bas)
BY = 1092
card(872, BY, 178, 58, "Vous décidez", "agir, ignorer, ajuster", NAVY, icons=("user",), cls="sm")
card(646, BY, 200, 58, "Vos retours", "signal utile ou inutile", NAVY, icons=("notion",), cls="sm")
card(404, BY, 216, 58, "Stratège", "règles de pertinence", PURPLE, model="opus", cls="sm")
card(166, BY, 212, 58, "Règles apprises", "learnings.md, après accord", PURPLE, icons=("claude",), cls="sm")
path_arrow([(940, 958), (940, BY)], GREEN, w=5); smalllab(950, 1010, "vous lisez", GREEN)
for a, b in [(872, 846), (646, 620), (404, 378)]: path_arrow([(a, BY + 29), (b, BY + 29)], PURPLE)
path_arrow([(272, BY), (272, 982)], PURPLE, "3 6", 4)
smalllab(404, 1062, "boucle hebdo : vos retours règlent la pertinence", PURPLE)
legend_html = f'<div class="lg"><span style="color:{AMBER}">◆</span> décision <span class="sep"></span><span style="color:{ORANGE}">- - ▶</span> retour pour correction <span class="sep"></span><span style="color:{PURPLE}">· · ▶</span> apprentissage <span class="sep"></span><span style="color:{NAVY}">- - ▶</span> lit la mémoire</div>'

# ---------------------------------------------------------------- assemblage (même habillage que build-veille.py)
tail = "ICPS = [" + src.split("ICPS = [")[1].split("# ============================================================ SLIDES 2 à 4")[0]
EXTRA = "".join(["""
.cd.sm{{padding:0 8px;gap:6px}}.cd.sm .ic{{width:24px;height:24px}}.cd.sm .tx b{{font-size:13.5px;flex-wrap:wrap;white-space:normal;gap:3px}}.cd.sm .tx i{{font-size:11.5px;margin-top:2px}}
.cd.mem{{align-items:flex-start;padding-top:12px}}.cd.one{{padding:0 10px}}.cd.one .tx b{{font-size:15px;white-space:nowrap}}.cd.one .tx i{{font-size:12px;margin-top:1px}}
.cd.har.tall{{padding:0 16px}}.cd.har.tall .tx b{{font-size:20px}}.cd.har.tall .tx i{{font-size:13px;margin-top:6px}}
"""])
tail = tail.replace("h1{{top:90px;", EXTRA + "h1{{top:90px;", 1).replace("schema-v3.html", "schema-horizontal.html").replace("offsetWidth>720","offsetWidth>690").replace("<title>Veille", "<title>Variante horizontale · Veille")
exec(tail)
print("horizontal ok")
