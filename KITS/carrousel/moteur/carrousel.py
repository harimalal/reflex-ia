#!/usr/bin/env python3
"""Moteur de carrousels : une spec (contenu + structure) + un design (couleurs, polices) -> pages HTML -> PNG -> PDF.
Usage : python3 carrousel.py <spec.json> <design.json> <dossier-sortie> [--echantillon]
Structures : liste | mythes | etapes | comparatif. Même design pour tous les carrousels, la structure change."""
import html as H, json, pathlib, subprocess, sys
here = pathlib.Path(__file__).resolve().parent
e = lambda s: H.escape(str(s), quote=False)


ICONES = {
 "document": '<path d="M12 5h17l9 9v29H12z"/><path d="M29 5v9h9M18 24h14M18 31h14M18 38h8"/>',
 "bank": '<path d="M5 18L24 7l19 11zM9 41h30M11 21v15M20 21v15M28 21v15M37 21v15"/>',
 "euro": '<circle cx="24" cy="24" r="18"/><path d="M31 17a9 9 0 1 0 0 14M14 22h14M14 27h14"/>',
 "calendar": '<rect x="7" y="10" width="34" height="31" rx="4"/><path d="M7 19h34M16 5v9M32 5v9M15 27h6M27 27h6M15 34h6"/>',
 "check": '<circle cx="24" cy="24" r="18"/><path d="M15 25l7 7 12-14"/>',
 "cross": '<circle cx="24" cy="24" r="18"/><path d="M17 17l14 14M31 17L17 31"/>',
 "warning": '<path d="M24 6L44 40H4z"/><path d="M24 19v11M24 35v1"/>',
 "clock": '<circle cx="24" cy="24" r="18"/><path d="M24 13v12l8 5"/>',
 "folder": '<path d="M5 14a3 3 0 0 1 3-3h11l5 6h16a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z"/>',
 "mail": '<rect x="5" y="10" width="38" height="28" rx="4"/><path d="M6 13l18 14 18-14"/>',
 "calculator": '<rect x="9" y="5" width="30" height="38" rx="4"/><rect x="14" y="10" width="20" height="8"/><path d="M15 26h3M23 26h3M31 26h3M15 33h3M23 33h3M31 33h3"/>',
 "chart": '<path d="M7 41h34M12 41V27M22 41V13M32 41V22"/>',
 "magnifier": '<circle cx="21" cy="21" r="13"/><path d="M31 31l12 12"/>',
 "bulb": '<path d="M17 31c-4-3-6-6-6-11a13 13 0 0 1 26 0c0 5-2 8-6 11v5H17z"/><path d="M19 41h10"/>',
 "person": '<circle cx="24" cy="15" r="9"/><path d="M7 43c0-9 8-14 17-14s17 5 17 14"/>',
 "link": '<path d="M20 28a8 8 0 0 0 11 0l7-7a8 8 0 0 0-11-11l-3 3M28 20a8 8 0 0 0-11 0l-7 7a8 8 0 0 0 11 11l3-3"/>',
 "pen": '<path d="M8 40l4-12L34 6l8 8-22 22zM30 10l8 8"/>',
 "arrow": '<path d="M6 24h34M30 14l10 10-10 10"/>',
}
MOTS = [("factur", "document"), ("relev", "bank"), ("banque", "bank"), ("acompte", "euro"), ("argent", "euro"), ("€", "euro"), ("contrat", "pen"), ("devis", "pen"),
        ("courrier", "mail"), ("mail", "mail"), ("clôture", "calendar"), ("date", "calendar"), ("pièce", "folder"), ("dossier", "folder"), ("rassembl", "folder"),
        ("chiffre", "chart"), ("vérif", "magnifier"), ("relire", "magnifier"), ("chercher", "magnifier"), ("rapproch", "bank"), ("dépens", "calculator"), ("compt", "calculator")]
def auto_icone(*textes):
    t = " ".join(str(x) for x in textes).lower()
    for m, ic in MOTS:
        if m in t: return ic
    return "check"
def ico(name, size, color, sw=3):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 48 48" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{ICONES.get(name, ICONES["check"])}</svg>'
def rond(name, taille, d, fond=None, bord=True):
    return (f'<div style="width:{taille}px;height:{taille}px;border-radius:50%;background:{fond or "var(--card)"};'
            f'{"border:4px solid var(--acc);" if bord else ""}display:flex;align-items:center;justify-content:center;flex:none">{ico(name, int(taille * .56), d["accent2"] if False else "var(--acc)")}</div>')

def marque_defaut(spec): return {"nom": spec.get("auteur", ""), "initiale": (spec.get("auteur", "?") or "?")[0], "pied": "", "contacts": []}
def logo(m, d, taille=44):
    p = m.get("logo")
    if p and pathlib.Path(p).exists():
        import base64
        return f'<img src="data:image/png;base64,{base64.b64encode(pathlib.Path(p).read_bytes()).decode()}" style="width:{taille}px;height:{taille}px;border-radius:50%;object-fit:cover">'
    return (f'<div style="width:{taille}px;height:{taille}px;border-radius:50%;background:var(--acc);color:{d["sur_accent"]};display:flex;align-items:center;justify-content:center;'
            f'font-family:{d["titres"]};font-weight:700;font-size:{int(taille * .55)}px">{e(m.get("initiale", "•"))}</div>')
def contact_ligne(c, d):
    t = c.get("type", "lien")
    badge = (f'<div style="width:46px;height:46px;border-radius:10px;background:#0A66C2;color:#fff;font-weight:800;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">in</div>'
             if t == "linkedin" else f'<div style="width:46px;height:46px;display:flex;align-items:center;justify-content:center;flex:none">{ico({"site": "link", "mail": "mail", "tel": "clock"}.get(t, "link"), 40, "var(--acc)")}</div>')
    return f'<div style="display:flex;align-items:center;gap:18px;margin-top:14px">{badge}<span style="font-size:30px;font-weight:600">{e(c["texte"])}</span></div>'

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

def page(d, body, n, total, M, cover=False):
    pied = f'<span style="color:var(--muted);font-weight:500"> · {e(M["pied"])}</span>' if M.get("pied") else ""
    foot = (f'<div class="foot" style="align-items:center"><span style="display:flex;align-items:center;gap:14px;color:var(--ink)">{logo(M, d, 46)}<b>{e(M["nom"])}</b>{pied}</span>'
            f'<span>{"" if cover else f"{n} / {total}"}</span></div>')
    return f'<!doctype html><html lang="fr"><meta charset="utf-8"><style>{css(d)}</style>{body}{foot}</html>'

def frise_icones(d, noms, y):
    n = len(noms); w = 150; gap = 90; tot = n * w + (n - 1) * gap; x0 = (1080 - tot) // 2; b = ""
    for k, nm in enumerate(noms):
        x = x0 + k * (w + gap)
        b += f'<div style="position:absolute;left:{x}px;top:{y}px">{rond(nm, w, d)}</div>'
        if k < n - 1: b += f'<div style="position:absolute;left:{x + w + 14}px;top:{y + w // 2 - 22}px">{ico("arrow", 44, "var(--muted)", 3)}</div>'
    return b

def cover(d, s, M):
    ics = s.get("icones") or {"liste": ["document", "folder", "check"], "mythes": ["warning", "magnifier", "check"], "etapes": ["calendar", "folder", "check"], "comparatif": ["document", "bank"]}[s["structure"]]
    return (f'<div class="pad" style="top:120px"><span class="tag">{e(s.get("etiquette", "À savoir"))}</span></div>'
            f'<div class="pad h" style="top:230px;font-size:92px">{e(s["titre"])}</div>'
            f'{frise_icones(d, ics, 720)}'
            f'<div class="pad txt mut" style="top:960px;font-size:38px">{e(s.get("accroche", ""))}</div>'
            f'<div class="pad" style="top:1130px;font-size:28px;font-weight:700;color:var(--acc)">Glissez →</div>')

def cta(d, s, M):
    cs = "".join(contact_ligne(c, d) for c in M.get("contacts", []))
    return (f'<div class="pad h" style="top:200px;font-size:78px">{e(s.get("cta_titre", "Une question sur votre situation ?"))}</div>'
            f'<div class="pad txt" style="top:520px">{e(s.get("cta_texte", ""))}</div>'
            f'<div class="pad" style="top:680px"><span class="tag" style="font-size:28px;padding:18px 30px">{e(s.get("cta_action", "Écrivez-moi"))}</span></div>'
            f'<div class="pad card" style="top:810px;display:flex;align-items:center;gap:30px">{logo(M, d, 110)}<div><div class="h mid" style="font-size:40px">{e(M["nom"])}</div>{cs}</div></div>'
            f'<div class="pad txt mut" style="top:1160px;font-size:24px">{e(s.get("mention", "Contenu éducatif général, à adapter à votre situation."))}</div>')

def retenir(d, texte, y, h=150):
    return (f'<div class="pad card" style="top:{y}px;display:flex;align-items:center;gap:26px;border-left:12px solid var(--acc)">{ico("bulb", 70, "var(--acc)")}'
            f'<div><div style="font-weight:800;font-size:24px;letter-spacing:2px;color:var(--acc)">À RETENIR</div><div class="txt" style="margin-top:6px;font-size:32px">{e(texte)}</div></div></div>')

def court(p):
    if p.get("court"): return p["court"]
    m = [w for w in p["t"].split() if w.lower() not in ("les", "vos", "le", "la", "l’", "mes", "des", "de", "du")]
    return " ".join(m[:2])

def s_liste(d, s, M):
    pts = s["points"]; out = []; icos = [p.get("icone") or auto_icone(p["t"], p["d"]) for p in pts]
    for k in range(0, len(pts), 2):
        b = ""
        for j, p in enumerate(pts[k:k + 2]):
            y = 130 + j * 520
            b += (f'<div class="pad" style="top:{y}px;right:360px"><div class="num">{k + j + 1:02d}</div><div class="h mid" style="margin-top:14px">{e(p["t"])}</div>'
                  f'<div class="txt mut" style="margin-top:18px">{e(p["d"])}</div></div>'
                  f'<div style="position:absolute;right:86px;top:{y + 20}px">{rond(icos[k + j], 230, d)}</div>')
        if len(pts[k:k + 2]) == 1:
            b += (f'<div class="pad card" style="top:640px"><div style="font-weight:800;font-size:26px;letter-spacing:2px;color:var(--acc)">VOTRE CHECK-LIST</div>'
                  f'<div style="display:flex;justify-content:space-between;margin-top:26px">' +
                  "".join(f'<div style="text-align:center;width:150px">{rond(icos[q], 100, d)}<div style="margin-top:10px;font-size:22px;font-weight:700;line-height:1.2">{e(court(pts[q]))}</div>'
                          f'<div style="margin-top:6px">{ico("check", 34, "var(--acc)", 4)}</div></div>' for q in range(len(pts))) + '</div></div>')
        out.append(b)
    return out

def s_mythes(d, s, M):
    out = []
    for p in s["points"]:
        ic = p.get("icone") or auto_icone(p["mythe"], p["realite"])
        out.append(f'<div class="pad" style="top:130px"><span class="tag" style="background:var(--muted)">Idée reçue</span></div>'
                   f'<div class="pad h big" style="top:220px;text-decoration:line-through;text-decoration-color:var(--acc);text-decoration-thickness:6px">{e(p["mythe"])}</div>'
                   f'<div style="position:absolute;left:86px;right:86px;top:520px;display:flex;align-items:center;justify-content:center;gap:34px">{ico("cross", 110, "var(--muted)")}{ico("arrow", 70, "var(--muted)")}{rond(ic, 150, d)}{ico("arrow", 70, "var(--muted)")}{ico("check", 110, "var(--acc)")}</div>'
                   f'<div class="pad card" style="top:740px;border-left:14px solid var(--acc)"><div style="font-weight:800;font-size:26px;letter-spacing:2px;color:var(--acc)">EN RÉALITÉ</div>'
                   f'<div class="txt" style="margin-top:14px">{e(p["realite"])}</div></div>'
                   + (retenir(d, p["retenir"], 1070) if p.get("retenir") else ""))
    return out

def s_etapes(d, s, M):
    pts = s["points"]; out = []; per = 3; N = len(pts)
    for k in range(0, N, per):
        grp = pts[k:k + per]; b = '<div style="position:absolute;left:150px;top:150px;height:%dpx;width:6px;background:var(--acc);opacity:.35;border-radius:3px"></div>' % (len(grp) * 340 - 60)
        for j, p in enumerate(grp):
            y = 130 + j * 340; ic = p.get("icone") or auto_icone(p["t"], p["d"])
            b += (f'<div style="position:absolute;left:112px;top:{y + 6}px;width:82px;height:82px;border-radius:50%;background:var(--acc);color:{d["sur_accent"]};font-weight:800;font-size:40px;display:flex;align-items:center;justify-content:center;font-family:{d["titres"]}">{k + j + 1}</div>'
                  f'<div style="position:absolute;left:250px;right:250px;top:{y}px"><div class="h mid">{e(p["t"])}</div><div class="txt mut" style="margin-top:12px">{e(p["d"])}</div></div>'
                  f'<div style="position:absolute;right:86px;top:{y + 4}px">{rond(ic, 130, d)}</div>')
        dots = "".join(f'<div style="width:{26 if k <= q < k + per else 16}px;height:{26 if k <= q < k + per else 16}px;border-radius:50%;background:{"var(--acc)" if k <= q < k + per else "var(--muted)"};opacity:{1 if k <= q < k + per else .4}"></div>' for q in range(N))
        b += f'<div style="position:absolute;left:0;right:0;bottom:130px;display:flex;justify-content:center;align-items:center;gap:22px">{dots}</div>'
        if len(grp) < per and s.get("retenir"): b += retenir(d, s["retenir"], 130 + len(grp) * 340 + 10)
        out.append(b)
    return out

def s_comparatif(d, s, M):
    A, B = s["colonnes"]; rows = s["points"]; out = []; ia, ib = (s.get("icones_colonnes") or ["document", "bank"])
    for k in range(0, len(rows), 3):
        b = (f'<div class="pad" style="top:130px;display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="tag" style="text-align:center;display:flex;align-items:center;justify-content:center;gap:14px">{ico(ia, 36, d["sur_accent"])}{e(A)}</div>'
             f'<div class="tag" style="text-align:center;background:var(--muted);display:flex;align-items:center;justify-content:center;gap:14px">{ico(ib, 36, d["sur_accent"])}{e(B)}</div></div>')
        grp = rows[k:k + 3]
        for j, r in enumerate(grp):
            y = 250 + j * 255; ic = r.get("icone") or auto_icone(r["critere"], r["a"])
            b += (f'<div class="pad" style="top:{y}px"><div style="display:flex;align-items:center;gap:14px;font-weight:800;font-size:28px;color:var(--acc);margin-bottom:12px;letter-spacing:1px">{ico(ic, 40, "var(--acc)")}{e(r["critere"])}</div>'
                  f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="card txt">{e(r["a"])}</div><div class="card txt">{e(r["b"])}</div></div></div>')
        if k + 3 >= len(rows) and s.get("retenir"): b += retenir(d, s["retenir"], 250 + len(grp) * 255 + 10)
        out.append(b)
    return out

STRUCT = {"liste": s_liste, "mythes": s_mythes, "etapes": s_etapes, "comparatif": s_comparatif}

def charger_marque(spec, args):
    p = None
    if "--marque" in args: p = pathlib.Path(args[args.index("--marque") + 1])
    elif (here.parent / "marque.json").exists(): p = here.parent / "marque.json"
    m = json.load(open(p, encoding="utf-8")) if p else marque_defaut(spec)
    if p and m.get("logo") and not pathlib.Path(m["logo"]).is_absolute(): m["logo"] = str(p.parent / m["logo"])
    return m

def main():
    spec = json.load(open(sys.argv[1], encoding="utf-8")); d = json.load(open(sys.argv[2], encoding="utf-8")); out = pathlib.Path(sys.argv[3])
    M = charger_marque(spec, sys.argv); ech = "--echantillon" in sys.argv
    (out / "pages").mkdir(parents=True, exist_ok=True)
    bodies = [("c", cover(d, spec, M))]
    contenu = STRUCT[spec["structure"]](d, spec, M)
    if ech: contenu = contenu[:1]
    bodies += [("x", b) for b in contenu]
    if not ech: bodies.append(("f", cta(d, spec, M)))
    total = len(bodies)
    for n, (k, b) in enumerate(bodies, 1):
        (out / "pages" / f"{n:02d}.html").write_text(page(d, b, n, total, M, cover=(k == "c")), encoding="utf-8")
    subprocess.run(["node", str(here / "rendu.cjs"), str(out / "pages"), str(out / "images")], check=True)
    from PIL import Image
    imgs = sorted((out / "images").glob("*.png")); pil = [Image.open(i).convert("RGB") for i in imgs]
    for i, im in zip(imgs, pil): im.resize((1080, 1350), Image.LANCZOS).save(i)
    pdf = [im.resize((1620, 2025), Image.LANCZOS) for im in pil]
    nom = "echantillon" if ech else "carrousel"
    pdf[0].save(out / f"{nom}.pdf", save_all=True, append_images=pdf[1:], resolution=150)
    print("ok", total, "pages ->", out)

if __name__ == "__main__": main()
