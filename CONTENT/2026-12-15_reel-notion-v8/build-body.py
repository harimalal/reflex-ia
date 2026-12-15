import re
src = open('../2026-12-11_reel-notion-second-cerveau/scenes22-body.js', encoding='utf-8').read()
def rep(old, new, count=1):
    global src
    assert old in src, old[:70]
    src = src.replace(old, new) if count == 0 else src.replace(old, new, count)

# ---- en-tête, constantes, fonds (charte C) ----
i0 = src.index("OUV.pillY = 1692;"); i1 = src.index("const NI = ")
head = '''/* ===== reel n°22 v8 « Notion + Claude, ton second cerveau » (15/12/2026) — CHARTE C (verre bleu/lavande, planche 30).
   Fond #F3F6FB + halos, verre dépoli, surlignage pastel #CFE3FB, AUCUN jaune (sauf le curseur pixel), aucune ombre colorée.
   Hook : le résumé du matin d'abord. Pour chaque usage : la commande s'écrit dans le champ de Claude, puis la page Notion se construit en direct. ===== */
OUV.pillY = 1560;
Object.assign(TOOLS, { claude: ['Claude', 'logo'], notion: ['Notion', 'logo'], googledrive: ['Google Drive', 'logo'], gmail: ['Gmail', 'logo'], googlecalendar: ['Google Agenda', 'logo'] });
const BG22 = ['#F3F6FB', 'rgba(127,178,245,.24)', 'rgba(200,170,235,.20)'];
['intro', 'hook', 'matin', 'tout', 'notion', 'connexion', 'cerveau', 'cta'].forEach(k => ORIG[k] = BG22);
/* verre dépoli : plaque posée derrière les fenêtres (plan arrière) */
const GLASS = 'background:rgba(255,255,255,.58);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);border:3px solid #fff;box-shadow:0 60px 80px -30px rgba(40,38,34,.30),0 10px 24px -8px rgba(40,38,34,.14)';
const plaque = (root, x = 12, y = 418, w = 1056, h = 1120) => { const e = bx(root, x, y, w, h, 'border-radius:60px;z-index:2;' + GLASS); e.dataset.bleed = ''; return e; };
'''
src = src[:i0] + head + src[i1:]
rep("OR22 = '#D97757', G22 = '#0E8F5F', VI22 = '#6C5CE7', R22 = '#E5383B';", "OR22 = '#D97757', G22 = '#2E9E72', VI22 = '#6FA3EC', R22 = '#E5383B';")
rep("jaune: ['#FDECC8', '#402C1B']", "jaune: ['#F9E3D2', '#49290E']")
# ombres neutres, lueurs bleues
src = src.replace('rgba(20,15,50,', 'rgba(40,38,34,').replace('rgba(15,16,32,.42)', 'rgba(27,26,24,.30)')
src = src.replace('rgba(217,119,87,.55) 0%,rgba(217,119,87,.18) 40%,rgba(217,119,87,0) 68%', 'rgba(127,178,245,.45) 0%,rgba(127,178,245,.16) 40%,rgba(127,178,245,0) 68%')
src = src.replace('rgba(217,119,87,.45)', 'rgba(40,38,34,.28)')
rep('stroke="${OR22}" stroke-width="3" stroke-dasharray="7 9"', 'stroke="${VI22}" stroke-width="3" stroke-dasharray="7 9"')
rep("border:6px solid #FFD93B;box-shadow:0 0 30px rgba(255,217,59,.7)", "border:6px solid #7FB2F5;box-shadow:0 0 30px rgba(127,178,245,.6)")
rep("'rgba(108,92,231,.30)'", "'rgba(127,178,245,.55)'")
src = src.replace('makeHand(', 'makePixelCursor(')
# fenêtres Notion : plaque de verre derrière chaque fenêtre
rep("  const wd = bx(root, NWX, y, NWW, h, 'background:#fff;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); wd.dataset.bleed = '';",
    "  plaque(root, NWX - 26, y - 24, NWW + 52, h + 48);\n  const wd = bx(root, NWX, y, NWW, h, 'background:#fff;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); wd.dataset.bleed = '';")

# ---- scène hook (nouvelle) ----
hook = r'''
/* ----- 1 — hook : le résumé du matin D'ABORD ; Notion barrée sur « jamais » ; grand zoom collé à la phrase ----- */
scene('hook', ['Ton matin sans Notion'], (root, m) => {
  const s = S(m, 's0'); const tJ = wt(s, 'jamais'), tM = wt(s, 'matin');
  const hd = titres(root, [['Ton matin sans ' + kc('Notion'), m.start + .05]]);
  /* plan arrière : l'espace Notion, complexe, en cartes de verre inclinées */
  const BK = [['@people', 'CRM clients', -70, 560, -9], ['@cal', 'Calendrier', 770, 520, 8], ['@check', 'Projets', -90, 1130, 7], ['@chart', 'Suivi d’activité', 790, 1110, -7]];
  const bk = BK.map(([e, n, x, y, r], i) => { const c = bx(root, x, y, 360, 320, `border-radius:40px;z-index:3;transform-origin:50% 50%;${GLASS}`); c.dataset.bleed = '';
    const ic = img(c, `assets/emoji/${EJN[e]}.png`); ic.style.cssText += ';position:absolute;left:26px;top:24px;width:46px;height:46px'; bx(c, 86, 36, 170 - i * 10, 22, 'border-radius:11px;background:rgba(27,26,24,.78)');
    [0, 1, 2, 3].forEach(k => bx(c, 26, 104 + k * 52, [300, 250, 280, 200][k], 30, 'border-radius:10px;background:rgba(255,255,255,.9)')); return { c, r, a: m.start + .05 + i * .08 }; });
  /* plan central : la fenêtre de Claude avec le résumé */
  const stage = bx(root, 0, 0, 1080, 1920, 'z-index:6'); stage.dataset.bleed = '';
  const W = bx(stage, 40, 520, 1000, 900, 'background:#FAF9F5;border-radius:30px;box-shadow:0 40px 80px -24px rgba(40,38,34,.34),0 10px 24px -8px rgba(40,38,34,.16);overflow:hidden'); W.dataset.bleed = '';
  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });
  logoAt(top, 'claude', 130, 14, 36); T(top, 'Claude', 176, 0, 200, 64, `font:700 26px/1 ${NFONT};color:#1F1E1D`);
  const ub = bx(W, 360, 100, 610, 90, 'border-radius:26px;background:#EFE9E1'); T(ub, 'Qu’est-ce que j’ai à faire aujourd’hui ?', 24, 0, 570, 90, `font:600 28px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`);
  const ans = bx(W, 30, 230, 940, 620, 'border-radius:24px;background:#fff;box-shadow:0 10px 30px -10px rgba(40,38,34,.18)');
  logoAt(ans, 'claude', 26, 24, 50); T(ans, 'Bonjour ! Voici ta journée :', 92, 20, 800, 60, `font:700 34px/1 ${NFONT};color:#1F1E1D`);
  const LI = [['@check', '3 tâches à finir dans tes projets'], ['@people', 'Relancer Café des Arts'], ['@cal', 'Publier le reel Notion à 18 h'], ['@memo', 'Envoyer le devis à Studio Lumen']];
  const li = LI.map(([e, t], i) => { const r = bx(ans, 30, 112 + i * 118, 880, 100, `border-radius:16px;background:${i % 2 ? '#fff' : '#F5F8FD'}`);
    T(r, e, 14, 0, 60, 100, 'justify-content:center;font:400 38px/1 "Noto Color Emoji",sans-serif'); T(r, t, 90, 0, 780, 100, `font:600 32px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`); return r; });
  /* plan avant : la tuile Notion, qui se barre sur « jamais » */
  const nt = bx(root, 70, 420, 250, 250, 'border-radius:60px;background:#fff;z-index:12;box-shadow:0 40px 60px -20px rgba(40,38,34,.32),0 8px 18px -6px rgba(40,38,34,.16)'); nt.dataset.bleed = ''; logoAt(nt, 'notion', 50, 50, 150);
  const nx = mk(root, 'abs', `<svg viewBox="0 0 100 100" width="100%" height="100%"><line x1="14" y1="86" x2="86" y2="14" stroke="${R22}" stroke-width="9" stroke-linecap="round"/></svg>`); nx.dataset.deco = ''; nx.dataset.bleed = ''; place(nx, 70, 420, 250, 250); nx.style.zIndex = 13;
  const xl = nx.querySelector('line'); xl.setAttribute('stroke-dasharray', 104); xl.setAttribute('stroke-dashoffset', 104);
  ev('thump', m.start + .05, { amp: .7 }); ev('whoosh', m.start + .1, { dur: .5 }); li.forEach((_, i) => ev('pop', m.start + .35 + i * .22, { amp: .4 })); ev('ding', m.start + .35, { f: 1568 }); ev('thump', tJ, { amp: .8 });
  return t => { hd(t);
    bk.forEach(k => { const q = P(t, k.a, .5); put(k.c, { s: .8 + .2 * eoBack(q), op: cl(q * 3), r: k.r + Math.sin(t * 1.3 + k.r) * 1.2, y: (1 - eo(q)) * 70 + Math.sin(t * 1.1 + k.r) * 8 }); });
    /* grand zoom collé à la phrase : la caméra entre dans le résumé */
    const z = 1 + .16 * io(P(t, m.start + .1, Math.max(.8, s.end - m.start - .1))); stage.style.transformOrigin = '540px 880px'; stage.style.transform = `scale(${z.toFixed(4)})`;
    const pw = P(t, m.start - .05, .45); put(W, { y: (1 - eoBack(pw)) * 140, op: cl(pw * 3) });
    li.forEach((r, i) => { const q = P(t, m.start + .35 + i * .22, .3); put(r, { x: (1 - eo(q)) * 60, op: cl(q * 3) }); });
    const pn = P(t, m.start + .05, .45); put(nt, { s: .5 + .5 * eoBack(pn), r: -6 + 2 * Math.sin(t * 2), op: cl(pn * 3) }); put(nx, { s: .5 + .5 * eoBack(pn), r: -6 + 2 * Math.sin(t * 2), op: cl(pn * 3) });
    xl.setAttribute('stroke-dashoffset', (104 * (1 - eo(P(t, tJ - .1, .35)))).toFixed(1)); };
});
'''
rep("scene('intro', [], introCover);\n", "scene('intro', [], introCover);\n" + hook)

# ---- tout (s2) : plaque, titres ----
rep("const hd = titres(root, [['Toute ton ' + kc('activité'), s2.start - .1], [kc('Claude', OR22) + ' le remplit', tC - .1]]);",
    "plaque(root);\n  const hd = titres(root, [[kc('Notion') + ' à remplir', s2.start - .1], [kc('Claude') + ' le remplit', tC - .1]]);")
rep("scene('tout', ['Toute ton activité', 'Claude le remplit']", "scene('tout', ['Notion à remplir', 'Claude le remplit']")
# ---- notion : plaque + titres sans couleurs de texte ----
rep("  const CB = claudeBar(root, 40, 430, 1000, 176);", "  const CB = claudeBar(root, 40, 430, 1000, 176);")
src = re.sub(r"kc\('(\w+)', (G22|OR22)\)", r"kc('\1')", src)
# ---- connexion ----
rep("const tA = wt(s9, 'connecteur') - .2, tAu = wt(s9, 'autorises') - .25, tQ = wt(s9, 'quelques') - .1;", "const tA = wt(s9, 'connecteur') - .2, tAu = wt(s9, 'autorises') - .25, tQ = wt(s9, 'autorises') - .1;")
rep("['En quelques ' + kc('clics'), tQ - .1]", "['Tu ' + kc('autorises') + ' l’accès', tQ - .1]")
rep("scene('connexion', ['Connecte Notion', 'En quelques clics']", "scene('connexion', ['Connecte Notion', 'Tu autorises l’accès']")
rep("  const W = bx(root, 40, 440, 1000, 1070, 'background:#FAF9F5;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); W.dataset.bleed = '';\n  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });\n  logoAt(top, 'claude', 130, 14, 36); T(top, 'Claude', 176, 0, 200, 64, `font:700 26px/1 ${NFONT};color:#1F1E1D`);\n  T(W, 'Paramètres'",
    "  plaque(root, 14, 414, 1052, 1122);\n  const W = bx(root, 40, 440, 1000, 1070, 'background:#FAF9F5;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); W.dataset.bleed = '';\n  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });\n  logoAt(top, 'claude', 130, 14, 36); T(top, 'Claude', 176, 0, 200, 64, `font:700 26px/1 ${NFONT};color:#1F1E1D`);\n  T(W, 'Paramètres'")
# ---- matin (s10 -> s1) ----
i_m = src.index("scene('matin'"); i_c = src.index("/* ----- 5 — ton second cerveau")
mt = src[i_m:i_c]
mt = mt.replace("S(m, 's10')", "S(m, 's1')").replace('s10', 's1')
mt = mt.replace("scene('matin', ['Plus besoin d’ouvrir Notion', 'Ton résumé du matin']", "scene('matin', ['Tu demandes à Claude', 'Ton résumé du matin']")
mt = mt.replace("const tD = wt(s1, 'demandes') - .1, tR = wt(s1, 'resume') - .3;\n  const hd = titres(root, [['Plus besoin d’ouvrir ' + kc('Notion'), s1.start - .1], ['Ton résumé du ' + kc('matin', OR22), tD - .1]]);",
                "const tD = wt(s1, 'demandes') - .1, tR = wt(s1, 'resume') - .3;\n  plaque(root, 14, 414, 1052, 1122);\n  const hd = titres(root, [['Tu demandes à ' + kc('Claude'), s1.start - .1], ['Ton résumé du ' + kc('matin'), tR - .5]]);")
mt = mt.replace("tX = wt(s1, 'ouvrir') - .1, ", "tX = s1.start + .1, ")
mt = mt.replace("ev('thump', tX + .2, { amp: .5 }); ", "")
mt = re.sub(r"    const po = P\(t, s1\.start - \.2.*\n    xl\.setAttribute.*\n", "", mt)
mt = mt.replace("  const off = bx(", "  const off = bx(").replace("off.style.zIndex = 12;", "off.style.zIndex = 12; off.style.display = 'none';").replace("offx.style.zIndex = 13;", "offx.style.zIndex = 13; offx.style.display = 'none';")
src = src[:i_m] + mt + src[i_c:]
# l'ordre de définition des scènes = ordre de la timeline : matin juste après hook
a = src.index("/* ----- 4 — le matin"); b = src.index("/* ----- 5 — ton second cerveau")
blk = src[a:b]; src = src[:a] + src[b:]
j = src.index("/* ----- 1 — tout gérer"); src = src[:j] + blk + src[j:]
# ---- cerveau : pastilles pastel ----
rep("const PL = [['Simple', 'simple', VI22], ['Visuel', 'visuel', OR22], ['Gratuit', 'gratuit', G22]];", "const PL = [['Simple', 'simple', '#CFE3FB'], ['Visuel', 'visuel', '#DDD3F5'], ['Gratuit', 'gratuit', '#CBEBDC']];")
rep("font:900 40px/1 var(--font);color:#fff;white-space:nowrap'); return { p, a: wt(s11, w) - .1 }; });", "font:900 40px/1 var(--font);color:#1B1A18;white-space:nowrap'); return { p, a: wt(s11, w) - .1 }; });")
rep("border-radius:50px;background:${c};box-shadow:0 14px 30px rgba(0,0,0,.18)", "border-radius:50px;background:${c};border:3px solid #fff;box-shadow:0 22px 34px -14px rgba(40,38,34,.30)")
# ---- cta : réécrite ----
i_t = src.index("/* ----- 6 — appel")
cta = r'''/* ----- 7 — appel : « Commente « Notion » » (court, sans promesse de livrable) ----- */
scene('cta', ['Commente « Notion »', 'Notion'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">Notion</span> »', a: k1.start - .1 }], 40, LAB_Y, 1000, LAB_H);
  root.querySelectorAll('.lbl').forEach(e => e.style.setProperty('color', '#1B1A18', 'important'));
  plaque(root, 14, 440, 1052, 760);
  const row = ['notion', 'claude'].map((k, i) => badge(root, k, 380 + i * 200, 520, 130));
  row.forEach(b => { b.style.zIndex = 6; });
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 800, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 40px 60px -24px rgba(40,38,34,.32);z-index:6';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#CFE3FB';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#1B1A18;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#7FB2F5;padding:28px';
  const WORD = 'Notion', typeAt = wt(k1, 'commente') + .25, ST = .1, tSend = typeAt + WORD.length * ST + .15;
  ev('whoosh', m.start + .2, { dur: .5 }); ev('pop', m.start + .4); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 });
  return t => { lab(t);
    row.forEach((b, i) => { const p = P(t, m.start + .2 + i * .1, .45); put(b, { y: (1 - eoBack(p)) * 80 + Math.sin(t * 1.6 + i) * 5 * p, op: cl(p * 3) }); });
    const pc = P(t, m.start + .4, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#7FB2F5'; };
});
'''
src = src[:i_t] + cta

# ======== captures réelles (vraies pages) ========
# hook : deux cartes de verre du plan arrière montrent les vraies pages Notion et Claude (connecteur)
old_bk = src[src.index("  const BK = [['@people'"): src.index("  /* plan central : la fenêtre de Claude")]
new_bk = """  const BK = [['@people', 'CRM clients', -60, 520, -9, 'assets/shots/notion-hero.jpg'], ['@cal', 'Calendrier', 720, 500, 8, 'assets/shots/claude-connector.jpg'], ['@check', 'Projets', -90, 1170, 7, ''], ['@chart', 'Suivi d’activité', 790, 1150, -7, '']];
  const bk = BK.map(([e, n, x, y, r, im], i) => { const real = !!im, w = real ? 420 : 360, h = real ? 250 : 320;
    const c = bx(root, x, y, w, h, `border-radius:40px;z-index:3;transform-origin:50% 50%;overflow:hidden;${GLASS}`); c.dataset.bleed = '';
    if (real) { const g = img(c, im); g.style.cssText += `;position:absolute;left:14px;top:14px;width:${w - 28}px;height:${h - 28}px;object-fit:cover;object-position:0 0;border-radius:28px`; }
    else { const ic = img(c, `assets/emoji/${EJN[e]}.png`); ic.style.cssText += ';position:absolute;left:26px;top:24px;width:46px;height:46px'; bx(c, 86, 36, 170 - i * 10, 22, 'border-radius:11px;background:rgba(27,26,24,.78)');
      [0, 1, 2, 3].forEach(k => bx(c, 26, 104 + k * 52, [300, 250, 280, 200][k], 30, 'border-radius:10px;background:rgba(255,255,255,.9)')); }
    return { c, r, a: m.start + .05 + i * .08 }; });
"""
src = src.replace(old_bk, new_bk)

# tout : fenêtre plus petite + carte « vraie page » (description du connecteur Notion dans Claude)
src = src.replace("const W = notionWin(root, 760, 750, [['@home', 'Accueil']]); W.wd.style.zIndex = 6;", "const W = notionWin(root, 700, 540, [['@home', 'Accueil']]); W.wd.style.zIndex = 6;")
src = src.replace("const c = bx(M, 40 + (i % 3) * 232, 240 + Math.floor(i / 3) * 210, 214, 190,", "const c = bx(M, 40 + (i % 3) * 232, 172 + Math.floor(i / 3) * 150, 214, 130,")
src = src.replace("T(c, e, 18, 18, 60, 60, 'font:400 46px/1 \"Noto Color Emoji\",sans-serif'); T(c, n, 18, 86, 190, 44,", "T(c, e, 18, 10, 60, 56, 'font:400 40px/1 \"Noto Color Emoji\",sans-serif'); T(c, n, 18, 58, 190, 36,")
src = src.replace("bx(c, 18, 140 + k * 22, [170, 120][k], 12,", "bx(c, 18, 100 + k * 16, [170, 120][k], 10,")
src = src.replace("flux(root, 540 + dx * .4, 650, 540 + dx, 780, 3, 12)", "flux(root, 540 + dx * .4, 650, 540 + dx, 700, 3, 12)")
assert "const real = !!im" in src and "700, 540, [['@home'" in src
src = src.replace("  ev('whoosh', s2.start - .2, { dur: .5 }); tiles.forEach(k => ev('pop', k.a));", """  const rc = bx(root, 240, 1262, 600, 255, `border-radius:26px;overflow:hidden;z-index:12;border:3px solid #fff;box-shadow:0 40px 60px -22px rgba(40,38,34,.34),0 8px 18px -6px rgba(40,38,34,.16)`); rc.dataset.bleed = ''; const rci = img(rc, 'assets/shots/claude-desc.jpg'); rci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ev('whoosh', s2.start - .2, { dur: .5 }); tiles.forEach(k => ev('pop', k.a)); ev('pop', tC + .3, { amp: .5 });""")
src = src.replace("    FL.forEach(f => f(t, tC - .1, .9)); };", "    FL.forEach(f => f(t, tC - .1, .9)); const pr = P(t, tC + .3, .5); put(rc, { y: (1 - eoBack(pr)) * 200, s: .92 + .08 * eoBack(pr), r: -2 * eo(pr), op: cl(pr * 3) }); rc.style.visibility = pr <= 0 ? 'hidden' : 'visible'; };")
assert "put(rc," in src

# cerveau : la vraie page d'accueil Notion apparaît sur « gratuit »
src = src.replace("  ev('whoosh', s11.start - .2, { dur: .5 }); ch.forEach(k => ev('pop', k.a));", """  const tG = wt(s11, 'gratuit') - .25;
  const hc = bx(root, 150, 820, 780, 427, `border-radius:34px;overflow:hidden;z-index:14;border:3px solid #fff;box-shadow:0 50px 70px -24px rgba(40,38,34,.38),0 10px 22px -8px rgba(40,38,34,.18)`); hc.dataset.bleed = ''; const hci = img(hc, 'assets/shots/notion-hero.jpg'); hci.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover';
  ev('thump', tG, { amp: .5 }); ev('whoosh', tG, { dur: .4 });
  ev('whoosh', s11.start - .2, { dur: .5 }); ch.forEach(k => ev('pop', k.a));""")
src = src.replace("    pills.forEach(p => { const q = P(t, p.a, .4);", "    const ph = P(t, tG, .5); put(hc, { y: (1 - eoBack(ph)) * 260, s: .9 + .1 * eoBack(ph), r: 2 * eo(ph), op: cl(ph * 3) }); hc.style.visibility = ph <= 0 ? 'hidden' : 'visible';\n    pills.forEach(p => { const q = P(t, p.a, .4);")
assert "put(hc," in src

# connexion : réécrite autour de la vraie page du connecteur
a = src.index("/* ----- 3 — connecter"); b = src.index("/* ----- 5 — ton second cerveau")
conn = r"""/* ----- 3 — connexion : vraie page du connecteur Notion (Claude Marketplace) › « Ajouter à Claude » › autoriser l'accès ----- */
scene('connexion', ['Connecte Notion', 'Tu autorises l’accès'], (root, m) => {
  const s9 = S(m, 's9');
  const tA = wt(s9, 'connecteur') - .15, tAu = wt(s9, 'autorises') - .2;
  const hd = titres(root, [['Connecte ' + kc('Notion'), s9.start - .1], ['Tu ' + kc('autorises') + ' l’accès', tAu - .1]]);
  plaque(root, 14, 414, 1052, 1122);
  const W = bx(root, 40, 440, 1000, 1070, 'background:#FAF9F5;border-radius:30px;box-shadow:0 28px 72px rgba(40,38,34,.24);overflow:hidden'); W.dataset.bleed = '';
  const top = bx(W, 0, 0, 1000, 64, 'background:#fff;border-bottom:2px solid #ECE7E0'); const dd = bx(top, 22, 22, 90, 22, 'display:flex;gap:11px'); ['#FF5F57', '#FEBC2E', '#28C840'].forEach(c => { const i = mk(dd, 'i', null); i.style.cssText = `width:18px;height:18px;border-radius:50%;background:${c};display:block`; });
  const pg = img(W, 'assets/shots/claude-connector.jpg'); pg.style.cssText += ';position:absolute;left:0;top:64px;width:1000px;height:570px';
  const BTN = [280, 64 + 438, 136, 30];   /* bouton « Ajouter à Claude » dans la capture */
  const okc = bx(W, BTN[0] - 4, BTN[1] - 8, BTN[2] + 90, BTN[3] + 16, `border-radius:12px;background:${G22}`); T(okc, 'Connecté ✓', 0, 0, BTN[2] + 90, BTN[3] + 16, `justify-content:center;font:700 26px/1 ${NFONT};color:#fff`);
  const ST = ['Ajouter à Claude', 'Autoriser l’accès', 'Notion connecté'];
  const st = ST.map((s, i) => { const r = bx(W, 40, 690 + i * 112, 920, 92, `border-radius:20px;background:#fff;border:2px solid #ECE7E0`); const n = bx(r, 22, 20, 52, 52, `border-radius:50%;background:#CFE3FB`); T(n, String(i + 1), 0, 0, 52, 52, `justify-content:center;font:800 28px/1 ${NFONT};color:#1B1A18`);
    T(r, s, 100, 0, 760, 92, `font:700 34px/1 ${NFONT};color:#1F1E1D;white-space:nowrap`); return { r, n }; });
  /* fenêtre d'autorisation */
  const MO = bx(root, 110, 700, 860, 700, 'border-radius:30px;background:#fff;box-shadow:0 30px 90px rgba(40,38,34,.4);border:2px solid #E9E9E7'); MO.style.zIndex = 20;
  const ml = bx(MO, 330, 40, 200, 100, ''); logoAt(ml, 'claude', 0, 10, 80); T(ml, '⇄', 80, 0, 40, 100, `justify-content:center;font:700 36px/1 ${NFONT};color:${NM}`); logoAt(ml, 'notion', 120, 10, 80);
  T(MO, 'Claude souhaite accéder à ton espace Notion', 40, 170, 780, 110, `justify-content:center;text-align:center;font:700 38px/1.2 ${NFONT};color:${NI};white-space:normal`);
  const PR = ['Lire tes pages et tes bases', 'Créer et modifier des pages', 'Rechercher dans ton espace'];
  PR.forEach((s, i) => { const r = bx(MO, 70, 310 + i * 70, 720, 60, ''); const c = bx(r, 0, 12, 36, 36, `border-radius:50%;background:${G22}`); const ck = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'); ck.dataset.deco = ''; place(ck, 2, 2, 32, 32);
    T(r, s, 56, 0, 650, 60, `font:500 28px/1 ${NFONT};color:${NI};white-space:nowrap`); });
  const dim = bx(root, 40, 440, 1000, 1070, 'border-radius:30px;background:rgba(27,26,24,.30)'); dim.style.zIndex = 19;
  const ok = bx(MO, 230, 560, 400, 90, 'border-radius:16px;background:#2383E2;box-shadow:0 10px 26px rgba(40,38,34,.28)'); T(ok, 'Autoriser l’accès', 0, 0, 400, 90, `justify-content:center;font:700 32px/1 ${NFONT};color:#fff`);
  const c1 = Math.max(s9.start + .55, tA + .1), tMo = c1 + .3, c3 = Math.max(tAu + .15, tMo + .85), tOk = c3 + .25;
  const H = makePixelCursor(root, handPath({ t: s9.start, x: 900, y: 1450 }, [{ t: c1, x: 40 + BTN[0] + 68, y: 440 + BTN[1] + 15 }, { t: c3, x: 110 + 430, y: 700 + 605 }], { t: s9.end, x: 860, y: 1440 }), [c1, c3]);
  ev('whoosh', s9.start - .2, { dur: .4 }); [c1, c3].forEach(c => ev('tick', c, { f: 2400 })); ev('whoosh', tMo, { dur: .35 }); ev('ding', tOk + .1, { f: 1568 }); ev('ding', tOk + .35, { f: 2093 });
  return t => { hd(t); winIn(W, t, s9.start - .3);
    rise(st[0].r, t, s9.start + .1, 40, .35); rise(st[1].r, t, c1 + .2, 40, .35); rise(st[2].r, t, tOk, 40, .35);
    st.forEach((o, i) => { const on = (i === 0 && t >= c1) || (i === 1 && t >= c3) || (i === 2 && t >= tOk); o.n.style.background = on ? '#CBEBDC' : '#CFE3FB'; });
    const done = t >= tOk; put(okc, { s: done ? 1 + .06 * Math.sin(Math.PI * P(t, tOk, .4)) : 1 }); okc.style.opacity = cl(P(t, tOk, .25) * 3);
    const pm = P(t, tMo, .45), pc = P(t, tOk, .2); put(MO, { y: (1 - eoBack(pm)) * 260 + eo(pc) * 120, s: (.9 + .1 * eoBack(pm)) * (1 - .1 * eo(pc)), op: cl(pm * 3) * (1 - pc) }); MO.style.visibility = pm <= 0 || pc >= 1 ? 'hidden' : 'visible'; dim.style.opacity = (cl(pm * 2) * (1 - pc)).toFixed(3);
    put(ok, { s: 1 - .1 * Math.sin(Math.PI * P(t, c3, .3)) });
    H.upd(t); };
});

"""
src = src[:a] + conn + src[b:]

src = src.replace("'background:#FAF9F5;border-radius:30px;box-shadow", "'z-index:6;background:#FAF9F5;border-radius:30px;box-shadow")
open('scenes22v8-body.js', 'w', encoding='utf-8').write(src)
print('ok', len(src))
