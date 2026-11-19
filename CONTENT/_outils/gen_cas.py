#!/usr/bin/env python3
"""Génère un nouveau cas « Système IA » à partir du modèle Subvention (dernier gabarit).
Usage : python3 gen_cas.py <cle>   (cle = fichier cas/<cle>.py qui définit CAS())
Puis : cd <dossier> && python3 build-*.py && node render.cjs ... (voir assemble.py)."""
import pathlib, re, shutil, sys, importlib.util
root = pathlib.Path(__file__).resolve().parent.parent
SRC = root / "2026-11-20_systeme-agentique-subvention"

def cut(s, start, end, new):
    i = s.index(start); j = s.index(end, i); assert i < j, (start, end)
    return s[:i] + new + s[j:]

def build(c):
    d = root / c["dir"]
    if d.exists(): shutil.rmtree(d)
    d.mkdir()
    for n in ("fonts", "logos"): shutil.copytree(SRC / n, d / n)
    shutil.copy(SRC / "render.cjs", d / "render.cjs")
    src = (SRC / "build-subvention.py").read_text(encoding="utf-8")
    for a, b in c["rep"]:
        assert a in src, a
        src = src.replace(a, b)
    src = cut(src, "PART1 = f'''", "CTA_SVG = f'", c["parts"])
    src = cut(src, "CAPTION = [", "cap = '<div class=\"cap\">'", c["caption"])
    src = cut(src, "e1 = en(EY[0]", "detail = f'''", c["encarts"])
    src = cut(src, "PROMPT_ALL = f'''", "PROMPT_CSS = \"\"\"", c["promptall"])
    src = cut(src, "tableau = f'''", 'print("pilotage ok")', c["pilotage"])
    if c.get("layout"):
        shutil.copy(pathlib.Path(__file__).parent / "layouts.py", d / "layouts.py")
        src = cut(src, "band(296, 414, BLUE", "def role(y0, y1, l1, l2):", "")
        src = cut(src, 'role(296, 414, "Données", "d’entrée"); role(476, 1046', "ICPS = [", "import sys as _s; _s.path.insert(0, str(here)); import layouts; layouts.apply(globals(), %r, %r)\n" % (c["layout"], c["S"]))
    src = re.sub(r'ICPS = \[.*?\]\n', 'ICPS = [%s]\n' % ", ".join('"%s"' % x for x in c["icps"]), src, count=1)
    (d / c["build"]).write_text(src, encoding="utf-8")
    return d

if __name__ == "__main__":
    spec = importlib.util.spec_from_file_location("cas", pathlib.Path(__file__).parent / "cas" / (sys.argv[1] + ".py"))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    print(build(m.CAS()))
