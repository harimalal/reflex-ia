#!/usr/bin/env python3
"""Moteur de carrousels : une spec (contenu + structure) + un design (couleurs, polices) -> pages HTML -> PNG -> PDF.
Usage : python3 carrousel.py <spec.json> <design.json> <dossier-sortie> [--echantillon]
Structures : liste | mythes | etapes | comparatif. Même design pour tous les carrousels, la structure change."""
import html as H, json, pathlib, subprocess, sys
here = pathlib.Path(__file__).resolve().parent
e = lambda s: H.escape(str(s), quote=False)

def css(d):
    deco = {"grille": "background-image:linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px);background-size:54px 54px;",
            "bande": f"border-left:28px solid {d['accent']};", "aucun": ""}[d.get("deco", "aucun")]
    return f""":root{{--bg:{d['bg']};--ink:{d['ink']};--muted:{d['muted']};--acc:{d['accent']};--acc2:{d['accent2']};--card:{d['card']}}}
*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;background:var(--bg);color:var(--ink);font-family:{d['corps']};{deco}}}
.h{{font-family:{d['titres']};font-weight:{d.get('poids', 700)};text-transform:{d.get('casse', 'none')};letter-spacing:{d.get('espacement', '-1px')};line-height:1.08}}
.pad{{position:absolute;left:86px;right:86px}}
.foot{{position:absolute;left:86px;right:86px;bottom:50px;display:flex;justify-content:space-between;font-size:24px;color:var(--muted);font-weight:600}}
.tag{{display:inline-block;background:var(--acc);color:{d['sur_accent']};font-weight:800;font-size:24px;letter-spacing:2px;padding:10px 22px;border-radius:{d.get('rayon', 12)}px;text-transform:uppercase}}
.card{{background:var(--card);border-radius:{d.get('rayon', 12) + 8}px;padding:34px 38px;box-shadow:0 8px 24px rgba(0,0,0,.07)}}
.num{{font-family:{d['titres']};font-weight:{d.get('poids', 700)};color:var(--acc);font-size:96px;line-height:1}}
.big{{font-size:64px}}.mid{{font-size:44px}}.txt{{font-size:34px;line-height:1.38;color:var(--ink)}}.mut{{color:var(--muted)}}
"""

def page(d, body, n, total, auteur, cover=False):
    foot = "" if cover else f'<div class="foot"><span>{e(auteur)}</span><span>{n} / {total}</span></div>'
    return f'<!doctype html><html lang="fr"><meta charset="utf-8"><style>{css(d)}</style>{body}{foot}</html>'

def cover(d, s):
    return (f'<div class="pad" style="top:120px"><span class="tag">{e(s.get("etiquette", "À savoir"))}</span></div>'
            f'<div class="pad h" style="top:250px;font-size:96px">{e(s["titre"])}</div>'
            f'<div class="pad txt mut" style="top:880px;font-size:38px">{e(s.get("accroche", ""))}</div>'
            f'<div class="pad" style="bottom:120px;display:flex;justify-content:space-between;align-items:center;font-size:28px;font-weight:700"><span>{e(s["auteur"])}</span><span style="color:var(--acc)">Glissez →</span></div>')

def cta(d, s):
    return (f'<div class="pad h" style="top:260px;font-size:78px">{e(s.get("cta_titre", "Une question sur votre situation ?"))}</div>'
            f'<div class="pad txt" style="top:640px">{e(s.get("cta_texte", ""))}</div>'
            f'<div class="pad" style="top:900px"><span class="tag" style="font-size:30px;padding:20px 34px">{e(s.get("cta_action", "Écrivez-moi"))}</span></div>'
            f'<div class="pad txt mut" style="top:1090px;font-size:26px">{e(s.get("mention", "Contenu éducatif général, à adapter à votre situation."))}</div>')

def s_liste(d, s):
    pts = s["points"]; out = []
    for k in range(0, len(pts), 2):
        b = ""
        for j, p in enumerate(pts[k:k + 2]):
            y = 150 + j * 560
            b += (f'<div class="pad" style="top:{y}px"><div class="num">{k + j + 1:02d}</div><div class="h mid" style="margin-top:14px">{e(p["t"])}</div>'
                  f'<div class="txt mut" style="margin-top:18px">{e(p["d"])}</div></div>')
        out.append(b)
    return out

def s_mythes(d, s):
    out = []
    for p in s["points"]:
        out.append(f'<div class="pad" style="top:130px"><span class="tag" style="background:var(--muted)">Idée reçue</span></div>'
                   f'<div class="pad h big" style="top:220px;text-decoration:line-through;text-decoration-color:var(--acc);text-decoration-thickness:6px">{e(p["mythe"])}</div>'
                   f'<div class="pad card" style="top:640px;border-left:14px solid var(--acc)"><div style="font-weight:800;font-size:26px;letter-spacing:2px;color:var(--acc)">EN RÉALITÉ</div>'
                   f'<div class="txt" style="margin-top:14px">{e(p["realite"])}</div></div>')
    return out

def s_etapes(d, s):
    pts = s["points"]; out = []; per = 3
    for k in range(0, len(pts), per):
        grp = pts[k:k + per]; b = '<div style="position:absolute;left:150px;top:150px;bottom:150px;width:6px;background:var(--acc);opacity:.35;border-radius:3px"></div>'
        for j, p in enumerate(grp):
            y = 130 + j * 340
            b += (f'<div style="position:absolute;left:112px;top:{y + 6}px;width:82px;height:82px;border-radius:50%;background:var(--acc);color:{d["sur_accent"]};font-weight:800;font-size:40px;display:flex;align-items:center;justify-content:center;font-family:{d["titres"]}">{k + j + 1}</div>'
                  f'<div style="position:absolute;left:250px;right:86px;top:{y}px"><div class="h mid">{e(p["t"])}</div><div class="txt mut" style="margin-top:12px">{e(p["d"])}</div></div>')
        out.append(b)
    return out

def s_comparatif(d, s):
    A, B = s["colonnes"]; rows = s["points"]; out = []
    for k in range(0, len(rows), 3):
        b = (f'<div class="pad" style="top:130px;display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="tag" style="text-align:center">{e(A)}</div><div class="tag" style="text-align:center;background:var(--muted)">{e(B)}</div></div>')
        for j, r in enumerate(rows[k:k + 3]):
            y = 250 + j * 330
            b += (f'<div class="pad" style="top:{y}px"><div style="font-weight:800;font-size:28px;color:var(--acc);margin-bottom:10px;letter-spacing:1px">{e(r["critere"])}</div>'
                  f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="card txt">{e(r["a"])}</div><div class="card txt">{e(r["b"])}</div></div></div>')
        out.append(b)
    return out

STRUCT = {"liste": s_liste, "mythes": s_mythes, "etapes": s_etapes, "comparatif": s_comparatif}

def main():
    spec = json.load(open(sys.argv[1], encoding="utf-8")); d = json.load(open(sys.argv[2], encoding="utf-8")); out = pathlib.Path(sys.argv[3])
    ech = "--echantillon" in sys.argv
    (out / "pages").mkdir(parents=True, exist_ok=True)
    bodies = [("c", cover(d, spec))]
    contenu = STRUCT[spec["structure"]](d, spec)
    if ech: contenu = contenu[:1]
    bodies += [("x", b) for b in contenu]
    if not ech: bodies.append(("f", cta(d, spec)))
    total = len(bodies)
    for n, (k, b) in enumerate(bodies, 1):
        (out / "pages" / f"{n:02d}.html").write_text(page(d, b, n, total, spec["auteur"], cover=(k == "c")), encoding="utf-8")
    subprocess.run(["node", str(here / "rendu.cjs"), str(out / "pages"), str(out / "images")], check=True)
    from PIL import Image
    imgs = sorted((out / "images").glob("*.png")); pil = [Image.open(i).convert("RGB") for i in imgs]
    for i, im in zip(imgs, pil): im.resize((1080, 1350), Image.LANCZOS).save(i)
    pdf = [im.resize((1620, 2025), Image.LANCZOS) for im in pil]
    nom = "echantillon" if ech else "carrousel"
    pdf[0].save(out / f"{nom}.pdf", save_all=True, append_images=pdf[1:], resolution=150)
    print("ok", total, "pages ->", out)

if __name__ == "__main__": main()
