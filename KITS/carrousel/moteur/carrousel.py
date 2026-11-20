#!/usr/bin/env python3
"""Moteur de carrousels : une spec (contenu + structure) + un design (couleurs, polices) -> pages HTML -> PNG -> PDF.
Usage : python3 carrousel.py <spec.json> <design.json> <dossier-sortie> [--echantillon]
Structures : liste | mythes | etapes | comparatif. Même design pour tous les carrousels, la structure change."""
import html as H, json, pathlib, subprocess, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import visuels as V
import illustrations as IL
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
 "apple": '<path d="M24 14c-4-4-14-3-14 8 0 9 6 20 11 20 2 0 2-1 3-1s1 1 3 1c5 0 11-11 11-20 0-11-10-12-14-8z"/><path d="M24 14c0-4 2-8 7-9"/>',
 "dumbbell": '<path d="M4 19v10M10 12v24M38 12v24M44 19v10M10 24h28"/>',
 "moon": '<path d="M38 28A16 16 0 1 1 20 8a13 13 0 0 0 18 20z"/>',
 "heart": '<path d="M24 42S6 31 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 24-18 24z"/>',
 "drop": '<path d="M24 5C16 16 10 22 10 30a14 14 0 0 0 28 0c0-8-6-14-14-25z"/>',
 "tape": '<path d="M4 17h40v14H4zM12 17v7M20 17v9M28 17v7M36 17v9"/>',
}
MOTS = [("assiette", "apple"), ("protéin", "apple"), ("repas", "apple"), ("sommeil", "moon"), ("dormi", "moon"), ("soir", "moon"), ("muscl", "dumbbell"), ("force", "dumbbell"), ("séance", "dumbbell"), ("tour de taille", "tape"), ("mesur", "tape"), ("marche", "clock"), ("eau", "drop"), ("santé", "heart"), ("factur", "document"), ("relev", "bank"), ("banque", "bank"), ("acompte", "euro"), ("argent", "euro"), ("€", "euro"), ("contrat", "pen"), ("devis", "pen"),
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
    inner = IL.svg(name, int(taille * .66), d) if name in IL.ILLU else ico(name, int(taille * .56), "var(--acc)")
    return (f'<div style="width:{taille}px;height:{taille}px;border-radius:50%;background:{fond or "var(--card)"};'
            f'{"border:4px solid var(--acc);" if bord else ""}display:flex;align-items:center;justify-content:center;flex:none">{inner}</div>')

def icone_g(name, color, sw=3):
    return f'<g fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{ICONES.get(name, ICONES["check"])}</g>'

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
    if t == "instagram": badge = '<div style="width:46px;height:46px;border-radius:12px;background:linear-gradient(135deg,#F9A03F,#E1306C,#7B3FE4);color:#fff;font-weight:800;font-size:20px;display:flex;align-items:center;justify-content:center;flex:none">IG</div>'
    else: badge = (f'<div style="width:46px;height:46px;border-radius:10px;background:#0A66C2;color:#fff;font-weight:800;font-size:26px;display:flex;align-items:center;justify-content:center;flex:none">in</div>'
             if t == "linkedin" else f'<div style="width:46px;height:46px;display:flex;align-items:center;justify-content:center;flex:none">{ico({"site": "link", "mail": "mail", "tel": "clock"}.get(t, "link"), 40, "var(--acc)")}</div>')
    return f'<div style="display:flex;align-items:center;gap:18px;margin-top:14px">{badge}<span style="font-size:30px;font-weight:600">{e(c["texte"])}</span></div>'

def css(d):
    deco = {"diagonales": "", "grille": "background-image:linear-gradient(rgba(0,0,0,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px);background-size:54px 54px;",
            "bande": f"border-left:28px solid {d['accent']};", "aucun": ""}[d.get("deco", "aucun")]
    return f""":root{{--bg:{d['bg']};--ink:{d['ink']};--muted:{d['muted']};--acc:{d['accent']};--acc2:{d['accent2']};--card:{d['card']}}}
*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;background:{('repeating-linear-gradient(135deg,rgba(20,35,59,.035) 0 2px,transparent 2px 28px),' if d.get('clair') else 'repeating-linear-gradient(135deg,rgba(255,255,255,.03) 0 2px,transparent 2px 28px),') if d.get('deco') == 'diagonales' else ''}linear-gradient(165deg,var(--bg) 0%,{d.get('bg2', d['bg'])} 100%);color:var(--ink);font-family:{d['corps']};{deco}}}
.h{{font-style:{'italic' if d.get('italique') else 'normal'};font-family:{d['titres']};font-weight:{d.get('poids', 700)};text-transform:{d.get('casse', 'none')};letter-spacing:{d.get('espacement', '-1px')};line-height:1.08}}
.pad{{position:absolute;left:86px;right:86px}}
.foot{{position:absolute;left:86px;right:86px;bottom:50px;display:flex;justify-content:space-between;font-size:24px;color:var(--muted);font-weight:600}}
.tag{{display:inline-block;background:var(--acc);color:{d['sur_accent']};font-weight:800;font-size:24px;letter-spacing:2px;padding:10px 22px;border-radius:{d.get('rayon', 12)}px;text-transform:uppercase;{'transform:skewX(-10deg);' if d.get('italique') else ''}}}
.card{{background:var(--card);border-radius:{d.get('rayon', 12) + 8}px;padding:34px 38px;box-shadow:0 14px 34px rgba(11,20,51,.11);border:1px solid rgba(0,0,0,.05)}}.blob{{position:absolute;border-radius:50%;background:var(--acc);opacity:.09}}
.num{{font-family:{d['titres']};font-weight:{d.get('poids', 700)};color:var(--acc);font-size:96px;line-height:1}}
.big{{font-size:64px}}.mid{{font-size:44px}}.txt{{font-size:34px;line-height:1.38;color:var(--ink)}}.mut{{color:var(--muted)}}
"""

def page(d, body, n, total, M, cover=False):
    pied = f'<span style="color:var(--muted);font-weight:500"> · {e(M["pied"])}</span>' if M.get("pied") else ""
    foot = (f'<div class="foot" style="align-items:center"><span style="display:flex;align-items:center;gap:14px;color:var(--ink)">{logo(M, d, 46)}<b>{e(M["nom"])}</b>{pied}</span>'
            f'<span>{"" if cover else f"{n} / {total}"}</span></div>')
    slash = ('<div style="position:absolute;right:-70px;top:34px;width:260px;height:30px;background:var(--acc);transform:rotate(-38deg)"></div><div style="position:absolute;right:-70px;top:84px;width:260px;height:12px;background:var(--acc2);transform:rotate(-38deg)"></div>') if d.get('deco') == 'diagonales' else ''
    blobs = slash + '<div class="blob" style="width:520px;height:520px;right:-170px;top:-170px"></div><div class="blob" style="width:300px;height:300px;left:-120px;bottom:60px;opacity:.06"></div>'
    return f'<!doctype html><html lang="fr"><meta charset="utf-8"><style>{css(d)}</style>{blobs}{body}{foot}</html>'

def place(y, html_, x=86):
    return f'<div style="position:absolute;left:{x}px;top:{y}px">{html_}</div>'

def zone(y0, y1, html_):
    return f'<div style="position:absolute;left:86px;right:86px;top:{y0}px;height:{y1 - y0}px;display:flex;align-items:center;justify-content:center">{html_}</div>'

def render_vis(d, v):
    ic = lambda n: IL.g48(n, d) if n in IL.ILLU else icone_g(n, d["accent"])
    t = v["type"]; V.EXPL[0] = v.get("explication", "")
    if t == "document": return V.vis_document(d, v.get("titre", "Une facture, point par point"), tuple(v.get("notes", ("Numéro et date", "Désignation claire", "Montant TTC"))))
    if t == "calcul": return V.vis_calcul(d, v["titre"], v["lignes"], v["total"], v.get("note", ""))
    if t == "releve": return V.vis_releve(d, v.get("titre", "Rapprochement : chaque ligne a sa pièce"))
    if t == "flux": return V.vis_flux(d, v["titre"], v["etapes"], ic)
    if t == "barres": return V.vis_barres(d, v["titre"], [tuple(x) for x in v["items"]], v.get("unite", "€"), v.get("legende", ""), v.get("h", 330))
    if t == "semaine": return V.vis_semaine(d, v["titre"], v["jours"], v["en_avant"], v.get("texte", ""))
    if t == "calendrier": return V.vis_calendrier(d, v["titre"], v["mois"], None, {int(k): x for k, x in v["marques"].items()}, v.get("legende", ""))
    if t == "assiette": return V.vis_assiette(d, v["titre"], [tuple(x) for x in v["parts"]], v.get("centre", ""))
    if t == "jauge": return V.vis_jauge(d, v["titre"], [tuple(x) for x in v["zones"]], v["valeur"], v.get("unite", ""), v.get("note", ""), v.get("illu"))
    if t == "classement": return V.vis_classement(d, v.get("titre", ""), [tuple(x) for x in v["items"]], v.get("unite", "g"), v.get("note", ""))
    if t == "tier": return V.vis_tier(d, v.get("titre", ""), [(x[0], x[1], x[2], x[3]) for x in v["tiers"]])
    if t == "versus": return V.vis_versus(d, v.get("titre", ""), v["a"], v["b"], [tuple(x) for x in v["criteres"]])
    if t == "schema": return V.vis_schema_corps(d, v.get("titre", ""), v.get("centre", "homme"), v["callouts"])
    if t == "venn": return V.vis_venn(d, v["titre"], v["a"], v["b"], v["centre"], v.get("icone_a", "document"), v.get("icone_b", "bank"), ic)
    return ""

def cover(d, s, M):
    return (f'<div class="pad" style="top:110px"><span class="tag">{e(s.get("etiquette", "À savoir"))}</span></div>'
            f'<div class="pad h" style="top:200px;font-size:96px">{e(s["titre"])}</div>'
            f'<div class="pad txt mut" style="top:650px;font-size:36px">{e(s.get("accroche", ""))}</div>'
            + (place(745, V.hero_scene(d, s["hero"], IL), x=190) if s.get("hero") else place(745, V.hero(d, "dashboard", lambda n: icone_g(n, d["accent"]).replace(d["accent"], d["sur_accent"])), x=140))
            + f'<div style="position:absolute;right:86px;top:1195px;font-size:26px;font-weight:700;color:var(--acc)">Glissez →</div>')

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
    out = []
    for k, p in enumerate(s["points"]):
        ic = p.get("icone") or auto_icone(p["t"], p["d"])
        b = (f'<div class="pad" style="top:110px;right:300px"><div class="num" style="font-size:84px">{k + 1:02d}</div><div class="h mid" style="margin-top:8px;font-size:52px;line-height:1.1">{e(p["t"])}</div>'
             f'<div class="txt mut" style="margin-top:14px;font-size:31px">{e(p["d"])}</div></div>'
             f'<div style="position:absolute;right:86px;top:120px">{rond(ic, 190, d)}</div>')
        if p.get("vis"): b += zone(500, 1215, render_vis(d, p["vis"]))
        out.append(b)
    return out

def s_mythes(d, s, M):
    out = []
    for p in s["points"]:
        b = (f'<div class="pad" style="top:110px"><span class="tag" style="background:var(--muted)">Idée reçue</span></div>'
             f'<div class="pad h" style="top:190px;font-size:60px;text-decoration:line-through;text-decoration-color:var(--acc);text-decoration-thickness:4px">{e(p["mythe"])}</div>'
             f'<div class="pad card" style="top:430px;border-left:14px solid var(--acc);padding:26px 34px;display:flex;align-items:center;gap:24px"><div><div style="font-weight:800;font-size:24px;letter-spacing:2px;color:var(--acc)">EN RÉALITÉ</div>'
             f'<div class="txt" style="margin-top:10px;font-size:31px">{e(p["realite"])}</div></div>' + (IL.svg(p["illu"], 150, d) if p.get("illu") else "") + '</div>')
        if p.get("vis"): b += zone(690, 1215, render_vis(d, p["vis"]))
        out.append(b)
    return out

def s_etapes(d, s, M):
    pts = s["points"]; out = []; per = 3; N = len(pts); vs = s.get("vis_slides", [])
    for si, k in enumerate(range(0, N, per)):
        grp = pts[k:k + per]
        b = '<div style="position:absolute;left:150px;top:150px;height:%dpx;width:6px;background:var(--acc);opacity:.35;border-radius:3px"></div>' % (len(grp) * 235 - 100)
        for j, p in enumerate(grp):
            y = 110 + j * 235; ic = p.get("icone") or auto_icone(p["t"], p["d"])
            b += (f'<div style="position:absolute;left:112px;top:{y + 6}px;width:82px;height:82px;border-radius:50%;background:var(--acc);color:{d["sur_accent"]};font-weight:800;font-size:40px;display:flex;align-items:center;justify-content:center;font-family:{d["titres"]};box-shadow:0 8px 20px rgba(0,0,0,.2)">{k + j + 1}</div>'
                  f'<div style="position:absolute;left:250px;right:230px;top:{y}px"><div class="h mid" style="font-size:42px;line-height:1.1">{e(p["t"])}</div><div class="txt mut" style="margin-top:8px;font-size:29px">{e(p["d"])}</div></div>'
                  f'<div style="position:absolute;right:86px;top:{y}px">{rond(ic, 110, d)}</div>')
        yv = 110 + len(grp) * 235 + 10
        fin = 1040 if (len(grp) < per and s.get("retenir")) else 1215
        if si < len(vs) and vs[si]: b += zone(yv, fin, render_vis(d, vs[si]))
        if len(grp) < per and s.get("retenir"): b += retenir(d, s["retenir"], 1050)
        out.append(b)
    return out

def s_infographique(d, s, M):
    out = []
    for p in s["slides"]:
        b = (f'<div class="pad" style="top:104px"><span class="tag">{e(p.get("kicker", ""))}</span>'
             f'<div class="h" style="font-size:60px;margin-top:22px">{e(p["titre"])}</div>'
             + (f'<div class="txt mut" style="margin-top:14px;font-size:30px">{e(p["texte"])}</div>' if p.get("texte") else "") + '</div>')
        b += zone(p.get("y0", 450), 1215, render_vis(d, p["vis"]))
        out.append(b)
    return out

def s_comparatif(d, s, M):
    A, B = s["colonnes"]; rows = s["points"]; out = []; ia, ib = (s.get("icones_colonnes") or ["document", "bank"]); vs = s.get("vis_slides", [])
    for si, k in enumerate(range(0, len(rows), 2)):
        b = (f'<div class="pad" style="top:110px;display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="tag" style="text-align:center;display:flex;align-items:center;justify-content:center;gap:14px">{ico(ia, 36, d["sur_accent"])}{e(A)}</div>'
             f'<div class="tag" style="text-align:center;background:var(--muted);display:flex;align-items:center;justify-content:center;gap:14px">{ico(ib, 36, d["sur_accent"])}{e(B)}</div></div>')
        grp = rows[k:k + 2]
        for j, r in enumerate(grp):
            y = 220 + j * 250; ic = r.get("icone") or auto_icone(r["critere"], r["a"])
            b += (f'<div class="pad" style="top:{y}px"><div style="display:flex;align-items:center;gap:14px;font-weight:800;font-size:28px;color:var(--acc);margin-bottom:12px;letter-spacing:1px">{ico(ic, 40, "var(--acc)")}{e(r["critere"])}</div>'
                  f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px"><div class="card txt" style="font-size:31px">{e(r["a"])}</div><div class="card txt" style="font-size:31px">{e(r["b"])}</div></div></div>')
        yv = 220 + len(grp) * 250 + 10
        fin = 1040 if (k + 2 >= len(rows) and s.get("retenir")) else 1215
        if si < len(vs) and vs[si]: b += zone(yv, fin, render_vis(d, vs[si]))
        if k + 2 >= len(rows) and s.get("retenir"): b += retenir(d, s["retenir"], 1050 if (si < len(vs) and vs[si]) else yv + 30)
        out.append(b)
    return out

STRUCT = {"infographique": s_infographique, "liste": s_liste, "mythes": s_mythes, "etapes": s_etapes, "comparatif": s_comparatif}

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
