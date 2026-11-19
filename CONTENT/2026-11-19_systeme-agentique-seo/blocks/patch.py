import pathlib, re
d = pathlib.Path(__file__).parent.parent
bs = d / "build-seo.py"; src = bs.read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]
src = cut(src, 'L["db"] = "data:image/svg+xml;base64,"', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(476, 916', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["Rédacteur web", "Blogueur", "Agence SEO", "Indépendant", "Équipe contenu"]\n', src, count=1)
rep = [
 ("<title>Support client : la bonne réponse au bon niveau, schéma de flux</title>", "<title>Article SEO : relu et noté avant publication, schéma de flux</title>"),
 ('<h1><span class="hl">Support client :</span><br><span class="st">la bonne réponse, au bon niveau</span></h1>', '<h1><span class="hl">Article SEO :</span><br><span class="st">noté avant d’être publié</span></h1>'),
 ("réponse juste, escalade au bon moment", "article utile, sourcé, noté"),
 ("support débordé, tickets oubliés", "texte creux, mots-clés bourrés"),
 ("Système IA support client (3 parties)", "Système IA article SEO (3 parties)"),
 ("# Texte du post LinkedIn : support client (à publier avec le carrousel)", "# Texte du post LinkedIn : article SEO (à publier avec le carrousel)"),
 ("Support client : le détail de chaque section", "Article SEO : le détail de chaque section"),
 ("Support client : le prompt à coller dans Claude Code", "Article SEO : le prompt à coller dans Claude Code"),
 ("Support client : recevez le système IA complet", "Article SEO : recevez le système IA complet"),
 ("Support client : votre poste de pilotage", "Article SEO : votre poste de pilotage"),
 ('Système IA — support client', 'Système IA — article SEO'),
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
