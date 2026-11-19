import pathlib, re
d = pathlib.Path(__file__).parent.parent
bs = d / "build-subvention.py"; src = bs.read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]
src = cut(src, 'L["db"] = "data:image/svg+xml;base64,"', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
src = cut(src, 'role(296, 402, "Données", "d’entrée"); role(454, 1026', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["Association", "Fondation", "ONG", "Collectif", "Porteur de projet"]\n', src, count=1)
rep = [
 ("<title>Lancement de produit : un compte à rebours, schéma de flux</title>", "<title>Dossier de subvention : vérifié avant dépôt, schéma de flux</title>"),
 ('<h1><span class="hl">Lancement de produit :</span><br><span class="st">un compte à rebours, 4 contrôles</span></h1>', '<h1><span class="hl">Dossier de subvention :</span><br><span class="st">vérifié avant d’être déposé</span></h1>'),
 ("prêt le jour J, vérifié", "dossier complet, conforme"),
 ("page, mails, posts incohérents", "critère oublié, pièce manquante"),
 ("Système IA lancement de produit (3 parties)", "Système IA dossier de subvention (3 parties)"),
 ("# Texte du post LinkedIn : lancement de produit (à publier avec le carrousel)", "# Texte du post LinkedIn : dossier de subvention (à publier avec le carrousel)"),
 ("Lancement de produit : le détail de chaque section", "Dossier de subvention : le détail de chaque section"),
 ("Lancement de produit : le prompt à coller dans Claude Code", "Dossier de subvention : le prompt à coller dans Claude Code"),
 ("Lancement de produit : recevez le système IA complet", "Dossier de subvention : recevez le système IA complet"),
 ("Lancement de produit : votre poste de pilotage", "Dossier de subvention : votre poste de pilotage"),
 ('Système IA — lancement de produit', 'Système IA — dossier de subvention'),
]
for a, b in rep:
    assert a in src, a
    src = src.replace(a, b)
src = cut(src, "PART1 = f'''", "CTA_SVG = f'", rd("C_parts.txt"))
src = cut(src, "CAPTION = [", "cap = '<div class=\"cap\">'", rd("D_caption.txt"))
src = cut(src, "e1 = en(EY[0]", "detail = f'''", rd("E_encarts.txt"))
src = cut(src, "PROMPT_ALL = f'''", "PROMPT_CSS = \"\"\"", rd("F_promptall.txt"))
i = src.index("# ============================================================ SLIDE OUTPUT VISUEL"); k = src.rindex('print("nouveau format ok")')
src = src[:i] + rd("H_pilotage.txt") + "\n" + src[k:]
bs.write_text(src, encoding="utf-8"); print("patch ok")
