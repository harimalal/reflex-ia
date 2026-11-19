"""Variantes de mise en page du schéma (slide 1) : v1 couloirs verticaux en zigzag, v2 serpent 2x2 de blocs, v3 trois colonnes.
apply(g, nom, S) dessine dans les listes svg/html/html_bg du build (g = globals() du build). Mêmes données, autre configuration."""

def apply(g, name, S):
    if S.get("keep_legend") is None:
      g["legend_html"] = ('<div class="lg"><span style="color:%s">◆</span> décision <span class="sep"></span><span style="color:%s">- - ▶</span> corrections : retour au Rédacteur '
                        '<span class="sep"></span><span style="color:#B5623F">┅</span> système agentique <span class="sep"></span><span style="color:%s">■</span> harnais : lu par tous les agents</div>') % (g["AMBER"], g["ORANGE"], g["PURPLE"])
    if name in ("v4", "v5", "cols", "grid") and "stages" not in S: S = dict(S, stages=stages_from_loop(S))
    {"v1": v1, "v2": v2, "v3": v3, "cols": phases_cols, "grid": phases_grid, "v4": frise, "v5": cascade}[name](g, S)

def stages_from_loop(S):
    T, R, P = "#0E9AA7", "#E5538A", "#8B5CF6"
    a = lambda x: (x[0], x[1], "a", x[2]); h = lambda x: (x[0], x[1], "h", None)
    return [dict(name="ANALYSER", col=T, items=[a(S["a1"]), a(S["a2"]), h(S["hv"])]),
            dict(name="RÉDIGER EN BOUCLE", col=R, items=[a(S["w"]), a(S["c"]), a(S["v"]), (S["dec"][0] + " ?", "non : retour, 3 tours max", "d", None)]),
            dict(name=S["b4"], col=P, items=[a(S["asm"]), h(S["h2"]), h(S["h3"])])]

def _panel(g, x, y, w, h, col, num, label):
    g["html_bg"].append(f'<div class="band" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;border:0;background:color-mix(in srgb,{col} {g["PCT"]}%,#fff)"></div>')
    g["html"].append(f'<div style="position:absolute;left:{x}px;top:{y - 17}px;width:{w}px;display:flex;justify-content:center"><span class="ct2" style="background:{col}">{label}</span></div>')
    if num: g["html"].append(f'<div class="numc" style="left:{x + 10}px;top:{y - 13}px;background:{col}">{num}</div>')

def _outs(g, S, x, y, w, cols, gap=12):
    """cartes de sortie (style .pc) en grille cols colonnes"""
    for i, (t, s_, n, w_) in enumerate(S["outs"]):
        cx = x + (i % cols) * (w + gap); cy = y + (i // cols) * (80 + gap)
        g["html"].append(f'<div class="pc" style="left:{cx}px;top:{cy}px;width:{w}px"><b>{t}</b><i>{s_}</i><span><img src="{g["L"][n]}">{w_}</span></div>')

def _encl(g, d, label_xy):
    g["svg"].append(f'<path d="{d}" fill="none" stroke="#B5623F" stroke-width="3.2" stroke-dasharray="18 10" stroke-linejoin="round" opacity=".95"/>')
    g["html"].append(f'<div class="encl" style="position:absolute;height:24px;padding:0 12px;border-radius:12px;background:#fff;color:#0B1433;font-size:11.5px;font-weight:700;letter-spacing:.7px;display:flex;align-items:center;box-shadow:0 2px 8px rgba(11,20,51,.1);left:{label_xy[0]}px;top:{label_xy[1]}px">SYSTÈME AGENTIQUE · CLAUDE CODE</div>')

def _inputs(g, S, x, y, w, pitch):
    for i, (t, s_, ic) in enumerate(S["inputs"]):
        g["card"](x, y + i * pitch, w, 58, t, s_, g["BLUE"], icons=(ic,))

# ---------------------------------------------------------------- V1 : couloirs verticaux, agents à gauche / vous à droite, zigzag
def v1(g, S):
    card, arrow, B, T, R, P, G, O, N = g["card"], g["path_arrow"], g["BLUE"], g["TEAL"], g["ROSE"], g["PURPLE"], g["GREEN"], g["ORANGE"], g["NAVY"]
    X = 56; W = 224; AX, AW = 336, 236; HX, HW = 604, 210; y0, pt = 322, 90
    Y = lambda r: y0 + r * pt
    # panneau entrées
    _panel(g, 50, 296, 240, 318, B, 1, "ENTRÉES"); _inputs(g, S, 58, 332, 224, 68)
    # enveloppe pointillée autour du système
    _encl(g, "M312 290 L840 290 L840 1130 L312 1130 Z", (332, 277))
    # voies : en-têtes
    for x, w, col, lab in ((AX, AW, T, "AGENTS"), (HX, HW, P, "VOUS")):
        g["html"].append(f'<div style="position:absolute;left:{x}px;top:{300}px;width:{w}px;text-align:center"><span class="ct2" style="background:{col};display:inline-flex">{lab}</span></div>')
    a1, a2, hv, w_, c_, v_, asm, h2, h3 = S["a1"], S["a2"], S["hv"], S["w"], S["c"], S["v"], S["asm"], S["h2"], S["h3"]
    card(AX, Y(0) + 12, AW, 58, a1[0], a1[1], T, model=a1[2], icons=("claude",))
    card(AX, Y(1) + 12, AW, 58, a2[0], a2[1], T, model=a2[2], icons=("claude",))
    card(HX, Y(2) + 12, HW, 58, hv[0], hv[1], P, icons=("user",))
    card(AX, Y(3) + 12, AW, 58, w_[0], w_[1], R, model=w_[2], icons=("claude",))
    card(AX, Y(4) + 12, AW, 58, c_[0], c_[1], R, model=c_[2], icons=("claude",))
    card(AX, Y(5) + 12, AW, 58, v_[0], v_[1], R, model=v_[2], icons=("claude",))
    card(AX, Y(6) + 12, AW, 58, asm[0], asm[1], P, model=asm[2], icons=("claude",))
    card(HX, Y(7) + 12, HW, 58, h2[0], h2[1], P, icons=("user",))
    card(HX, Y(8) + 12, HW, 58, h3[0], h3[1], P, icons=("user",))
    ay = lambda r: Y(r) + 12
    g["diamond"](HX + HW // 2, ay(5) + 29, S["dec"][0], S["dec"][1], d=84)
    mid = lambda r: ay(r) + 58 + 16
    arrow([(290, 351), (AX, 351)], B)
    arrow([(AX + AW // 2, ay(0) + 58), (AX + AW // 2, ay(1))], T)
    arrow([(AX + AW // 2, ay(1) + 58), (AX + AW // 2, ay(2) + 29), (HX, ay(2) + 29)], T)
    arrow([(HX + HW // 2, ay(2) + 58), (HX + HW // 2, mid(2)), (AX + AW // 2, mid(2)), (AX + AW // 2, ay(3))], N); g["smalllab"](AX + AW // 2 + 10, mid(2) - 22, "plan validé", N)
    arrow([(AX + AW // 2, ay(3) + 58), (AX + AW // 2, ay(4))], R); arrow([(AX + AW // 2, ay(4) + 58), (AX + AW // 2, ay(5))], R)
    arrow([(AX + AW, ay(5) + 29), (HX + HW // 2 - 42, ay(5) + 29)], R)
    arrow([(HX + HW // 2, ay(5) + 29 - 42), (HX + HW // 2, ay(3) + 29), (AX + AW, ay(3) + 29)], O, "7 7", 4); g["smalllab"](582, ay(4) + 4, "non : 3 tours max", O)
    arrow([(HX + HW // 2, ay(5) + 29 + 42), (HX + HW // 2, mid(5) + 2), (AX + AW // 2, mid(5) + 2), (AX + AW // 2, ay(6))], G, w=5); g["smalllab"](AX + AW // 2 + 14, mid(5) - 20, S["yes"], G)
    arrow([(AX + AW // 2, ay(6) + 58), (AX + AW // 2, mid(6)), (HX + HW // 2, mid(6)), (HX + HW // 2, ay(7))], P)
    arrow([(HX + HW // 2, ay(7) + 58), (HX + HW // 2, ay(8))], P)
    # sorties
    _panel(g, 838, 640, 192, 540, G, 5, "SORTIES")
    for i, (t, s_, n, w_x) in enumerate(S["outs"]):
        g["html"].append(f'<div class="pc" style="left:850px;top:{660 + i * 128}px;width:168px;height:110px"><b>{t}</b><i>{s_}</i><span><img src="{g["L"][n]}">{w_x}</span></div>')
    arrow([(HX + HW, ay(8) + 29), (838, ay(8) + 29)], G, w=5)
    # harnais
    _panel(g, 50, 700, 240, 300, P, None, "HARNAIS")
    g["html"].append(f'<div style="position:absolute;left:62px;top:722px;width:216px;font-size:14.5px;line-height:1.35;color:#262B4A;font-weight:600">Deux fichiers lus par <b>tous</b> les agents avant chaque mission.</div>')
    card(62, 790, 216, 58, "CLAUDE.md", "vos règles, interdits", P, icons=("doc",)); card(62, 870, 216, 58, "learnings.md", "ce qui est corrigé", P, icons=("doc",))
    arrow([(290, 840), (312, 840)], P, "5 5", 3)

# ---------------------------------------------------------------- V2 : serpent 2x2 de blocs enchaînés
def v2(g, S):
    card, arrow, B, T, R, P, G, O, N = g["card"], g["path_arrow"], g["BLUE"], g["TEAL"], g["ROSE"], g["PURPLE"], g["GREEN"], g["ORANGE"], g["NAVY"]
    LX, RX, BW = 50, 562, 468
    _panel(g, LX, 310, BW, 346, B, 1, "ENTRÉES"); _inputs(g, S, LX + 22, 350, BW - 44, 72)
    _panel(g, RX, 310, BW, 346, T, 2, "ANALYSER")
    a1, a2, hv, w_, c_, v_, asm, h2, h3 = S["a1"], S["a2"], S["hv"], S["w"], S["c"], S["v"], S["asm"], S["h2"], S["h3"]
    CW = BW - 44
    for i, (cd, col, mdl, ic) in enumerate(((a1, T, a1[2], "claude"), (a2, T, a2[2], "claude"), (hv, P, None, "user"))):
        card(RX + 22, 352 + i * 100, CW, 58, cd[0], cd[1], col, model=mdl, icons=(ic,))
        if i < 2: arrow([(RX + BW // 2, 410 + i * 100), (RX + BW // 2, 452 + i * 100)], T if i == 0 else P)
    _panel(g, RX, 716, BW, 396, R, 3, "RÉDIGER EN BOUCLE")
    cw = 330
    for i, cd in enumerate((w_, c_, v_)):
        card(RX + 22, 758 + i * 104, cw, 58, cd[0], cd[1], R, model=cd[2], icons=("claude",))
        if i < 2: arrow([(RX + 22 + cw // 2, 816 + i * 104), (RX + 22 + cw // 2, 862 + i * 104)], R)
    dcx, dcy = RX + BW - 56, 758 + 2 * 104 + 29
    g["diamond"](dcx, dcy, S["dec"][0], S["dec"][1], d=84)
    arrow([(RX + 22 + cw, dcy), (dcx - 42, dcy)], R)
    arrow([(dcx, dcy - 42), (dcx, 758 + 29), (RX + 22 + cw, 758 + 29)], O, "7 7", 4); g["smalllab"](dcx - 120, 834, "non : corrections", O); g["smalllab"](dcx - 120, 856, "3 tours max", O)
    _panel(g, LX, 716, BW, 396, P, 4, S["b4"])
    for i, (cd, mdl, ic) in enumerate(((asm, asm[2], "claude"), (h2, None, "user"), (h3, None, "user"))):
        card(LX + 22, 758 + i * 104, CW, 58, cd[0], cd[1], P, model=mdl, icons=(ic,))
        if i < 2: arrow([(LX + BW // 2, 816 + i * 104), (LX + BW // 2, 862 + i * 104)], P)
    # chaînage des blocs
    arrow([(LX + BW, 480), (RX, 480)], B, w=5)
    arrow([(RX + BW // 2, 656), (RX + BW // 2, 716)], N, w=5); g["smalllab"](RX + BW // 2 + 12, 664, "plan validé", N)
    arrow([(RX, 787), (LX + BW, 787)], G, w=5); g["smalllab"](LX + BW + 12, 758, "oui", G)
    # enveloppe en L autour du système (blocs 2, 3, 4)
    _encl(g, f"M{RX - 14} 296 L{RX + BW + 14} 296 L{RX + BW + 14} 1126 L{LX - 14} 1126 L{LX - 14} 702 L{RX - 14} 702 Z", (600, 1114))
    # sorties
    _panel(g, LX, 1160, 980, 96, G, 5, "SORTIES")
    for i, (t, s_, n, w_x) in enumerate(S["outs"]):
        g["html"].append(f'<div class="pc" style="left:{LX + 16 + i * 241}px;top:{1170}px;width:226px;height:76px"><b>{t}</b><i>{s_}</i><span><img src="{g["L"][n]}">{w_x}</span></div>')
    arrow([(LX + BW // 2, 1112), (LX + BW // 2, 1160)], G, w=5)

# ---------------------------------------------------------------- V3 : trois colonnes verticales (préparer / produire / livrer)
def v3(g, S):
    card, arrow, B, T, R, P, G, O, N = g["card"], g["path_arrow"], g["BLUE"], g["TEAL"], g["ROSE"], g["PURPLE"], g["GREEN"], g["ORANGE"], g["NAVY"]
    CW, GAP, X0 = 306, 31, 50
    xs = [X0 + i * (CW + GAP) for i in range(3)]
    cw = CW - 36
    a1, a2, hv, w_, c_, v_, asm, h2, h3 = S["a1"], S["a2"], S["hv"], S["w"], S["c"], S["v"], S["asm"], S["h2"], S["h3"]
    # colonne 1 : entrées + analyser
    _panel(g, xs[0], 300, CW, 930, B, None, "1 · PRÉPARER")
    g["html"].append(f'<div style="position:absolute;left:{xs[0] + 18}px;top:318px;font-size:13px;font-weight:800;letter-spacing:1px;color:{B}">ENTRÉES</div>')
    _inputs(g, S, xs[0] + 18, 344, cw, 68)
    arrow([(xs[0] + CW // 2, 604), (xs[0] + CW // 2, 676)], B, w=5)
    g["html"].append(f'<div style="position:absolute;left:{xs[0] + 18}px;top:650px;font-size:13px;font-weight:800;letter-spacing:1px;color:{T}">ANALYSER · SYSTÈME AGENTIQUE</div>')
    for i, (cd, col, mdl, ic) in enumerate(((a1, T, a1[2], "claude"), (a2, T, a2[2], "claude"), (hv, P, None, "user"))):
        card(xs[0] + 18, 690 + i * 112, cw, 58, cd[0], cd[1], col, model=mdl, icons=(ic,))
        if i < 2: arrow([(xs[0] + CW // 2, 748 + i * 112), (xs[0] + CW // 2, 802 + i * 112)], T if i == 0 else P)
    # colonne 2 : boucle
    _panel(g, xs[1], 300, CW, 930, R, None, "2 · PRODUIRE EN BOUCLE")
    for i, cd in enumerate((w_, c_, v_)):
        card(xs[1] + 18, 380 + i * 118, cw, 58, cd[0], cd[1], R, model=cd[2], icons=("claude",))
        if i < 2: arrow([(xs[1] + CW // 2, 438 + i * 118), (xs[1] + CW // 2, 498 + i * 118)], R)
    dcx, dcy = xs[1] + CW // 2, 380 + 2 * 118 + 58 + 90
    arrow([(dcx, 380 + 2 * 118 + 58), (dcx, dcy - 42)], R)
    g["diamond"](dcx, dcy, S["dec"][0], S["dec"][1], d=84)
    arrow([(dcx + 42, dcy), (xs[1] + CW - 8, dcy), (xs[1] + CW - 8, 409), (xs[1] + CW - 18, 409)], O, "7 7", 4)
    g["smalllab"](xs[1] + 22, dcy - 46, "non : corrections", O); g["smalllab"](xs[1] + 22, dcy - 26, "3 tours max", O)
    g2 = xs[1] + CW + 16
    arrow([(dcx, dcy + 42), (dcx, dcy + 56), (g2, dcy + 56), (g2, 373), (xs[2] + 18, 373)], G, w=5); g["smalllab"](xs[1] + 22, dcy + 64, S["yes"], G)
    g["html"].append(f'<div style="position:absolute;left:{xs[1] + 18}px;top:{dcy + 140}px;width:{cw}px;font-size:14px;line-height:1.35;color:#262B4A;font-weight:600">Chaque tour, le Vérificateur renvoie 3 corrections au plus. Au 3e tour sans accord, le dossier revient à vous.</div>')
    # colonne 3 : finaliser + sorties
    _panel(g, xs[2], 300, CW, 930, P, None, "3 · FINALISER ET LIVRER")
    for i, (cd, mdl, ic) in enumerate(((asm, asm[2], "claude"), (h2, None, "user"), (h3, None, "user"))):
        card(xs[2] + 18, 344 + i * 100, cw, 58, cd[0], cd[1], P, model=mdl, icons=(ic,))
        if i < 2: arrow([(xs[2] + CW // 2, 402 + i * 100), (xs[2] + CW // 2, 444 + i * 100)], P)
    arrow([(xs[2] + CW // 2, 602), (xs[2] + CW // 2, 690)], G, w=5)
    g["html"].append(f'<div style="position:absolute;left:{xs[2] + 18}px;top:660px;font-size:13px;font-weight:800;letter-spacing:1px;color:{G}">SORTIES</div>')
    for i, (t, s_, n, w_x) in enumerate(S["outs"]):
        g["html"].append(f'<div class="pc" style="left:{xs[2] + 18}px;top:{706 + i * 124}px;width:{cw}px;height:108px"><b>{t}</b><i>{s_}</i><span><img src="{g["L"][n]}">{w_x}</span></div>')
    # enchaînement des colonnes
    gx = xs[0] + CW + 15
    arrow([(xs[0] + 18 + cw, 943), (gx, 943), (gx, 409), (xs[1] + 18, 409)], N, w=4); g["smalllab"](xs[0] + 30, 1002, "plan validé : on rédige", N)
    _encl(g, f"M42 636 L379 636 L379 292 L1038 292 L1038 640 L709 640 L709 1238 L42 1238 Z", (60, 1226))


# ================================================================ variantes par phases (sans boucle de décision) : S["stages"] = [dict(name, col, items=[(titre, sous-titre, kind, model|icône)])]
def _item(g, x, y, w, it, col, h=54):
    t, sub, kind, extra = it
    if kind == "a": g["card"](x, y, w, h, t, sub, col, model=extra, icons=("claude",))
    elif kind == "h": g["card"](x, y, w, h, t, sub, g["PURPLE"], icons=("user",))
    elif kind == "d": g["card"](x, y, w, h, "◆ " + t, sub, "#E0921A", icons=())
    else: g["card"](x, y, w, h, t, sub, col, icons=(extra,))

def _strip_inputs(g, S):
    _panel(g, 50, 296, 980, 106, g["BLUE"], 1, "ENTRÉES")
    for i, (t, s_, ic) in enumerate(S["inputs"]):
        g["card"](66 + i * 241, 334, 226, 58, t, s_, g["BLUE"], icons=(ic,))

def _strip_outs(g, S, y, num):
    _panel(g, 50, y, 980, 118, g["GREEN"], num, "SORTIES")
    for i, (t, s_, n, w_) in enumerate(S["outs"]):
        g["html"].append(f'<div class="pc" style="left:{66 + i * 241}px;top:{y + 30}px;width:226px"><b>{t}</b><i>{s_}</i><span><img src="{g["L"][n]}">{w_}</span></div>')

def phases_cols(g, S):
    arrow, N, G = g["path_arrow"], g["NAVY"], g["GREEN"]
    _strip_inputs(g, S)
    st = S["stages"]; n = len(st); CW = 306; GAP = 31; PY, PH = 462, 560
    xs = [50 + i * (CW + GAP) for i in range(n)]
    _encl(g, f"M38 {PY - 22} L1042 {PY - 22} L1042 {PY + PH + 14} L38 {PY + PH + 14} Z", (60, PY - 35))
    first, last = {}, {}
    for k, sg in enumerate(st):
        _panel(g, xs[k], PY, CW, PH, sg["col"], k + 2, sg["name"])
        for i, it in enumerate(sg["items"]):
            m_ = len(sg["items"]); pit = min(120, (PH - 44 - 54 - 16) // max(1, m_ - 1))
            y = PY + 44 + i * pit
            _item(g, xs[k] + 18, y, CW - 36, it, sg["col"])
            if i < m_ - 1: arrow([(xs[k] + CW // 2, y + 54), (xs[k] + CW // 2, y + pit)], sg["col"])
            if i == 0: first[k] = y + 27
            last[k] = y + 27
    arrow([(PY - 22 + 0 and 0 or 550, 402), (550, PY)], g["BLUE"], w=5) if False else arrow([(540, 402), (540, PY - 22)], g["BLUE"], w=5)
    for k in range(n - 1):
        gx = xs[k] + CW + GAP // 2 + 0
        arrow([(xs[k] + CW - 18, last[k]), (gx, last[k]), (gx, first[k + 1]), (xs[k + 1] + 18, first[k + 1])], N, w=4)
        if S.get("relay"): g["smalllab"](xs[k] + 20, last[k] + 38, S["relay"][k], N)
    for k in (0, 2) if n == 3 else ():
        pass
    arrow([(xs[1] + CW // 2, PY + PH + 14), (xs[1] + CW // 2, PY + PH + 60)], G, w=5)
    _strip_outs(g, S, PY + PH + 62, n + 2)

def phases_grid(g, S):
    arrow, N, G = g["path_arrow"], g["NAVY"], g["GREEN"]
    _strip_inputs(g, S)
    st = S["stages"]; BW = 468; LX, RX = 50, 562
    r1, r2 = 452, 808; h1, h2 = 330, 262
    pos = [(LX, r1, h1), (RX, r1, h1), (RX, r2, h2), (LX, r2, h2)]
    for k, sg in enumerate(st):
        x, y, h = pos[k]
        _panel(g, x, y, BW, h, sg["col"], k + 2, sg["name"])
        for i, it in enumerate(sg["items"]):
            yy = y + 40 + i * 74
            _item(g, x + 22, yy, BW - 44, it, sg["col"])
            if i < len(sg["items"]) - 1: arrow([(x + BW // 2, yy + 54), (x + BW // 2, yy + 74)], sg["col"])
    _encl(g, f"M{LX - 12} {r1 - 24} L{RX + BW + 12} {r1 - 24} L{RX + BW + 12} {r2 + h2 + 12} L{LX - 12} {r2 + h2 + 12} Z", (70, r1 - 37))
    arrow([(540, 402), (540, r1 - 24)], g["BLUE"], w=5) if False else arrow([(LX + BW // 2, 402), (LX + BW // 2, r1)], g["BLUE"], w=5)
    arrow([(LX + BW, r1 + 150), (RX, r1 + 150)], N, w=5)
    arrow([(RX + BW // 2, r1 + h1), (RX + BW // 2, r2)], N, w=5)
    arrow([(RX, r2 + 120), (LX + BW, r2 + 120)], N, w=5)
    if S.get("relay"):
        for (x, y, t) in S["relay"]: g["smalllab"](x, y, t, N)
    arrow([(LX + BW // 2, r2 + h2 + 12), (LX + BW // 2, r2 + h2 + 46)], G, w=5)
    _strip_outs(g, S, r2 + h2 + 48, 6)


def frise(g, S):
    """frise verticale : une ligne centrale, les étapes alternent à gauche et à droite"""
    arrow, N, G = g["path_arrow"], g["NAVY"], g["GREEN"]
    _strip_inputs(g, S)
    y = 432; dots = []
    pit, ch, gap = 56, 48, 36
    _encl(g, "M38 420 L1042 420 L1042 1110 L38 1110 Z", (70, 407))
    g["svg"].append('<line x1="540" y1="426" x2="540" y2="1106" stroke="#C9CFEA" stroke-width="6" stroke-linecap="round"/>')
    arrow([(540, 402), (540, 432)], g["BLUE"], w=5)
    i = 0
    for k, sg in enumerate(S["stages"]):
        g["html"].append(f'<div style="position:absolute;left:380px;top:{y}px;width:320px;display:flex;justify-content:center"><span class="ct2" style="background:{sg["col"]}">{k + 2} · {sg["name"]}</span></div>')
        y += gap
        for it in sg["items"]:
            left = i % 2 == 0
            x = 62 if left else 598
            _item(g, x, y, 420, it, sg["col"], h=ch)
            cy = y + ch // 2
            g["svg"].append(f'<path d="M{x + 420 if left else x} {cy} L540 {cy}" stroke="{sg["col"]}" stroke-width="3" opacity=".7"/><circle cx="540" cy="{cy}" r="9" fill="{sg["col"]}" stroke="#fff" stroke-width="3"/>')
            y += pit; i += 1
    _strip_outs(g, S, 1126, len(S["stages"]) + 2)
    arrow([(540, 1110), (540, 1138)], G, w=5)

def cascade(g, S):
    """escalier : les étapes se décalent vers la droite, deux cartes par ligne ; harnais en haut à droite"""
    arrow, N, G, P = g["path_arrow"], g["NAVY"], g["GREEN"], g["PURPLE"]
    _strip_inputs(g, S)
    st = S["stages"]; n = len(st); PW = 650; offs = [50 + k * (330 // max(1, n - 1)) for k in range(n)]
    y = 452; tops = []
    _encl(g, "M38 424 L1042 424 L1042 1118 L38 1118 Z", (70, 411))
    arrow([(150, 402), (150, y + 36)], g["BLUE"], w=5) if False else arrow([(offs[0] + 100, 402), (offs[0] + 100, 424)], g["BLUE"], w=5)
    for k, sg in enumerate(st):
        rows = (len(sg["items"]) + 1) // 2; ph = 42 + rows * 72
        _panel(g, offs[k], y, PW, ph, sg["col"], k + 2, sg["name"])
        for i, it in enumerate(sg["items"]):
            cx = offs[k] + 20 + (i % 2) * 310; cy = y + 34 + (i // 2) * 72
            _item(g, cx, cy, 300, it, sg["col"], h=54)
        tops.append((y, ph))
        y += ph + 44
    for k in range(n - 1):
        yb = tops[k][0] + tops[k][1]
        x = offs[k + 1] + 60
        arrow([(x, yb), (x, tops[k + 1][0])], N, w=5)
    # harnais (en haut à droite, vide à côté de l'étape 1)
    _panel(g, 790, 470, 240, 190, P, None, "HARNAIS")
    g["card"](802, 502, 216, 52, "CLAUDE.md", "règles, interdits", P, icons=("doc",)); g["card"](802, 566, 216, 52, "learnings.md", "ce qui est corrigé", P, icons=("doc",))
    g["html"].append('<div style="position:absolute;left:802px;top:624px;width:216px;font-size:12.5px;line-height:1.3;font-weight:600;color:#262B4A">Lus par tous les agents</div>')
    last = tops[-1]
    # note à gauche, sous l'escalier
    g["html"].append(f'<div style="position:absolute;left:62px;top:{tops[min(2, n - 1)][0] + 24}px;width:290px;font-size:14px;line-height:1.4;font-weight:600;color:#262B4A">Chaque étape passe la main à la suivante. Vous gardez la décision aux points humains : rien ne sort sans vous.</div>')
    arrow([(offs[-1] + 325, last[0] + last[1]), (offs[-1] + 325, 1126)], G, w=5)
    _strip_outs(g, S, 1126, n + 2)
