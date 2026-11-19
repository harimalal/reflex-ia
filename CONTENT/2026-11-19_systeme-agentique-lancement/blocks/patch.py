import pathlib, re
d = pathlib.Path(__file__).parent.parent
bs = d / "build-lancement.py"; src = bs.read_text(encoding="utf-8")
rd = lambda n: (d / "blocks" / n).read_text(encoding="utf-8")
def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]
src = cut(src, 'L["db"] = "data:image/svg+xml;base64,"', 'def role(y0, y1, l1, l2):', rd("A_bands.txt"))
src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(476, 1004', 'ICPS = [', rd("B_schema.txt"))
src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = ["Fondateur", "Startup", "Créateur", "Éditeur d’app", "Indépendant"]\n', src, count=1)
rep = [
 ("<title>Webinaire : avant, pendant, après, schéma de flux</title>", "<title>Lancement de produit : un compte à rebours, schéma de flux</title>"),
 ('<h1><span class="hl">Webinaire :</span><br><span class="st">avant, pendant, après, rien d’oublié</span></h1>', '<h1><span class="hl">Lancement de produit :</span><br><span class="st">un compte à rebours, 4 contrôles</span></h1>'),
 ("chaque étape suivie", "prêt le jour J, vérifié"),
 ("rappels oubliés, absents ignorés", "page, mails, posts incohérents"),
 ("def ag(n, m, d): return it(\"\",", "def ag(n, m, d): return it(lg(\"claude\"),"),
 (".lg{{position:absolute", ".encl{{position:absolute;height:24px;padding:0 12px;border-radius:12px;background:#fff;color:#0B1433;font-size:11.5px;font-weight:700;letter-spacing:.7px;display:flex;align-items:center;box-shadow:0 2px 8px rgba(11,20,51,.1)}}.jl{{position:absolute;width:52px;height:52px;border-radius:50%;color:#fff;font-size:15px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(11,20,51,.18)}}.lg{{position:absolute"),
]
for a, b in rep:
    assert a in src, a
    src = src.replace(a, b)
bs.write_text(src, encoding="utf-8"); print("patch ok")
