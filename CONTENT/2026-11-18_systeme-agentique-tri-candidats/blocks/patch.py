import pathlib, re
d = pathlib.Path(__file__).parent.parent
src = (d / "build-tri-candidats.py").read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new, incl_end=False):
    i = s.index(start); j = s.index(end, i)
    assert i < j, (start, end)
    return s[:i] + new + s[j:]
# A : bandes
src = cut(src, 'band(296, 414, TEAL, 1, "SIGNATURE · J0")', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
# B : schéma (de l'appel role jusqu'à ICPS)
src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(484, 930', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["RH de PME", "Dirigeant de TPE", "Recruteur indépendant", "Cabinet RH", "Manager"]\n', src, count=1)
# C : titres du schéma
rep = [
 ("<title>Nouveau client : de la signature au démarrage, schéma de flux</title>", "<title>Tri des candidats : du tas de CV à la shortlist, schéma de flux</title>"),
 ('<h1><span class="hl">Nouveau client :</span><br><span class="st">de la signature au démarrage</span></h1>', '<h1><span class="hl">Tri des candidats :</span><br><span class="st">du tas de CV à la shortlist</span></h1>'),
 ("dossier complet, kick-off planifié", "shortlist argumentée"),
 ("infos manquantes, démarrage qui traîne", "CV lus en diagonale, bons profils oubliés"),
 ("les 8 sous-agents", "les 7 sous-agents"),
 ("Système IA contenu LinkedIn (3 parties)", "Système IA tri des candidats (3 parties)"),
 ("# Texte du post LinkedIn : onboarding client (à publier avec le carrousel)", "# Texte du post LinkedIn : tri des candidats (à publier avec le carrousel)"),
 ("Onboarding : le détail de chaque section", "Tri des candidats : le détail de chaque section"),
 ("Onboarding : le prompt à coller dans Claude Code", "Tri des candidats : le prompt à coller dans Claude Code"),
 ("Onboarding : recevez le système IA complet", "Tri des candidats : recevez le système IA complet"),
]
for a, b in rep:
    assert a in src, a
    src = src.replace(a, b)
# D : prompts détaillés, texte du post, encarts, prompt compact
src = cut(src, "PART1 = f'''", "CTA_SVG = f'", rd("C_parts.txt"))
src = cut(src, "CAPTION = [", "cap = '<div class=\"cap\">'", rd("D_caption.txt"))
src = cut(src, "e1 = en(EY[0]", "detail = f'''", rd("E_encarts.txt"))
src = cut(src, "PROMPT_ALL = f'''", "PROMPT_CSS = \"\"\"", rd("F_promptall.txt"))
# E : page du texte du post : ajustement automatique de la taille (texte long)
inj = '''
_p = here / "info-texte-post.html"
_h = _p.read_text(encoding="utf-8")
_h = _h.replace("</html>", "<script>const cp=document.querySelector('.cap');let fz=23;while(cp.getBoundingClientRect().bottom>1195&&fz>14){fz-=.5;cp.style.fontSize=fz+'px'}document.title+=' f='+fz</script></html>")
_p.write_text(_h, encoding="utf-8")
'''
anchor = 'info_page("Le texte du post", "description et hashtags", cap, "info-texte-post.html", "Système IA : texte du post et hashtags", "mint")\n'
assert anchor in src
src = src.replace(anchor, anchor + inj)
src = src.replace('Système IA — contenu LinkedIn (v3)', 'Système IA — tri des candidats')
(d / "build-tri-candidats.py").write_text(src, encoding="utf-8")
print("patch ok")
