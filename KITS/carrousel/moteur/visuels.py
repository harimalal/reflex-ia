"""Bibliothèque d'infographies premium (SVG / HTML) pour le moteur de carrousels.
Chaque fonction : vis_xxx(d, ...) -> HTML d'un bloc de 908 px de large. d = design (couleurs, polices).
Les chiffres sont des EXEMPLES : le moteur ajoute la mention « Exemple chiffré » sur les blocs concernés."""
import html as H
import illustrations as IL
e = lambda s: H.escape(str(s), quote=False)
W = 908

def _t(x, y, txt, size=26, w=600, fill="#000", anchor="start", fam=None, extra=""):
    f = f' font-family="{fam}"' if fam else ""
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}"{f} {extra}>{e(txt)}</text>'

def _svg(w, h, inner, defs=""):
    return (f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" xmlns="http://www.w3.org/2000/svg" style="display:block;overflow:visible">'
            f'<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#0B1433" flood-opacity=".14"/></filter>{defs}</defs>{inner}</svg>')

def _tagfictif(d, txt="Exemple chiffré fictif"):
    return f'<div style="display:inline-block;font-size:20px;font-weight:700;letter-spacing:.5px;color:{d["muted"]};border:2px dashed {d["muted"]};border-radius:999px;padding:4px 16px;opacity:.85">{e(txt)}</div>'

EXPL = [""]
def _bloc(d, titre, contenu, fictif=False, h=None, tagtxt="Exemple chiffré fictif"):
    hh = f"height:{h}px;" if h else ""
    ex = EXPL[0]; EXPL[0] = ""
    expl = f'<div style="font-size:27px;line-height:1.35;color:{d["muted"]};margin:-6px 0 20px">{e(ex)}</div>' if ex else '<div style="height:10px"></div>'
    tag = f'<div style="position:absolute;top:-18px;right:30px;background:{d["bg"]};padding:0 6px;border-radius:999px">{_tagfictif(d, tagtxt)}</div>' if fictif else ""
    ttl = f'<div style="font-weight:800;font-size:36px;line-height:1.15;color:{d["ink"]};font-family:{d["titres"]};text-transform:none;letter-spacing:-.5px;margin-bottom:14px">{e(titre)}</div>' if titre else ""
    return (f'<div style="width:{W}px;{hh}background:{d["card"]};border-radius:{d.get("rayon", 12) + 14}px;padding:30px 36px;box-shadow:0 16px 40px rgba(11,20,51,.12);border:1px solid rgba(0,0,0,.05);position:relative">'
            + tag + ttl + expl + contenu + '</div>')

# ---------------------------------------------------------------- facture illustrée avec annotations
def vis_document(d, titre="Une facture, point par point", notes=("Numéro et date", "Désignation claire", "Montant TTC")):
    A, I, M = d["accent"], d["ink"], d["muted"]
    sheet = (f'<g filter="url(#sh)"><rect x="40" y="20" width="470" height="470" rx="14" fill="#fff"/></g>'
             f'<rect x="40" y="20" width="470" height="78" rx="14" fill="{I}"/><rect x="40" y="70" width="470" height="28" fill="{I}"/>'
             + _t(66, 70, "FACTURE", 30, 800, "#fff") + _t(484, 62, "N° 2026-018", 24, 700, "#fff", "end") + _t(484, 88, "12 / 03 / 2026", 20, 500, "#D5D9E8", "end")
             + _t(66, 140, "Cabinet / Prestataire", 20, 700, I) + _t(66, 166, "Adresse · SIRET", 18, 500, M) + _t(300, 140, "Client", 20, 700, I) + _t(300, 166, "Nom · Adresse", 18, 500, M)
             + f'<rect x="66" y="196" width="418" height="38" rx="8" fill="{A}" opacity=".16"/>' + _t(80, 222, "Désignation", 19, 700, I) + _t(470, 222, "Montant", 19, 700, I, "end"))
    for k, (a, b) in enumerate((("Prestation de conseil", "800,00 €"), ("Déplacement", "120,00 €"), ("Matériel", "80,00 €"))):
        y = 270 + k * 46
        sheet += _t(80, y, a, 20, 500, I) + _t(470, y, b, 20, 600, I, "end") + f'<line x1="66" y1="{y + 14}" x2="484" y2="{y + 14}" stroke="{M}" stroke-opacity=".25"/>'
    sheet += (f'<rect x="190" y="410" width="294" height="56" rx="12" fill="{A}"/>' + _t(210, 446, "Total TTC", 20, 700, d["sur_accent"]) + _t(470, 447, "1 200,00 €", 25, 800, d["sur_accent"], "end"))
    call = ""
    pos = [(95, 110), (265, 265), (440, 440)]
    for n, (txt, (px, py)) in enumerate(zip(notes, pos)):
        y = 90 + n * 150
        call += (f'<path d="M{510} {py} C 560 {py}, 560 {y + 28}, 600 {y + 28}" stroke="{A}" stroke-width="3" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>'
                 f'<circle cx="618" cy="{y + 28}" r="22" fill="{A}"/>' + _t(618, y + 36, str(n + 1), 24, 800, d["sur_accent"], "middle")
                 + _t(654, y + 36, txt, 22, 700, I))
        call += f'<circle cx="{px if False else 510}" cy="{py}" r="7" fill="{A}"/>'
    return _bloc(d, titre, _svg(W - 72, 510, sheet + call))

# ---------------------------------------------------------------- calcul chiffré
def vis_calcul(d, titre, lignes, total, note=""):
    A, I, M = d["accent"], d["ink"], d["muted"]
    rows = "".join(f'<div style="display:flex;align-items:baseline;gap:14px;font-size:34px;margin-top:20px"><span style="font-weight:600">{e(a)}</span>'
                   f'<span style="flex:1;border-bottom:3px dotted {M};opacity:.45;transform:translateY(-6px)"></span><span style="font-weight:700;font-variant-numeric:tabular-nums">{e(b)}</span></div>' for a, b in lignes)
    tot = (f'<div style="display:flex;justify-content:space-between;align-items:center;margin-top:34px;background:{A};color:{d["sur_accent"]};border-radius:18px;padding:22px 30px">'
           f'<span style="font-weight:800;font-size:32px">{e(total[0])}</span><span style="font-weight:900;font-size:56px;font-family:{d["titres"]}">{e(total[1])}</span></div>')
    nt = f'<div style="margin-top:18px;font-size:26px;color:{M}">{e(note)}</div>' if note else ""
    return _bloc(d, titre, rows + tot + nt, fictif=True)

# ---------------------------------------------------------------- relevé bancaire rapproché
def vis_releve(d, titre="Rapprochement : chaque ligne a sa pièce"):
    A, I, M = d["accent"], d["ink"], d["muted"]
    lignes = [("03/03", "VIREMENT CLIENT DUPONT", "+ 1 200,00 €", True), ("05/03", "CARTE · PAPETERIE LUMIÈRE", "− 42,50 €", True), ("09/03", "PRÉLÈVEMENT ASSURANCE", "− 89,00 €", True), ("14/03", "CARTE · RESTAURANT", "− 64,00 €", False)]
    inner = ""
    for k, (dt, lib, mt, ok) in enumerate(lignes):
        y = 20 + k * 116; col = A if ok else "#E0921A"
        inner += (f'<rect x="0" y="{y}" width="836" height="96" rx="16" fill="#fff" stroke="rgba(0,0,0,.07)"/>' + _t(26, y + 40, dt, 22, 700, M) + _t(26, y + 72, lib, 21, 700, I)
                  + _t(560, y + 58, mt, 28, 800, I, "end", extra='style="font-variant-numeric:tabular-nums"')
                  + f'<circle cx="608" cy="{y + 48}" r="20" fill="{col}"/>'
                  + (f'<path d="M598 {y + 48} l7 7 14 -15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' if ok else _t(608, y + 57, "?", 26, 800, "#fff", "middle"))
                  + _t(640, y + 56, "facture trouvée" if ok else "pièce manquante", 20, 700, col))
    return _bloc(d, titre, _svg(836, 480, inner), fictif=True)

# ---------------------------------------------------------------- flux (étapes illustrées)
def vis_flux(d, titre, etapes, icone):
    A, I, M = d["accent"], d["ink"], d["muted"]
    n = len(etapes); step = (W - 72) / n; inner = ""
    for k, (ic, lab) in enumerate(etapes):
        cx = step * k + step / 2
        inner += (f'<circle cx="{cx}" cy="90" r="64" fill="#fff" stroke="{A}" stroke-width="5" filter="url(#sh)"/><g transform="translate({cx - 34} 56) scale(1.42)">{icone(ic)}</g>'
                  + "".join(_t(cx, 192 + q * 28, part, 23, 700 if q == 0 else 500, I if q == 0 else M, "middle") for q, part in enumerate(lab.split("|"))))
        if k < n - 1:
            x1 = cx + 72; x2 = cx + step - 72
            inner += f'<path d="M{x1} 90 L{x2} 90" stroke="{M}" stroke-width="4" stroke-dasharray="3 10" stroke-linecap="round"/><path d="M{x2 - 12} 78 L{x2} 90 L{x2 - 12} 102" stroke="{M}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        inner += f'<circle cx="{cx - 52}" cy="30" r="17" fill="{A}"/>' + _t(cx - 52, 37, str(k + 1), 20, 800, d["sur_accent"], "middle")
    return _bloc(d, titre, _svg(W - 72, 240, inner))

# ---------------------------------------------------------------- barres
def vis_barres(d, titre, items, unite="€", legende="", h=360, fictif=True):
    A, I, M = d["accent"], d["ink"], d["muted"]
    vmax = max(v for _, v, _ in items); n = len(items); bw = min(120, (W - 72) / n - 36); step = (W - 72) / n; inner = ""
    for k, (lab, v, hi) in enumerate(items):
        cx = step * k + step / 2; bh = (h - 120) * v / vmax; y = h - 70 - bh
        col = A if hi else M
        inner += (f'<rect x="{cx - bw / 2}" y="{y}" width="{bw}" height="{bh}" rx="12" fill="{col}" opacity="{1 if hi else .45}"/>'
                  + _t(cx, y - 14, f"{v:,}".replace(",", " ") + (" " + unite if unite else ""), 28, 800, I, "middle") + _t(cx, h - 30, lab, 21, 700, M, "middle"))
    inner += f'<line x1="0" y1="{h - 70}" x2="{W - 72}" y2="{h - 70}" stroke="{M}" stroke-opacity=".4" stroke-width="2"/>'
    return _bloc(d, titre, _svg(W - 72, h, inner) + (f'<div style="margin-top:6px;font-size:25px;color:{M}">{e(legende)}</div>' if legende else ""), fictif=fictif)

# ---------------------------------------------------------------- anneau
def vis_donut(d, pct, centre, sous, taille=200):
    A, M = d["accent"], d["muted"]; r = taille / 2 - 18; c = 2 * 3.14159 * r
    return (f'<svg width="{taille}" height="{taille}" viewBox="0 0 {taille} {taille}"><circle cx="{taille / 2}" cy="{taille / 2}" r="{r}" fill="none" stroke="{M}" stroke-opacity=".22" stroke-width="20"/>'
            f'<circle cx="{taille / 2}" cy="{taille / 2}" r="{r}" fill="none" stroke="{A}" stroke-width="20" stroke-linecap="round" stroke-dasharray="{c * pct / 100} {c}" transform="rotate(-90 {taille / 2} {taille / 2})"/>'
            f'<text x="{taille / 2}" y="{taille / 2 + 14}" text-anchor="middle" font-size="46" font-weight="800" fill="{d["ink"]}" font-family="{d["titres"]}">{e(centre)}</text></svg>'
            f'<div style="text-align:center;font-weight:700;font-size:24px;margin-top:6px;color:{d["ink"]}">{e(sous)}</div>')

# ---------------------------------------------------------------- semaine type
def vis_semaine(d, titre, jours, mis_en_avant, texte):
    A, I, M = d["accent"], d["ink"], d["muted"]
    tiles = ""
    for jr in jours:
        j, mn = jr[0], jr[1]; il = jr[2] if len(jr) > 2 else None; on = j == mis_en_avant
        pic = f'<div style="display:flex;justify-content:center;margin-top:10px">{IL.svg(il, 70, d)}</div>' if il else ""
        tiles += (f'<div style="flex:1;text-align:center;border-radius:20px;padding:18px 6px;background:{A if on else "rgba(128,128,128,.12)"};color:{d["sur_accent"] if on else I};'
                  f'{"box-shadow:0 12px 26px rgba(0,0,0,.18);transform:translateY(-8px)" if on else ""}"><div style="font-weight:800;font-size:22px;letter-spacing:1px">{j}</div>{pic}'
                  f'<div style="font-weight:900;font-size:{26 if il else 40}px;margin-top:8px;font-family:{d["titres"]}">{e(mn)}</div></div>')
    return _bloc(d, titre, f'<div style="display:flex;gap:12px">{tiles}</div><div style="margin-top:20px;font-size:28px;color:{M}">{e(texte)}</div>', fictif=True)

# ---------------------------------------------------------------- calendrier d'échéances
def vis_calendrier(d, titre, mois, jours_semaine, marques, legende):
    A, I, M = d["accent"], d["ink"], d["muted"]
    cw = (W - 72) / 7; inner = ""
    for k, j in enumerate(("L", "M", "M", "J", "V", "S", "D")): inner += _t(cw * k + cw / 2, 28, j, 22, 800, M, "middle")
    day = 1 - 2  # le mois commence un mercredi (exemple)
    for r in range(5):
        for c in range(7):
            day += 1
            if day < 1 or day > 30: continue
            x = cw * c + cw / 2; y = 90 + r * 66; mk = marques.get(day)
            if mk: inner += f'<circle cx="{x}" cy="{y - 8}" r="29" fill="{A if mk == 1 else "#E0921A"}"/>' + _t(x, y + 2, str(day), 26, 800, "#fff", "middle")
            else: inner += _t(x, y + 2, str(day), 25, 600, I, "middle", extra='opacity=".7"')
    return _bloc(d, f"{titre} · {mois}", _svg(W - 72, 430, inner) + f'<div style="margin-top:4px;font-size:25px;color:{M}">{e(legende)}</div>', fictif=True)

# ---------------------------------------------------------------- venn
def vis_venn(d, titre, a, b, centre, icone_a, icone_b, icone):
    A, I, M = d["accent"], d["ink"], d["muted"]
    inner = (f'<circle cx="300" cy="190" r="170" fill="{A}" opacity=".22"/><circle cx="500" cy="190" r="170" fill="{M}" opacity=".28"/>'
             f'<circle cx="300" cy="190" r="170" fill="none" stroke="{A}" stroke-width="4"/><circle cx="500" cy="190" r="170" fill="none" stroke="{M}" stroke-width="4"/>'
             + _t(215, 150, a, 30, 800, I, "middle") + _t(585, 150, b, 30, 800, I, "middle")
             + f'<g transform="translate(191 176) scale(1.2)">{icone(icone_a)}</g><g transform="translate(554 176) scale(1.2)">{icone(icone_b)}</g>'
             + f'<g transform="translate(372 122) scale(1.1)">{icone("check")}</g>' + _t(400, 232, centre[0], 22, 800, I, "middle") + _t(400, 258, centre[1], 22, 800, I, "middle"))
    return _bloc(d, titre, '<div style="display:flex;justify-content:center">' + _svg(580, 276, inner).replace('viewBox="0 0 580 276"', 'viewBox="0 0 800 380"') + '</div>')

# ---------------------------------------------------------------- hero de couverture (cartes inclinées)
def hero(d, type_="dashboard", icone=None):
    A, I, M, card = d["accent"], d["ink"], d["muted"], d["card"]
    if type_ == "dashboard":
        inner = (f'<g transform="rotate(-6 250 230)" filter="url(#sh)"><rect x="40" y="90" width="330" height="250" rx="22" fill="{card}"/>'
                 + "".join(f'<rect x="{70 + k * 56}" y="{300 - h}" width="38" height="{h}" rx="8" fill="{A}" opacity="{.35 + k * .13}"/>' for k, h in enumerate((70, 110, 90, 150, 190)))
                 + _t(70, 128, "Mon suivi", 24, 800, I) + f'<rect x="70" y="140" width="120" height="8" rx="4" fill="{M}" opacity=".4"/></g>'
                 f'<g transform="rotate(5 560 300)" filter="url(#sh)"><rect x="380" y="150" width="300" height="270" rx="22" fill="{card}"/><circle cx="470" cy="280" r="62" fill="none" stroke="{M}" stroke-opacity=".25" stroke-width="22"/>'
                 f'<circle cx="470" cy="280" r="62" fill="none" stroke="{A}" stroke-width="22" stroke-linecap="round" stroke-dasharray="290 400" transform="rotate(-90 470 280)"/>'
                 + _t(470, 292, "75 %", 30, 800, I, "middle") + _t(550, 252, "Pièces", 22, 700, I) + _t(550, 282, "classées", 22, 700, M) + f'<rect x="550" y="304" width="100" height="10" rx="5" fill="{A}"/><rect x="550" y="326" width="70" height="10" rx="5" fill="{M}" opacity=".4"/></g>'
                 f'<g filter="url(#sh)"><circle cx="720" cy="120" r="52" fill="{A}"/></g><g transform="translate(694 94) scale(1.08)">{icone("check")}</g>')
    else:
        inner = ""
    return _svg(800, 460, inner).replace('width="800" height="460"', 'width="860" height="494"')


# ---------------------------------------------------------------- assiette (répartition)
def vis_assiette(d, titre, parts, centre=""):
    import math
    A, M, I = d["accent"], d["muted"], d["ink"]; cols = [A, d.get("accent2", M), M, I]
    cx, cy, r = 190, 190, 160; ang = -90; inner = f'<circle cx="{cx}" cy="{cy}" r="{r + 24}" fill="{d["card"]}" stroke="{M}" stroke-opacity=".3" stroke-width="3" filter="url(#sh)"/>'
    for k, (lab, pct) in enumerate([(p[0], p[1]) for p in parts]):
        a2 = ang + 360 * pct / 100; x1 = cx + r * math.cos(math.radians(ang)); y1 = cy + r * math.sin(math.radians(ang)); x2 = cx + r * math.cos(math.radians(a2)); y2 = cy + r * math.sin(math.radians(a2))
        inner += f'<path d="M{cx} {cy} L{x1:.1f} {y1:.1f} A{r} {r} 0 {1 if pct > 50 else 0} 1 {x2:.1f} {y2:.1f} Z" fill="{cols[k % 4]}" stroke="{d["card"]}" stroke-width="6"/>'
        mid = math.radians((ang + a2) / 2); inner += _t(cx + r * .6 * math.cos(mid), cy + r * .6 * math.sin(mid) + 10, f"{pct} %", 30, 800, d["sur_accent"] if k == 0 else "#fff", "middle")
        ang = a2
    leg = ""
    for k, p in enumerate(parts):
        y = 90 + k * 90
        il = p[3] if len(p) > 3 else None
        pic = f'<g transform="translate(420 {y - 34}) scale(.68)">{IL.illu(il, d)}</g>' if il else f'<circle cx="440" cy="{y}" r="16" fill="{cols[k % 4]}"/>'
        leg += (pic + f'<rect x="418" y="{y + 36}" width="76" height="6" rx="3" fill="{cols[k % 4]}"/>' * (1 if il else 0) + _t(504 if il else 472, y + 2, p[0], 30, 800, I) + (_t(504 if il else 472, y + 32, p[2], 22, 500, M) if len(p) > 2 and p[2] else ""))
    return _bloc(d, titre, _svg(W - 72, 390, inner + leg))

# ---------------------------------------------------------------- jauge à zones
def vis_jauge(d, titre, zones, valeur, unite="", note="", illu=None):
    I, M = d["ink"], d["muted"]; lo = zones[0][1]; hi = zones[-1][2]; w = W - 72 - 40; inner = ""
    sc = lambda x: 20 + w * (x - lo) / (hi - lo)
    for lab, a, b, col in zones:
        inner += f'<rect x="{sc(a)}" y="110" width="{sc(b) - sc(a)}" height="46" fill="{col}"' + (' rx="23"' if (a == lo or b == hi) else "") + '/>' + _t((sc(a) + sc(b)) / 2, 202, lab, 22, 700, I, "middle")
    x = sc(valeur)
    inner += f'<path d="M{x} 100 l-16 -30 h32z" fill="{I}"/>' + _t(x, 52, f"{valeur} {unite}", 34, 800, I, "middle") + f'<circle cx="{x}" cy="133" r="12" fill="#fff" stroke="{I}" stroke-width="5"/>'
    for lab, a, b, col in zones[:-1]: inner += _t(sc(b), 244, f"{b}", 20, 700, M, "middle")
    if illu: inner += f'<g transform="translate({W - 72 - 150} -4) scale(1.3)">{IL.illu(illu, d)}</g>'
    return _bloc(d, titre, _svg(W - 72, 270, inner) + (f'<div style="margin-top:8px;font-size:25px;color:{M}">{e(note)}</div>' if note else ""), fictif=True)


# ---------------------------------------------------------------- hero « scène » : personnage central + autocollants autour
def hero_scene(d, h, IL_):
    A, A2, card = d["accent"], d.get("accent2", d["accent"]), d["card"]
    inner = f'<circle cx="400" cy="250" r="210" fill="{A}" opacity=".16"/><circle cx="400" cy="250" r="168" fill="{card}" stroke="{A}" stroke-width="6" filter="url(#sh)"/>'
    inner += f'<g transform="translate(262 112) scale(2.76)">{IL_.illu(h.get("centre", "homme"), d)}</g>'
    pos = [(112, 104), (688, 84), (72, 330), (728, 330), (400, 466)]
    for (x, y), nm in zip(pos, h.get("autour", [])):
        inner += f'<circle cx="{x}" cy="{y}" r="74" fill="{card}" stroke="{A2}" stroke-width="5" filter="url(#sh)"/><g transform="translate({x - 52} {y - 52}) scale(1.04)">{IL_.illu(nm, d)}</g>'
    if h.get("badge"): inner += f'<g transform="rotate(-12 640 210)"><circle cx="640" cy="210" r="62" fill="{A2}"/>' + _t(640, 228, h["badge"], 50, 900, d["sur_accent"], "middle", fam=d["titres"]) + '</g>'
    return _svg(800, 560, inner).replace('width="800" height="560"', 'width="700" height="490"')


# ---------------------------------------------------------------- classement illustré (barres + aliments)
def vis_classement(d, titre, items, unite="g", note=""):
    A, A2, I, M = d["accent"], d.get("accent2", d["accent"]), d["ink"], d["muted"]; vmax = max(x[1] for x in items); rows = ""
    medals = ["#F5B301", "#AEB8C6", "#C98A4B"]
    for k, (nom, val, il) in enumerate(items):
        col = medals[k] if k < 3 else M
        rows += (f'<div style="display:flex;align-items:center;gap:18px;margin-top:{0 if k == 0 else 10}px;background:{"rgba(128,128,128,.07)" if k % 2 == 0 else "transparent"};border-radius:22px;padding:8px 16px">'
                 f'<div style="width:52px;height:52px;border-radius:50%;background:{col};color:#fff;font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;flex:none;font-family:{d["titres"]};box-shadow:0 6px 14px rgba(0,0,0,.18)">{k + 1}</div>'
                 f'<div style="flex:none">{IL.svg(il, 92, d)}</div>'
                 f'<div style="flex:1"><div style="font-weight:800;font-size:31px;color:{I}">{e(nom)}</div>'
                 f'<div style="height:22px;border-radius:11px;background:rgba(128,128,128,.18);margin-top:8px;overflow:hidden"><div style="height:100%;width:{100 * val / vmax:.0f}%;border-radius:11px;background:linear-gradient(90deg,{A2},{A})"></div></div></div>'
                 f'<div style="font-weight:900;font-size:40px;color:{I};font-family:{d["titres"]};min-width:110px;text-align:right">{val}<span style="font-size:24px;color:{M};font-weight:700"> {e(unite)}</span></div></div>')
    return _bloc(d, titre, rows + (f'<div style="margin-top:14px;font-size:24px;color:{M}">{e(note)}</div>' if note else ""), fictif=bool(note), tagtxt="Ordres de grandeur")

# ---------------------------------------------------------------- tier list
def vis_tier(d, titre, tiers):
    I, M = d["ink"], d["muted"]; rows = ""
    for k, (lettre, lab, col, ills) in enumerate(tiers):
        pics = "".join(f'<div style="flex:none">{IL.svg(n, 118, d)}</div>' for n in ills)
        rows += (f'<div style="display:flex;margin-top:{0 if k == 0 else 14}px;border-radius:22px;overflow:hidden;box-shadow:0 8px 20px rgba(11,20,51,.10);background:{d["card"]};border:1px solid rgba(0,0,0,.05)">'
                 f'<div style="width:176px;flex:none;background:linear-gradient(160deg,{col},{col}CC);color:#fff;padding:10px 16px;display:flex;flex-direction:column;justify-content:center">'
                 f'<div style="font-weight:900;font-size:62px;line-height:1;font-family:{d["titres"]}">{lettre}</div><div style="font-weight:700;font-size:20px;line-height:1.1;margin-top:4px">{e(lab)}</div></div>'
                 f'<div style="flex:1;display:flex;align-items:center;gap:12px;padding:12px 18px;min-height:144px">{pics}</div></div>')
    return _bloc(d, titre, rows)

# ---------------------------------------------------------------- versus : deux options face à face, critères avec coches
def _mark(kind):
    if kind == "ok": return '<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill="#2FA66A"/><path d="M13 24l7 7 13-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    if kind == "no": return '<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill="#E5384D"/><path d="M15 15l16 16M31 15L15 31" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'
    return '<svg width="46" height="46" viewBox="0 0 46 46"><circle cx="23" cy="23" r="21" fill="#E0921A"/><path d="M14 23h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'

def vis_versus(d, titre, a, b, criteres):
    I, M, A, A2 = d["ink"], d["muted"], d["accent"], d.get("accent2", d["accent"])
    def carte(x, col):
        pics = "".join(f'<div style="margin:0 -6px">{IL.svg(n, 150, d)}</div>' for n in x[1])
        return (f'<div style="flex:1;border-radius:24px;padding:18px 12px 16px;text-align:center;background:linear-gradient(180deg,{col}22,{d["card"]});border:3px solid {col};box-shadow:0 10px 24px rgba(11,20,51,.10)">'
                f'<div style="display:flex;justify-content:center;align-items:flex-end;min-height:150px">{pics}</div>'
                f'<div style="font-weight:900;font-size:30px;margin-top:10px;color:{I};font-family:{d["titres"]};line-height:1.1">{e(x[0])}</div>'
                + (f'<div style="font-size:22px;color:{M};margin-top:4px">{e(x[2])}</div>' if len(x) > 2 else "") + '</div>')
    top = (f'<div style="display:flex;align-items:center;gap:0">{carte(a, A)}<div style="width:74px;height:74px;border-radius:50%;background:{I};color:{d["bg"]};font-weight:900;font-size:30px;display:flex;align-items:center;justify-content:center;margin:0 -22px;z-index:2;flex:none;box-shadow:0 8px 18px rgba(0,0,0,.25)">VS</div>{carte(b, A2)}</div>')
    rows = "".join(f'<div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;background:rgba(128,128,128,.08);border-radius:18px;padding:12px 28px"><div>{_mark(ma)}</div>'
                   f'<div style="font-weight:800;font-size:30px;color:{I};text-align:center;flex:1">{e(lab)}</div><div>{_mark(mb)}</div></div>' for lab, ma, mb in criteres)
    return _bloc(d, titre, top + f'<div style="margin-top:14px">{rows}</div>')

# ---------------------------------------------------------------- schéma du corps avec légendes
def vis_schema_corps(d, titre, centre, callouts):
    A, I, M = d["accent"], d["ink"], d["muted"]; PT = {"ventre": (419, 331), "ventre_g": (340, 345), "ventre_d": (500, 345), "ventre_h": (470, 300), "coeur": (382, 208), "bras": (580, 290), "bras_g": (258, 292), "tete": (419, 78), "jambes": (419, 470)}
    out = f'<g transform="translate(189 24) scale(4.6)">{IL.illu(centre, d)}</g>'; txt = ""
    for k, c in enumerate(callouts):
        left = c["cote"] == "g"; y = c["y"]; px, py = PT[c["point"]]; x0 = 220 if left else 616
        out += (f'<path d="M{x0} {y + 20} H{max(x0 + 24, px - 80) if left else min(x0 - 24, px + 80)} L{px} {py}" stroke="{A}" stroke-width="3" fill="none" stroke-dasharray="3 7" stroke-linecap="round"/>'
                f'<circle cx="{px}" cy="{py}" r="9" fill="{A}" stroke="#fff" stroke-width="3"/>')
        txt += (f'<div style="position:absolute;{"left:0" if left else "right:0"};top:{y}px;width:216px;{"text-align:right" if left else ""}"><div style="display:flex;align-items:center;gap:10px;{"flex-direction:row-reverse" if left else ""}">'
                f'<div style="width:40px;height:40px;border-radius:50%;background:{A};color:{d["sur_accent"]};font-weight:900;font-size:22px;display:flex;align-items:center;justify-content:center;flex:none">{k + 1}</div>'
                f'<div style="font-weight:900;font-size:27px;color:{I};line-height:1.1">{e(c["titre"])}</div></div><div style="font-size:23px;line-height:1.3;color:{M};margin-top:8px">{e(c["texte"])}</div></div>')
    return _bloc(d, titre, f'<div style="position:relative;width:836px;height:600px"><svg width="836" height="600" viewBox="0 0 836 600" style="position:absolute;left:0;top:0;overflow:visible">{out}</svg>{txt}</div>')
