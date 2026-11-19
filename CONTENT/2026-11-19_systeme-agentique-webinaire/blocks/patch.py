import pathlib, re
d = pathlib.Path(__file__).parent.parent
bs = d / "build-webinaire.py"; src = bs.read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]
src = cut(src, 'L["db"] = "data:image/svg+xml;base64,"', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(476, 1054', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["Formateur", "Coach", "Consultant", "Organisme de formation", "Créateur de contenu"]\n', src, count=1)
rep = [
 ("<title>Pilotage d’agence : tous les projets en un coup d’œil, schéma de flux</title>", "<title>Webinaire : avant, pendant, après, schéma de flux</title>"),
 ('<h1><span class="hl">Pilotage d’agence :</span><br><span class="st">tous les projets en un coup d’œil</span></h1>', '<h1><span class="hl">Webinaire :</span><br><span class="st">avant, pendant, après, rien d’oublié</span></h1>'),
 ("tous les projets sous contrôle", "chaque étape suivie"),
 ("retards cachés, clients sans nouvelles", "rappels oubliés, absents ignorés"),
 ("Système IA pilotage d’agence (3 parties)", "Système IA webinaire (3 parties)"),
 ("# Texte du post LinkedIn : pilotage de projet en agence (à publier avec le carrousel)", "# Texte du post LinkedIn : webinaire de A à Z (à publier avec le carrousel)"),
 ("Pilotage d’agence : le détail de chaque section", "Webinaire : le détail de chaque section"),
 ("Pilotage d’agence : le prompt à coller dans Claude Code", "Webinaire : le prompt à coller dans Claude Code"),
 ("Pilotage d’agence : recevez le système IA complet", "Webinaire : recevez le système IA complet"),
 ('Système IA — pilotage d’agence', 'Système IA — webinaire'),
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
bs.write_text(src, encoding="utf-8")
print("patch ok")
