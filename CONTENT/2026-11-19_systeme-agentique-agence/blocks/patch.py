import pathlib, re
d = pathlib.Path(__file__).parent.parent
bs = d / "build-agence.py"; src = bs.read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]
src = cut(src, 'L["db"] = "data:image/svg+xml;base64,"', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(476, 1046', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["Agence web", "Agence de com", "Studio créatif", "Cabinet de conseil", "Équipe projet"]\n', src, count=1)
rep = [
 ("<title>Article SEO : relu et noté avant publication, schéma de flux</title>", "<title>Pilotage d’agence : tous les projets en un coup d’œil, schéma de flux</title>"),
 ('<h1><span class="hl">Article SEO :</span><br><span class="st">noté avant d’être publié</span></h1>', '<h1><span class="hl">Pilotage d’agence :</span><br><span class="st">tous les projets en un coup d’œil</span></h1>'),
 ("article utile, sourcé, noté", "tous les projets sous contrôle"),
 ("texte creux, mots-clés bourrés", "retards cachés, clients sans nouvelles"),
 ("Système IA article SEO (3 parties)", "Système IA pilotage d’agence (3 parties)"),
 ("# Texte du post LinkedIn : article SEO (à publier avec le carrousel)", "# Texte du post LinkedIn : pilotage de projet en agence (à publier avec le carrousel)"),
 ("Article SEO : le détail de chaque section", "Pilotage d’agence : le détail de chaque section"),
 ("Article SEO : le prompt à coller dans Claude Code", "Pilotage d’agence : le prompt à coller dans Claude Code"),
 ("Article SEO : recevez le système IA complet", "Pilotage d’agence : recevez le système IA complet"),
 ('Système IA — article SEO', 'Système IA — pilotage d’agence'),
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
