import pathlib, re
d = pathlib.Path(__file__).parent.parent
bs = d / "build-support.py"; src = bs.read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]
src = cut(src, 'band(296, 414, TEAL, 1, "SIGNATURE · J0")', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(484, 930', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["SaaS", "Startup", "App mobile", "E-commerçant", "Éditeur de logiciel"]\n', src, count=1)
rep = [
 ("<title>Nouveau client : de la signature au démarrage, schéma de flux</title>", "<title>Support client : la bonne réponse au bon niveau, schéma de flux</title>"),
 ('<h1><span class="hl">Nouveau client :</span><br><span class="st">de la signature au démarrage</span></h1>', '<h1><span class="hl">Support client :</span><br><span class="st">la bonne réponse, au bon niveau</span></h1>'),
 ("dossier complet, kick-off planifié", "réponse juste, escalade au bon moment"),
 ("infos manquantes, démarrage qui traîne", "support débordé, tickets oubliés"),
 ("les 8 sous-agents", "les 6 sous-agents"),
 ("Système IA contenu LinkedIn (3 parties)", "Système IA support client (3 parties)"),
 ("# Texte du post LinkedIn : onboarding client (à publier avec le carrousel)", "# Texte du post LinkedIn : support client (à publier avec le carrousel)"),
 ("Onboarding : le détail de chaque section", "Support client : le détail de chaque section"),
 ("Onboarding : le prompt à coller dans Claude Code", "Support client : le prompt à coller dans Claude Code"),
 ("Onboarding : recevez le système IA complet", "Support client : recevez le système IA complet"),
 ('Système IA — contenu LinkedIn (v3)', 'Système IA — support client'),
]
for a, b in rep:
    assert a in src, a
    src = src.replace(a, b)
src = cut(src, "PART1 = f'''", "CTA_SVG = f'", rd("C_parts.txt"))
src = cut(src, "CAPTION = [", "cap = '<div class=\"cap\">'", rd("D_caption.txt"))
src = cut(src, "e1 = en(EY[0]", "detail = f'''", rd("E_encarts.txt"))
src = cut(src, "PROMPT_ALL = f'''", "PROMPT_CSS = \"\"\"", rd("F_promptall.txt"))
inj = '''
_p = here / "info-texte-post.html"
_h = _p.read_text(encoding="utf-8")
_h = _h.replace("</html>", "<script>const cp=document.querySelector('.cap');let fz=23;while(cp.getBoundingClientRect().bottom>1195&&fz>14){fz-=.5;cp.style.fontSize=fz+'px'}document.title+=' f='+fz</script></html>")
_p.write_text(_h, encoding="utf-8")
'''
anchor = 'info_page("Le texte du post", "description et hashtags", cap, "info-texte-post.html", "Système IA : texte du post et hashtags", "mint")\n'
assert anchor in src
src = src.replace(anchor, anchor + inj)
k = src.rindex('print("nouveau format ok")')
src = src[:k] + rd("H_pilotage.txt") + "\n" + src[k:]
bs.write_text(src, encoding="utf-8")
print("patch ok")
