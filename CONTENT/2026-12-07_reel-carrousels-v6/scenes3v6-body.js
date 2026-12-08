/* ===== reel n°3 v6 « 6 carrousels, 62 slides » — style caméra du n°2 v6b (REELS_COMMUN/STYLE_CAMERA.md, 7/12/2026).
   Vrai : les 62 slides des 6 carrousels (CARROUSELS_INSTAGRAM), l'article source du carrousel n°5 (capture reflex-ia.com), les modèles de Hari (references/),
   l'angle du carrousel n°5 et les 4 essais du carrousel n°1 (LOG_CARROUSELS_IA.md, 55 % des crédits en essais).
   Reconstitué (étiqueté) : éditeur de slides, galerie Canva, terminal Claude Code, Instagram, LinkedIn. ===== */
OUV.pillY = 1330;
const BG3 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['probleme', 'systeme', 'exemples'].forEach(k => ORIG[k] = BG3);
const SL3 = (c, i) => `assets/slides/c${c}-${String(i).padStart(2, '0')}.jpg`;
const MONO3 = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
const RED3 = '#E5383B', GRN3 = '#19A974', VIO3 = '#6C5CE7';
/* slide réelle entière (1080 × 1350 → largeur w) */
const slide3 = (p, c, i, x, y, w, css = '') => capture(p, SL3(c, i), x, y, w, 1080, 1350, 'border-radius:12px;' + css);
/* terminal Claude Code (reconstitution) : lignes posées, révélées dans le temps */
function term3(p, x, y, w, h) {
  const T = bx(p, x, y, w, h, 'border-radius:26px;background:#16161E;overflow:hidden;box-shadow:0 24px 60px rgba(20,15,50,.3)');
  logoAt(T, 'claude', 26, 20, 44); ui(T, 'Claude Code', 84, 16, 400, 52, `font:700 30px/1 ${MONO3};color:#F0EEE6;white-space:nowrap`); bx(T, 0, 82, w, 2, 'background:#2C2C3A');
  ui(T, 'Reconstitution', w - 236, 24, 210, 34, 'justify-content:center;border-radius:17px;background:rgba(255,255,255,.1);font:700 19px/1 var(--font);color:#9A9AB0;white-space:nowrap');
  const line = (y, html, col = '#E6E6F0', fs = 31) => ui(T, html, 30, y, w - 60, 52, `font:600 ${fs}px/1.2 ${MONO3};color:${col};white-space:pre`);
  return { T, line };
}
const show3 = (e, t, a) => { const p = P(t, a, .3); e.style.opacity = cl(p * 3); e.style.transform = `translateX(${((1 - eo(p)) * 40).toFixed(1)}px)`; e.style.visibility = t < a - .02 ? 'hidden' : 'visible'; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : à la main (éditeur, des heures) → même Canva (rendu moyen) → Claude Code sans méthode (les vrais essais, 55 %) ----- */
scene('probleme', ['À la main : 11 slides, une par une', 'Même Canva : rendu moyen', '55 % des crédits en essais'], (root, m) => {
  const p1 = S(m, 'p1'), p2 = S(m, 'p2'), p3 = S(m, 'p3'), tH = wt(p1, 'heures') - .1, tCa = p2.start - .1, tMo = wt(p2, 'moyen') - .1, tCC = p3.start - .1, t55 = wt(p3, 'cinquante') - .2;
  const hd = titres(root, [['À la main : 11 slides, ' + kc('une par une'), p1.start - .1], ['Même Canva : ' + kc('rendu moyen'), tCa], [kc('55 %') + ' des crédits en essais', tCC]]);
  const PL = plateau(root), W = PL.w;
  /* A — éditeur de slides, tout à la main */
  const ed = carte(W, 60, 0, 960, 940, 'background:#F4F3F8'); recon(ed, 720, 20);
  const tools = ['Texte', 'Image', 'Couleur'].map((n, i) => ui(ed, n, 24, 90 + i * 84, 150, 66, 'justify-content:center;border-radius:16px;background:#fff;border:2px solid #E4E2EE;font:800 26px/1 var(--font);white-space:nowrap'));
  const cv = bx(ed, 196, 100, 600, 750, 'background:#fff;border:2px solid #D9D6E5;box-shadow:0 10px 30px rgba(20,15,50,.10)');
  const sc3 = ui(ed, 'Slide 1 / 11', 196, 868, 600, 56, 'justify-content:center;font:900 34px/1 var(--font);color:#0F1020;white-space:nowrap');
  const tt = ui(cv, '', 40, 60, 520, 160, 'align-items:flex-start;display:block;font:900 54px/1.08 var(--font);color:#0F1020;white-space:normal');
  const ph = bx(cv, 40, 300, 520, 380, 'border-radius:18px;background:repeating-linear-gradient(45deg,#ECEAF3 0 18px,#F6F5FA 18px 36px);border:3px dashed #B9B5CC'); ui(ph, 'Image', 0, 0, 520, 380, 'justify-content:center;font:800 30px/1 var(--font);color:#8C8AA0');
  const clk = bx(ed, 812, 110, 130, 130, 'border-radius:50%;background:#fff;border:6px solid #0F1020'), hand = bx(clk, 56, 14, 6, 48, 'background:#E5383B;border-radius:3px;transform-origin:3px 47px'), hand2 = bx(clk, 57, 30, 4, 32, 'background:#0F1020;border-radius:2px;transform-origin:2px 31px');
  const curA = makeCursor(W, [{ t: m.start, x: 700, y: 700 }, { t: p1.start + .3, x: 160, y: 125 }, { t: p1.start + .8, x: 480, y: 230 }, { t: p1.start + 1.8, x: 700, y: 300 }, { t: p1.start + 2.1, x: 160, y: 210 }, { t: p1.start + 2.9, x: 560, y: 650 }, { t: tCa - .2, x: 160, y: 295 }]);
  const clkA = makeClicks(W, curA, [p1.start + .3, p1.start + .8, p1.start + 2.1, tCa - .25]);
  /* B — Canva (reconstitution) : galerie de modèles génériques */
  const ca = carte(W, 1300, 0, 960, 940); logoAt(ca, 'canva', 30, 24, 60); ui(ca, 'Modèles de carrousel', 110, 22, 500, 64, 'font:800 32px/1 var(--font);white-space:nowrap'); recon(ca, 720, 34);
  const TPL = [['#FDE2E4', '#E5383B'], ['#E2ECFD', '#3B8BD4'], ['#E8F7EE', '#19A974'], ['#FFF4D6', '#E5A800'], ['#EFE8FD', '#6C5CE7'], ['#F2F2F2', '#5A5A6E']];
  const tiles = TPL.map(([bg, ac], i) => { const tl = bx(ca, 40 + (i % 3) * 300, 110 + Math.floor(i / 3) * 415, 280, 395, `border-radius:16px;background:${bg};border:2px solid #E4E2EE;transform-origin:50% 50%`);
    bx(tl, 24, 30, 190, 24, `border-radius:12px;background:${ac}`); bx(tl, 24, 70, 230, 16, 'border-radius:8px;background:rgba(0,0,0,.18)'); bx(tl, 24, 96, 170, 16, 'border-radius:8px;background:rgba(0,0,0,.18)'); bx(tl, 24, 140, 230, 220, 'border-radius:12px;background:rgba(255,255,255,.75)'); return tl; });
  const stM = sticker(W, 'Rendu moyen', 1560, 820, 420, 44);
  /* C — Claude Code sans méthode : les 4 vrais essais du carrousel n°1 et la jauge 55 % */
  const { T, line } = term3(W, 60, 1200, 960, 940);
  const pr = line(120, '', '#F0EEE6');
  const TRY = [['Essai 1 · images style argile', 'refusées', '#FF6B6B'], ['Essai 2 · images HTML', 'refusées', '#FF6B6B'], ['Essai 3 · gpt-image-2', 'trop chères', '#FFB547'], ['Essai 4 · sunburst', 'retenues', '#5BD68F']];
  const tries = TRY.map(([a, b, c], i) => line(210 + i * 76, `<span style="color:#9AD1FF">●</span> ${a}  <span style="color:${c}">${b}</span>`));
  const ga = bx(T, 30, 560, 900, 240, 'border-radius:22px;background:#23232F;border:2px solid #3A3A4C');
  ui(ga, 'Crédits partis en essais', 30, 22, 560, 56, 'font:800 34px/1 var(--font);color:#F0EEE6;white-space:nowrap'); const gv = ui(ga, '0 %', 620, 18, 250, 64, 'justify-content:flex-end;font:900 58px/1 var(--font);color:#FF6B6B;white-space:nowrap');
  const gb = bx(ga, 30, 110, 840, 50, 'border-radius:25px;background:#3A3A4C;overflow:hidden'), gf = bx(gb, 0, 0, 840, 50, 'background:#FF6B6B;transform-origin:0 50%');
  ui(ga, 'premier carrousel', 30, 172, 600, 34, `font:600 24px/1 ${MONO3};color:#8C8FA8;white-space:nowrap`);
  const tTy = tCC + .3, tTe = tTy + 1.0, tTr = [0, 1, 2, 3].map(i => Math.min(t55 - .5, tTe + .2) + i * .3);
  ev('whoosh', tCa, { dur: .6 }); ev('pop', tMo + .2, { amp: .4 }); ev('whoosh', tCC, { dur: .7 }); ticks(tTy, 8, 2500); tTr.forEach((a, i) => ev(i < 3 ? 'thump' : 'ding', a, i < 3 ? { amp: .3 } : { f: 1568 })); ev('whoosh', t55, { dur: .4 }); [p1.start + .3, p1.start + .8, p1.start + 2.1].forEach(a => ev('pop', a, { amp: .3 }));
  return t => { hd(t);
    typeIn(tt, 'Ton titre, lettre par lettre…', t, p1.start + .9, p1.start + 1.9); const dp = io(P(t, p1.start + 2.2, .6)); ph.style.transform = `translate(${lerp(-380, 0, dp)}px,${lerp(-200, 0, dp)}px)`; ph.style.opacity = t >= p1.start + 2.15 ? 1 : 0;
    tools.forEach((e, i) => { const on = (i === 0 && t >= p1.start + .3 && t < p1.start + 2) || (i === 1 && t >= p1.start + 2.1 && t < tCa); e.style.background = on ? '#EFEBFF' : '#fff'; e.style.borderColor = on ? VIO3 : '#E4E2EE'; });
    sc3.textContent = t >= tCa - .5 ? 'Slide 2 / 11' : 'Slide 1 / 11'; hand.style.transform = `rotate(${(t * 520) % 360}deg)`; hand2.style.transform = `rotate(${(t * 45) % 360}deg)`; curA.upd(t, t < tCa + .3 ? 1 : 0); clkA(t);
    tiles.forEach((tl, i) => { glisse(tl, t, tCa + .2 + i * .1, 0, 50, .4); const sel = i === 4 && t >= tMo - .4; tl.style.transform += sel ? ' scale(1.08)' : ''; tl.style.borderColor = sel ? '#7D2AE8' : '#E4E2EE'; });
    stickerUpd(stM, t, tMo);
    typeIn(pr, '> Fais-moi un carrousel', t, tTy, tTe); tries.forEach((e, i) => show3(e, t, tTr[i])); glisse(ga, t, t55, 0, 60); const gp = io(P(t, t55 + .2, .9)); gf.style.transform = `scaleX(${(.55 * gp).toFixed(3)})`; gv.textContent = Math.round(55 * gp) + ' %';
    PL.cam(t, [{ t: m.start, x: 540, y: 470, z: .97 }, { t: tCa - .3, x: 545, y: 470, z: .98 }, { t: tCa + .4, x: 1780, y: 470, z: .97 }, { t: tCC - .2, x: 1780, y: 470, z: .99 }, { t: tCC + .6, x: 540, y: 1670, z: .97 }, { t: t55 - .1, x: 540, y: 1670, z: .98 }, { t: t55 + .5, x: 540, y: 1680, z: 1.0 }, { t: m.end, x: 540, y: 1680, z: 1.01 }]); };
});

/* ----- 2 — le système : la source (vrai article, on copie l'URL) → Claude Code (angle, texte) → les 11 vraies slides sortent → ton modèle, ta charte, ton point de vue ----- */
scene('systeme', ['Ta source', 'Angle, texte, images', '11 slides générées', 'Ton modèle', 'Ta charte, ton point de vue'], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), s3 = S(m, 's3'), tUrl = wt(s1, 'url') - .2, tAn = wt(s2, 'angle') - .15, tTx = wt(s2, 'texte') - .15, tIm = wt(s2, 'images') - .2, tMod = wt(s3, 'modele') - .2, tCh = wt(s3, 'charte') - .2, tPv = wt(s3, 'point') - .15, tRe = wt(s3, 'reste') - .2;
  const hd = titres(root, [['Ta ' + kc('source'), s1.start - .1], ['Angle, texte, ' + kc('images'), s2.start - .1], [kc('11 slides') + ' générées', tIm], ['Ton ' + kc('modèle'), tMod], ['Ta charte, ton ' + kc('point de vue'), tCh]]);
  const PL = plateau(root), W = PL.w;
  /* A — le vrai article (reflex-ia.com) avec une barre d'adresse */
  const brw = carte(W, 60, 0, 960, 960, 'overflow:hidden');
  const url = bx(brw, 20, 18, 920, 60, 'border-radius:30px;background:#F1F0F6;border:2px solid #E4E2EE'), urlT = ui(url, 'reflex-ia.com/blog/agents-code-ia-autonomes-claude-code…', 26, 0, 870, 60, 'font:600 26px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const pgv = bx(brw, 0, 96, 960, 864, 'overflow:hidden'), art = capture(pgv, 'assets/shots/article.jpg', 0, 0, 960, 1280, 6436, 'border-radius:0;box-shadow:none');
  const cop = pastille(W, 'Lien copié', 640, 110, 300, '#0F1020', 28);
  /* B — Claude Code : la commande, l'angle, le texte */
  const { T, line } = term3(W, 60, 1150, 960, 920);
  const pr = line(120, '', '#F0EEE6', 29);
  const LS = [['<span style="color:#9AD1FF">●</span> Lit l\'article', s2.start - .3], ['<span style="color:#5BD68F">Angle</span>  déléguer le code, garder l\'idée', tAn], ['<span style="color:#5BD68F">Texte</span>  11 slides écrites', tTx], ['<span style="color:#5BD68F">Images</span> en cours…', tIm]].map(([h, a], i) => ({ e: line(210 + i * 76, h), a }));
  const mo = bx(T, 30, 540, 470, 64, 'border-radius:14px;background:#2C2C3A;border:2px solid #5BD68F'); ui(mo, 'modele-couverture.jpg', 18, 0, 440, 64, `font:600 27px/1 ${MONO3};color:#F0EEE6;white-space:nowrap`);
  const L3 = [['<span style="color:#5BD68F">Charte</span>  charte.md', tCh], ['<span style="color:#5BD68F">Point de vue</span>  voix.md', tPv]].map(([h, a], i) => ({ e: line(640 + i * 70, h, '#E6E6F0', 30), a }));
  /* C — les 11 vraies slides du carrousel n°5, qui sortent une à une (images entières) */
  const GX = 1250, GY = 1150, GS = Array.from({ length: 11 }, (_, i) => slide3(W, 5, i + 1, GX + (i % 4) * 232, GY + Math.floor(i / 4) * 292, 220, 'box-shadow:0 8px 20px rgba(20,15,50,.16)'));
  /* D — ton modèle : les vrais visuels de référence de Hari */
  const R2 = capture(W, 'assets/refs/07-reunions-ia-slide-2-trois-outils.jpg', 1640, 60, 600, 1080, 1350, 'transform:rotate(4deg)'), R1 = capture(W, 'assets/refs/06-reunions-ia-slide-1-couverture.jpg', 1300, 40, 640, 1080, 1350);
  const hR = halo(W, 1300, 40, 640, 800, VIO3);
  const pv = pastille(W, 'Ton style, sur tes slides', GX + 110, GY + 880, 700, GRN3);
  const AX = 60, AY = 0;
  const cur = makeCursor(W, [{ t: s1.start, x: 700, y: 500 }, { t: tUrl - .2, x: 400, y: 48 }, { t: tUrl + .5, x: 400, y: 48 }, { t: tUrl + 1.0, x: 600, y: 1260 }, { t: s2.start - .3, x: 600, y: 1260 }]);
  const clks = makeClicks(W, cur, [tUrl, tUrl + 1.05]);
  ev('pop', tUrl, { amp: .4 }); ev('whoosh', tUrl + .6, { dur: .6 }); ticks(tUrl + 1.1, 9, 2500); LS.forEach(({ a }) => ev('tick', a, { f: 2600, amp: .3 })); GS.forEach((_, i) => ev('pop', tIm + .2 + i * Math.max(.08, (tMod - tIm - .6) / 11), { amp: .22 })); ev('whoosh', tMod, { dur: .6 }); ev('whoosh', tCh, { dur: .5 }); L3.forEach(({ a }) => ev('ding', a + .1, { f: 1318 })); ev('whoosh', tRe, { dur: .6 }); ev('ding', tRe + .6, { f: 1568 });
  const giv = i => tIm + .2 + i * Math.max(.08, (tMod - tIm - .6) / 11);
  return t => { hd(t);
    urlT.parentNode.style.background = t >= tUrl && t < tUrl + 1.2 ? '#D7E6FF' : '#F1F0F6'; pastilleUpd(cop, t, tUrl + .15); cop.style.opacity = t > tUrl + 1.4 ? 0 : cop.style.opacity;
    art.b.style.transform = `translateY(${(-lerp(0, 700, io(P(t, s1.start + .2, tUrl - s1.start)))).toFixed(1)}px)`;
    typeIn(pr, '> Carrousel de : reflex-ia.com/blog/agents-code…', t, tUrl + 1.1, Math.min(tUrl + 2.3, s2.start - .3));
    LS.forEach(({ e, a }) => show3(e, t, a)); GS.forEach((g, i) => { const p = P(t, giv(i), .3); g.b.style.opacity = cl(p * 3); g.b.style.transform = `translateY(${((1 - eo(p)) * 60).toFixed(1)}px)`; g.b.style.visibility = t < giv(i) - .02 ? 'hidden' : 'visible'; g.b.style.outline = t >= tRe + .2 ? `4px solid ${GRN3}` : 'none'; });
    haloUpd(hR, t, wt(s3, 'aimes') - .1, tCh); glisse(mo, t, tCh - .3, -60, 0); L3.forEach(({ e, a }) => show3(e, t, a)); pastilleUpd(pv, t, tRe + .3);
    cur.upd(t, t < s2.start ? 1 : 0); clks(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 480, z: .98 }, { t: tUrl - .3, x: 540, y: 480, z: .98 }, { t: tUrl + .1, x: 540, y: 120, z: 1.12 }, { t: tUrl + .7, x: 540, y: 120, z: 1.12 }, { t: tUrl + 1.3, x: 540, y: 1610, z: .98 },
      { t: tIm - .1, x: 540, y: 1610, z: .98 }, { t: tIm + .5, x: GX + 455, y: GY + 440, z: 1.0 }, { t: tMod - .2, x: GX + 455, y: GY + 440, z: 1.0 }, { t: tMod + .4, x: 1770, y: 460, z: .98 },
      { t: tCh - .3, x: 1770, y: 460, z: .99 }, { t: tCh + .3, x: 540, y: 1610, z: .98 }, { t: tRe - .2, x: 540, y: 1615, z: .99 }, { t: tRe + .5, x: GX + 455, y: GY + 470, z: .97 }, { t: m.end, x: GX + 455, y: GY + 470, z: .98 }]); };
});

/* ----- 3 — le résultat : Instagram (on fait défiler le vrai carrousel), puis LinkedIn en PDF (on tourne les pages) ----- */
scene('exemples', ['Résultat, sur Instagram', 'Sur LinkedIn, en PDF'], (root, m) => {
  const e1 = S(m, 'e1'), e2 = S(m, 'e2'), tL = e2.start - .15;
  const hd = titres(root, [['Résultat, sur ' + kc('Instagram'), e1.start - .1], ['Sur LinkedIn, en ' + kc('PDF'), tL]]);
  const PL = plateau(root), W = PL.w;
  /* Instagram (reconstitution) */
  const MW = 600, MH = 750, ig = carte(W, 210, 0, 660, 940); recon(ig, 420, 20);
  bx(ig, 24, 20, 56, 56, 'border-radius:50%;background:conic-gradient(#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#FEDA75)'); ui(ig, 'reflexia', 96, 18, 300, 60, 'font:800 30px/1 var(--font);white-space:nowrap');
  const media = bx(ig, 30, 96, MW, MH, 'overflow:hidden;background:#000'), strip = bx(media, 0, 0, MW * 11, MH);
  for (let i = 0; i < 11; i++) { const im = img(strip, SL3(5, i + 1)); im.style.cssText += `;position:absolute;left:${i * MW}px;top:0;width:${MW}px;height:${MH}px;object-fit:contain`; }
  const dotsI = Array.from({ length: 11 }, (_, i) => bx(ig, 330 - 11 * 11 + i * 22, 866, 10, 10, 'border-radius:50%;background:#C7C7CC'));
  /* LinkedIn (reconstitution) : document PDF du vrai carrousel n°2 */
  const lk = carte(W, 1310, 0, 660, 940, 'background:#F4F2EE'); recon(lk, 420, 20);
  bx(lk, 24, 20, 56, 56, 'border-radius:10px;background:#0A66C2'); ui(lk, 'in', 24, 20, 56, 56, 'justify-content:center;font:900 34px/1 Arial,sans-serif;color:#fff'); ui(lk, 'Reflex IA · Document', 96, 18, 400, 60, 'font:800 28px/1 var(--font);white-space:nowrap');
  const doc = bx(lk, 30, 96, MW, MH, 'overflow:hidden;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.15)'), dstrip = bx(doc, 0, 0, MW * 11, MH);
  for (let i = 0; i < 11; i++) { const im = img(dstrip, SL3(2, i + 1)); im.style.cssText += `;position:absolute;left:${i * MW}px;top:0;width:${MW}px;height:${MH}px;object-fit:contain`; }
  const cnt = ui(lk, '1 / 11', 440, 862, 190, 50, 'justify-content:flex-end;font:800 30px/1 var(--font);color:#3D3D52;white-space:nowrap'), pdf = pastille(lk, 'PDF', 30, 856, 120, RED3, 26);
  const nIG = 5, igT = Array.from({ length: nIG }, (_, i) => e1.start + .3 + i * ((tL - e1.start - .5) / nIG)), nLI = 7, liT = Array.from({ length: nLI }, (_, i) => tL + .8 + i * ((m.end - tL - 1.2) / nLI));
  const cur = makeCursor(W, [{ t: m.start, x: 700, y: 800 }, ...igT.flatMap(a => [{ t: a - .12, x: 840, y: 470 }, { t: a + .08, x: 840, y: 470 }]), { t: tL + .5, x: 1940, y: 470 }, ...liT.flatMap(a => [{ t: a - .12, x: 1940, y: 470 }, { t: a + .08, x: 1940, y: 470 }])]);
  const clk = makeClicks(W, cur, [...igT, ...liT]);
  [...igT, ...liT].forEach(a => { ev('pop', a, { amp: .3 }); ev('whoosh', a + .03, { dur: .25, amp: .22 }); }); ev('whoosh', tL, { dur: .6 });
  const pageAt = (t, TT) => { let k = 0; TT.forEach(a => { k += io(P(t, a + .02, .28)); }); return k; };
  return t => { hd(t);
    const k = pageAt(t, igT); strip.style.transform = `translateX(${(-k * MW).toFixed(1)}px)`; dotsI.forEach((d, i) => d.style.background = i === Math.round(k) ? '#0095F6' : '#C7C7CC');
    const kl = pageAt(t, liT); dstrip.style.transform = `translateX(${(-kl * MW).toFixed(1)}px)`; cnt.textContent = (Math.round(kl) + 1) + ' / 11'; pastilleUpd(pdf, t, wt(e2, 'pdf') - .1);
    cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 470, z: .99 }, { t: tL - .2, x: 540, y: 470, z: 1.0 }, { t: tL + .5, x: 1640, y: 470, z: .99 }, { t: m.end, x: 1640, y: 470, z: 1.0 }]); };
});

/* ----- 4 — appel : abonne-toi (carte du compte Reflex IA) ----- */
scene('cta', ['Abonne-toi', 'Reflex IA', 'S\'abonner', 'Abonné', 'Mieux utiliser l\'IA', 'Te faciliter la vie', 'Gagner de l\'argent'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: '<span class="hl" style="margin:0 .08em;--p:1">Abonne-toi</span>', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const bs = ORDER.map((k, i) => badge(root, k, 84 + i * 225, 470, 170));
  const card = mk(root, 'abs', null); card.dataset.deco = ''; place(card, 84, 700, 846, 190); card.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(card, 'abs', null); av.dataset.deco = ''; place(av, 34, 45, 100, 100); av.style.cssText += ';border-radius:50%;background:#0F1020;display:flex;align-items:center;justify-content:center';
  const dot = mk(av, null, null); dot.style.cssText = 'width:30px;height:30px;border-radius:50%;background:var(--red)';
  const nm = txt(card, 'mname', 'Reflex IA', 158, 60, 300, 70); nm.style.cssText += ';display:flex;align-items:center;font:900 52px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const btn = txt(card, 'mname', 'S\'abonner', 476, 45, 336, 100); btn.style.cssText += ';display:flex;align-items:center;justify-content:center;border-radius:999px;font:900 44px/1 var(--font);color:#fff;letter-spacing:-.02em;background:#6C5CE7';
  const B = [['Mieux utiliser l\'IA', .68], ['Te faciliter la vie', 2.15], ['Gagner de l\'argent', 3.28]];
  const rows = B.map(([s, dt], i) => { const r = mk(root, 'abs', null); r.dataset.deco = ''; place(r, 84, 970 + i * 170, 846, 130); r.style.cssText += ';background:#fff;border-radius:34px;box-shadow:0 18px 44px rgba(0,0,0,.3)';
    const ic = mk(r, 'abs', ICON.check()); ic.dataset.deco = ''; place(ic, 28, 25, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--green);padding:14px';
    const tx = txt(r, 'mname', s, 132, 15, 690, 100); tx.style.cssText += ';display:flex;align-items:center;font:900 54px/1 var(--font);color:#0F1020;letter-spacing:-.02em';
    return { r, at: k1.start + dt - .08 }; });
  const clickAt = k1.start + .95;
  ev('whoosh', m.start + .3, { dur: .5 }); bs.forEach((_, i) => ev('pop', m.start + .4 + i * .07)); ev('pop', m.start + .45);
  ev('tick', clickAt, { f: 2400 }); ev('ding', clickAt + .1, { f: 1568 });
  rows.forEach(({ at }) => { ev('whoosh', at, { dur: .3 }); ev('ding', at + .25, { f: 1318 }); });
  return t => {
    lab(t);
    bs.forEach((e, i) => { const p = P(t, m.start + .4 + i * .07, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 6 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const p = P(t, m.start + .25, .5); put(card, { y: (1 - eoBack(p)) * 260, s: .94 + .06 * eoBack(p), op: cl(p * 3) });
    const done = t >= clickAt, press = Math.sin(P(t, clickAt - .1, .25) * Math.PI);
    btn.textContent = done ? 'Abonné' : 'S\'abonner'; btn.style.background = done ? 'var(--green)' : '#6C5CE7'; btn.style.transform = `scale(${1 - .08 * press})`;
    rows.forEach(({ r, at }) => { const q = P(t, at, .45); put(r, { y: (1 - eoBack(q)) * 140, s: .9 + .1 * eoBack(q), op: cl(q * 3) }); });
  };
});
