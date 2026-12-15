/* ===== reel n°21 v8 « Ne réinvente pas la roue » (15/12/2026) — CHARTE A (bleu clair épuré, planche 21).
   Fond #F2F7FE, surlignage marqueur pastel (bleu #BCD7FB, vert, rouge, violet), AUCUN jaune (seul le curseur pixel reste jaune),
   aucune ombre de texte colorée ; ombres de cartes bleu-gris neutre à 2-3 couches.
   Complexité au départ : le canevas entier (Claude + six outils reliés) est visible au plan 1 ; simplicité dans le mouvement : la caméra
   entre dans chaque secteur (Metricool, Brevo, Google Sheets), puis dézoome en « chef d'orchestre ».
   Interfaces = reproductions fidèles avec données de démo (aucun chiffre de performance). ===== */
const BL = '#BCD7FB', AC = '#6FA8EE', AD = '#3E86E0', GR = '#BFE8D0', GD = '#2E9E6B', RD = '#F8C9CB', RR = '#D8484C', VI = '#D9D2F7', INK2 = '#1B1A18', SHC = '40,60,110';
const SHD = `0 2px 4px rgba(${SHC},.06),0 14px 30px rgba(${SHC},.10),0 40px 80px rgba(${SHC},.12)`;
document.documentElement.style.setProperty('--yellow', BL);
['intro', 'hook', 'vie', 'monde', 'fin'].forEach(k => ORIG[k] = ['#F2F7FE', 'rgba(188,215,251,.55)', 'rgba(217,210,247,.40)']);
const hl = (s, c = BL) => `<span style="background:${c};border-radius:.2em;padding:0 .12em;margin:0 .14em">${s}</span>`;
const rise = (e, t, a, dy = 120, d = .5) => { const p = P(t, a, d); e.style.opacity = cl(p * 3); e.style.transform = `translateY(${((1 - eoBack(p)) * dy).toFixed(1)}px) scale(${(.94 + .06 * eoBack(p)).toFixed(3)})`; e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };
const typed = (e, str, t, a, d) => { e.textContent = str.slice(0, Math.floor(str.length * P(t, a, d))); };
const CHK = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 25l8 8 16-18" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const BANG = '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 11v18" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="24" cy="38" r="4" fill="#fff"/></svg>';
const chk = (p, x, y, d, bg = GD) => { const e = bx(p, x, y, d, d, `border-radius:50%;background:${bg};padding:${Math.round(d * .2)}px;box-shadow:0 6px 14px rgba(${SHC},.18)`); e.innerHTML = CHK; return e; };
const popAt = (e, t, a, base = 1, d = .4) => { const p = P(t, a, d); e.style.opacity = cl(p * 3); e.style.transform = `scale(${(base * (.3 + .7 * eoBack(p))).toFixed(3)})`; e.style.visibility = p <= 0 ? 'hidden' : 'visible'; };

/* ===== fenêtres d'outils (base 960 × 700, réduites à 0,33 dans le canevas ; la caméra les agrandit) ===== */
const AWW = 960, AWH = 700, KS = .33, BH0 = 76;
function appWin(parent, cx, cy, name, logo) {
  const el = bx(parent, cx - AWW / 2, cy - AWH / 2, AWW, AWH, `border-radius:40px;background:#fff;overflow:hidden;box-shadow:0 6px 14px rgba(${SHC},.10),0 44px 100px rgba(${SHC},.22);transform:scale(${KS});transform-origin:50% 50%`); el.dataset.bleed = '';
  const bar = bx(el, 0, 0, AWW, BH0, 'background:#EEF3FB');
  [RD, BL, GR].forEach((c, i) => bx(bar, 28 + i * 34, 28, 20, 20, `border-radius:50%;background:${c}`));
  logoAt(bar, logo, 150, 16, 44); ui(bar, name, 208, 0, 520, BH0, `font:800 30px/1 var(--font);color:${INK2};white-space:nowrap`);
  const body = bx(el, 0, BH0, AWW, AWH - BH0, 'background:#fff;overflow:hidden');
  return { el, body, cx, cy };
}
const winPt = (w, bxp, byp) => ({ x: w.cx + (bxp - AWW / 2) * KS, y: w.cy + (BH0 + byp - AWH / 2) * KS });   // point de la fenêtre → monde
const BTN = (p, x, y, w, h, label, bg, col = '#fff', fs = 26) => { const b = bx(p, x, y, w, h, `border-radius:${h / 2}px;background:${bg};box-shadow:0 8px 18px rgba(${SHC},.18)`); const l = ui(b, label, 0, 0, w, h, `justify-content:center;font:800 ${fs}px/1 var(--font);color:${col};white-space:nowrap`); return { b, l }; };
const LN = (p, x, y, w, c = '#E3EBF7', h = 18) => bx(p, x, y, w, h, `border-radius:${h / 2}px;background:${c}`);

/* Metricool : planificateur de la semaine (vide → posts programmés après le clic) */
function uiMetricool(b) {
  const side = bx(b, 0, 0, 200, 624, 'background:#F4F8FE;border-right:2px solid #E3EBF7');
  ['Planning', 'Analyses', 'Messages'].forEach((n, i) => { bx(side, 28, 34 + i * 84, 36, 36, `border-radius:11px;background:${i === 0 ? AC : '#CBD9EE'}`); ui(side, n, 80, 30 + i * 84, 118, 44, `font:${i === 0 ? 800 : 600} 24px/1 var(--font);color:${i === 0 ? INK2 : '#6A7894'};white-space:nowrap`); });
  ui(b, 'Planning de la semaine', 232, 22, 480, 60, `font:800 34px/1 var(--font);color:${INK2};white-space:nowrap`);
  const btn = BTN(b, 722, 22, 206, 60, 'Programmer', AD);
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'], X0 = 222, CWD = 102;
  days.forEach((d, i) => ui(b, d, X0 + i * CWD, 104, CWD - 8, 38, `justify-content:center;font:700 22px/1 var(--font);color:#6A7894`));
  const chips = []; const plan = [[0, 0, 'Reel', BL], [1, 1, 'Post', VI], [2, 0, 'Carrousel', GR], [3, 2, 'Reel', BL], [4, 1, 'Post', VI], [5, 0, 'Carrousel', GR]];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) bx(b, X0 + c * CWD, 150 + r * 150, CWD - 8, 140, 'border-radius:20px;background:#FAFCFF;border:2px solid #E3EBF7');
  plan.forEach(([c, r, lab, col], i) => { const e = bx(b, X0 + c * CWD + 5, 160 + r * 150, CWD - 18, 70, `border-radius:16px;background:${col};box-shadow:0 6px 14px rgba(${SHC},.12)`); ui(e, lab, 0, 0, CWD - 18, 70, `justify-content:center;font:800 19px/1 var(--font);color:${INK2};white-space:nowrap`); chips.push(e); });
  return { btn, bpt: [825, 52], upd(t, tc) { chips.forEach((e, i) => { const p = P(t, tc + .12 + i * .13, .35); e.style.opacity = cl(p * 3); e.style.transform = `translateY(${((1 - eoBack(p)) * -40).toFixed(1)}px) scale(${(.6 + .4 * eoBack(p)).toFixed(3)})`; e.style.visibility = p <= 0 ? 'hidden' : 'visible'; });
    const on = t >= tc + .1; btn.b.style.background = on ? GD : AD; btn.l.textContent = on ? 'Programmé' : 'Programmer'; } };
}
/* Brevo : éditeur de campagne e-mail (brouillon → programmée) */
function uiBrevo(b) {
  const st = bx(b, 0, 0, 250, 624, 'background:#F6FAF8;border-right:2px solid #E1EFE9');
  ui(st, 'Campagne', 30, 24, 200, 40, `font:800 26px/1 var(--font);color:${INK2}`);
  const steps = [['Objet', 1], ['Contenu', 0], ['Envoi', 0]]; const dts = [];
  steps.forEach(([n, d], i) => { const c = bx(st, 30, 100 + i * 96, 44, 44, `border-radius:50%;background:${d ? GD : '#D5E6DE'}`); dts.push(c); ui(st, n, 92, 100 + i * 96, 140, 44, `font:700 26px/1 var(--font);color:${INK2}`); });
  const card = bx(b, 282, 36, 360, 548, `border-radius:26px;background:#fff;border:2px solid #DDEDE6;box-shadow:0 14px 30px rgba(${SHC},.12)`);
  bx(card, 0, 0, 360, 150, 'border-radius:24px 24px 0 0;background:#D7F0E6'); bx(card, 130, 38, 100, 74, `border-radius:20px;background:#fff`);
  LN(card, 30, 184, 300, '#DDEDE6', 24); LN(card, 30, 232, 250); LN(card, 30, 270, 270); LN(card, 30, 308, 210);
  bx(card, 30, 372, 160, 150, 'border-radius:18px;background:#EAF6F1'); bx(card, 198, 372, 132, 70, 'border-radius:18px;background:#F0F6FB'); bx(card, 198, 452, 132, 70, 'border-radius:18px;background:#F0F6FB');
  ui(b, 'Objet', 672, 36, 220, 30, 'font:700 22px/1 var(--font);color:#6A7894');
  const f1 = bx(b, 672, 72, 256, 94, 'border-radius:16px;background:#F6FAF8;border:2px solid #DDEDE6'); ui(f1, 'Ta newsletter de la semaine', 14, 0, 230, 94, `font:700 24px/1.15 var(--font);color:${INK2}`);
  ui(b, 'Liste', 672, 190, 220, 30, 'font:700 22px/1 var(--font);color:#6A7894');
  const f2 = bx(b, 672, 226, 256, 62, 'border-radius:16px;background:#F6FAF8;border:2px solid #DDEDE6'); ui(f2, 'Abonnés', 14, 0, 220, 62, `font:700 24px/1 var(--font);color:${INK2}`);
  const sta = bx(b, 672, 318, 256, 62, 'border-radius:31px;background:#ECEFF4'); const stl = ui(sta, 'Brouillon', 0, 0, 256, 62, 'justify-content:center;font:800 25px/1 var(--font);color:#6A7894');
  const btn = BTN(b, 672, 468, 256, 76, 'Programmer', '#0B996E', '#fff', 28);
  return { btn, bpt: [800, 506], upd(t, tc) { const on = t >= tc + .1; sta.style.background = on ? GR : '#ECEFF4'; stl.textContent = on ? 'Programmée' : 'Brouillon'; stl.style.color = on ? '#1E7A53' : '#6A7894';
      dts.forEach((d, i) => { if (i > 0) d.style.background = (on || (i === 1 && t >= tc - 1)) ? GD : '#D5E6DE'; });
      const p = P(t, tc + .1, .5); card.style.transform = `translateY(${(-14 * Math.sin(Math.PI * p)).toFixed(1)}px)`; btn.l.textContent = on ? 'Programmée' : 'Programmer'; } };
}
/* Google Sheets : suivi de contenu (statut Prévu → Publié) */
function uiSheets(b) {
  bx(b, 0, 0, AWW, 64, 'background:#F8FAFD;border-bottom:2px solid #E3EBF7');
  for (let i = 0; i < 6; i++) bx(b, 24 + i * 56, 16, 32, 32, 'border-radius:8px;background:#DCE4F1');
  ui(b, 'fx', 24, 70, 60, 46, 'font:italic 700 26px/1 var(--font);color:#6A7894'); bx(b, 84, 76, 840, 36, 'border-radius:8px;background:#F4F7FC;border:2px solid #E3EBF7');
  const cols = [['A', 70, 300], ['B', 370, 230], ['C', 600, 160], ['D', 760, 190]]; cols.forEach(([n, x, w]) => ui(b, n, x, 124, w, 42, 'justify-content:center;background:#F1F4F9;border:2px solid #E3EBF7;font:700 22px/1 var(--font);color:#6A7894'));
  const rows = [['Contenu', 'Canal', 'Jour', 'Statut'], ['La roue', 'Instagram', 'Lundi', 'Prévu'], ['Newsletter', 'Brevo', 'Jeudi', 'Prévu'], ['Carrousel', 'LinkedIn', 'Mardi', 'Prévu'], ['Reel Claude', 'Instagram', 'Mercredi', 'Prévu'], ['Cas client', 'Blog', 'Vendredi', 'Prévu']];
  const sts = [];
  rows.forEach((r, i) => { const y = 170 + i * 62; ui(b, String(i + 1), 0, y, 66, 62, 'justify-content:center;background:#F1F4F9;border:2px solid #E3EBF7;font:600 20px/1 var(--font);color:#6A7894');
    cols.forEach(([n, x, w], j) => { const hd = i === 0; const c = ui(b, hd ? '' : r[j], x, y, w, 62, `padding-left:16px;border:2px solid #E3EBF7;font:${hd ? 800 : 600} 24px/1 var(--font);color:${INK2};white-space:nowrap;background:${hd ? '#EAF1FD' : '#fff'}`); if (hd) c.textContent = r[j]; if (j === 3 && !hd) { c.textContent = ''; const chip = bx(b, x + 14, y + 10, 150, 42, `border-radius:21px;background:#E8EDF5`); const l = ui(chip, 'Prévu', 0, 0, 150, 42, 'justify-content:center;font:800 21px/1 var(--font);color:#6A7894'); sts.push({ chip, l }); } }); });
  return { bpt: [560, 360], upd(t, tc) { sts.forEach((s, i) => { const on = t >= tc + .15 + i * .1; s.chip.style.background = on ? GR : '#E8EDF5'; s.l.textContent = on ? 'Publié' : 'Prévu'; s.l.style.color = on ? '#1E7A53' : '#6A7894'; }); } };
}
/* HubSpot, Calendly, Forms : fenêtres secondaires (même soin, plus sobres) */
function uiHubspot(b) { bx(b, 0, 0, 200, 624, 'background:#FFF5F1;border-right:2px solid #FBE2D8'); for (let i = 0; i < 4; i++) { bx(b, 28, 36 + i * 80, 36, 36, `border-radius:11px;background:${i ? '#F7CDBE' : '#FF7A59'}`); LN(b.firstChild, 78, 46 + i * 80, 90, '#FBE2D8'); }
  ui(b, 'Contacts', 232, 22, 400, 56, `font:800 34px/1 var(--font);color:${INK2}`); for (let i = 0; i < 6; i++) { const y = 110 + i * 82; bx(b, 232, y, 690, 70, 'border-radius:18px;background:#fff;border:2px solid #F4E4DD'); bx(b, 250, y + 14, 42, 42, `border-radius:50%;background:${[BL, VI, GR, RD, BL, VI][i]}`); LN(b, 316, y + 18, 220 - (i % 3) * 30, '#EADCD5', 16); LN(b, 316, y + 42, 140, '#F3EAE6', 12); bx(b, 770, y + 16, 130, 38, `border-radius:19px;background:${i % 2 ? '#EAF6F1' : '#FFE9E1'}`); } return { upd() { } }; }
function uiCalendly(b) { ui(b, 'Choisis un créneau', 40, 24, 600, 56, `font:800 34px/1 var(--font);color:${INK2}`);
  ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'].forEach((d, i) => { ui(b, d, 60 + i * 170, 110, 150, 40, 'justify-content:center;font:700 22px/1 var(--font);color:#6A7894'); for (let r = 0; r < 4; r++) { const on = (i + r) % 3 === 0; bx(b, 60 + i * 170, 164 + r * 100, 150, 84, `border-radius:22px;background:${on ? AC : '#F2F7FE'};border:2px solid ${on ? AC : '#DCE8F9'}`); } }); return { upd() { } }; }
function uiForms(b) { bx(b, 0, 0, AWW, 624, 'background:#F3EFFB'); const card = bx(b, 90, 24, 780, 576, `border-radius:26px;background:#fff;border-top:16px solid #7248B9;box-shadow:0 14px 30px rgba(${SHC},.12)`);
  ui(card, 'Réponds en une minute', 40, 36, 700, 56, `font:800 34px/1 var(--font);color:${INK2}`); for (let i = 0; i < 3; i++) { LN(card, 40, 130 + i * 150, 420, '#E3DDF2', 20); for (let k = 0; k < 2; k++) { bx(card, 40, 176 + i * 150 + k * 46, 26, 26, `border-radius:50%;border:4px solid ${k === 0 && i !== 1 ? '#7248B9' : '#CFC6E6'}`); LN(card, 84, 180 + i * 150 + k * 46, 240, '#EFEAF8', 16); } } return { upd() { } }; }

/* ===== le canevas : Claude au centre, six outils reliés (monde 4000 × 8000, centre en 2000, 4000) ===== */
const CX = 2000, CY = 4000;
const TOOLSW = [['metricool', 'Metricool', 0, -600, uiMetricool], ['brevo', 'Brevo', 560, -300, uiBrevo], ['googlesheets', 'Google Sheets', 560, 300, uiSheets], ['hubspot', 'HubSpot', 0, 600, uiHubspot], ['calendly', 'Calendly', -560, 300, uiCalendly], ['googleforms', 'Google Forms', -560, -300, uiForms]];
function buildWorld(root) {
  const pl = plateau(root); const W = pl.w;
  [[1700, 3420, 520, 'rgba(188,215,251,.45)'], [2420, 4560, 640, 'rgba(217,210,247,.40)'], [1500, 4620, 380, 'rgba(191,232,208,.35)']].forEach(([x, y, d, c]) => { const e = bx(W, x - d / 2, y - d / 2, d, d, `border-radius:50%;background:${c};filter:blur(60px)`); e.dataset.bleed = ''; });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('width', 1800); svg.setAttribute('height', 1800); svg.setAttribute('viewBox', '-900 -900 1800 1800'); svg.style.cssText = `position:absolute;left:${CX - 900}px;top:${CY - 900}px;overflow:visible`; W.appendChild(svg);
  const lines = TOOLSW.map(([k, n, dx, dy]) => { const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); [['x1', 0], ['y1', 0], ['x2', dx], ['y2', dy], ['stroke', AC], ['stroke-width', 5], ['stroke-linecap', 'round'], ['stroke-dasharray', '2 16']].forEach(([a, v]) => l.setAttribute(a, v)); svg.appendChild(l); return l; });
  const items = TOOLSW.map(([k, n, dx, dy, fn], i) => { const w = appWin(W, CX + dx, CY + dy, n, k); const ui_ = fn(w.body);
    const flows = [0, 1, 2].map(() => { const e = bx(W, 0, 0, 24, 24, `border-radius:50%;background:${AC};box-shadow:0 0 18px ${AC}`); e.style.visibility = 'hidden'; return e; });
    const ck = chk(W, CX + dx + 100, CY + dy - 130, 74); ck.style.visibility = 'hidden';
    return { k, n, dx, dy, w, ui: ui_, flows, ck, i }; });
  const orb = bx(W, CX - 170, CY - 170, 340, 340, `border-radius:50%;background:#fff;box-shadow:0 0 0 26px rgba(188,215,251,.55),0 2px 4px rgba(${SHC},.06),0 24px 60px rgba(${SHC},.22),0 60px 110px rgba(${SHC},.16)`); orb.dataset.bleed = '';
  const ol = img(orb, 'assets/logos/claude.png'); ol.style.cssText += ';position:absolute;left:65px;top:65px;width:210px;height:210px;object-fit:contain';
  const flowAt = (it, t, on, sp = .9) => it.flows.forEach((f, j) => { const p = ((t * sp + j / 3) % 1 + 1) % 1, e = eo(p); f.style.visibility = on ? 'visible' : 'hidden'; f.style.transform = `translate(${(CX + it.dx * (.18 + .62 * e) - 12).toFixed(1)}px,${(CY + it.dy * (.18 + .62 * e) - 12).toFixed(1)}px) scale(${(.5 + .7 * Math.sin(Math.PI * p)).toFixed(2)})`; });
  const camSet = (c, t, K) => { const z = c.z * (1 + .006 * Math.sin(t * 1.3)), q = camAt(K, t - 1 / 30), sp = Math.hypot((c.x - q.x) * c.z, (c.y - q.y) * c.z) * 30 + Math.abs(c.z - q.z) * 900;
    W.style.transform = `translate(${(540 - c.x * z).toFixed(1)}px,${(VP.h / 2 - c.y * z).toFixed(1)}px) scale(${z.toFixed(4)})`; const bl = Math.min(3, Math.max(0, (sp - 900) / 700)); W.style.filter = bl > .25 ? `blur(${bl.toFixed(1)}px)` : 'none'; };
  const scr = (c, wx, wy) => ({ x: 540 + (wx - c.x) * c.z, y: VP.y + VP.h / 2 + (wy - c.y) * c.z });
  /* apparition échelonnée + flottement des fenêtres (parallaxe : chaque carte flotte à sa phase) */
  const idle = (t, a0 = -9) => items.forEach(it => { const p = P(t, a0 + it.i * .1, .5), bob = Math.sin(t * 1.1 + it.i * 1.7) * 6; it.w.el.style.opacity = cl(p * 3); it.w.el.style.transform = `translateY(${bob.toFixed(1)}px) scale(${(KS * (.5 + .5 * eoBack(p))).toFixed(4)})`; });
  return { pl, W, items, orb, lines, flowAt, camSet, scr, idle };
}

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — hook : tout le canevas d'un coup ; les outils « existent déjà » (coches vertes) ----- */
scene('hook', ['Ne réinvente pas la roue'], (root, m) => {
  const s = S(m, 's0'); const tE = wt(s, 'existe');
  const hd = titres(root, [[`Ne réinvente pas${hl('la roue')}`, m.start + .02]]);
  const Wd = buildWorld(root); const K = [{ t: m.start, x: CX, y: CY, z: .6 }, { t: m.end, x: CX, y: CY, z: .7 }];
  ev('thump', m.start + .05, { amp: .7 }); ev('ding', tE, { f: 1175 });
  return t => { hd(t); Wd.camSet(camAt(K, t), t, K); Wd.idle(t, m.start - .6);
    const q = P(t, m.start, .5); Wd.orb.style.transform = `scale(${(.7 + .3 * eoBack(q)).toFixed(3)})`;
    Wd.items.forEach(it => popAt(it.ck, t, tE + it.i * .07, 1, .35)); };
});

/* ----- 2 — vie : coder son appli est facile, la faire vivre est une galère ----- */
scene('vie', ['Coder son appli : facile', 'La faire vivre : la galère'], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2');
  const tB = wt(s2, 'bugs'), tK = wt(s2, 'clés'), tM = wt(s2, 'mises'), tS = wt(s2, 'sécurité');
  const hd = titres(root, [[`Coder son appli :${hl('facile', GR)}`, s1.start - .1], [`La faire vivre :${hl('la galère', RD)}`, s2.start - .1]]);
  const chat = bx(root, 60, 480, 960, 330, `border-radius:40px;background:#fff;box-shadow:${SHD}`); chat.dataset.bleed = '';
  logoAt(chat, 'claude', 34, 26, 56); ui(chat, 'Claude', 104, 26, 300, 56, `font:800 32px/1 var(--font);color:${INK2}`);
  const inp = bx(chat, 30, 104, 900, 88, 'border-radius:24px;background:#F2F7FE;border:2px solid #DCE8F9'); const inT = ui(inp, '', 26, 0, 850, 88, `font:600 32px/1 var(--font);color:${INK2};white-space:nowrap`);
  const chips = [['Interface', 4.35], ['Données', 4.6], ['Connexion', 4.85]].map(([n, a], i) => { const c = bx(chat, 30 + i * 306, 222, 288, 72, `border-radius:36px;background:${GR}`); ui(c, n, 70, 0, 210, 72, `font:800 28px/1 var(--font);color:#1E5E43`); chk(c, 14, 14, 44); return { c, a }; });
  const app = bx(root, 60, 850, 960, 590, `border-radius:36px;background:#fff;overflow:hidden;box-shadow:${SHD}`); app.dataset.bleed = '';
  const ab = bx(app, 0, 0, 960, 76, 'background:#EEF3FB'); [RD, BL, GR].forEach((c, i) => bx(ab, 28 + i * 34, 28, 20, 20, `border-radius:50%;background:${c}`)); const ur = bx(ab, 170, 14, 520, 48, 'border-radius:24px;background:#fff'); ui(ur, 'mon-outil.app', 24, 0, 460, 48, 'font:700 24px/1 var(--font);color:#6A7894');
  const sd = bx(app, 0, 76, 200, 514, 'background:#F4F8FE'); for (let i = 0; i < 4; i++) { bx(sd, 28, 34 + i * 70, 34, 34, `border-radius:10px;background:${i ? '#CBD9EE' : AC}`); LN(sd, 78, 42 + i * 70, 96, '#DCE6F5', 16); }
  ['Clients', 'Relances', 'Suivi'].forEach((n, i) => { const c = bx(app, 230 + i * 236, 100, 216, 120, `border-radius:22px;background:${[BL, VI, GR][i]}`); ui(c, n, 22, 18, 180, 40, `font:800 26px/1 var(--font);color:${INK2}`); LN(c, 22, 78, 120, 'rgba(255,255,255,.7)', 20); });
  for (let i = 0; i < 4; i++) { const y = 250 + i * 84; bx(app, 230, y, 700, 68, 'border-radius:18px;background:#F8FAFE;border:2px solid #E3EBF7'); bx(app, 248, y + 14, 40, 40, `border-radius:50%;background:${[BL, VI, GR, RD][i]}`); LN(app, 312, y + 24, 260 - i * 30, '#DCE6F5', 20); bx(app, 780, y + 16, 130, 36, 'border-radius:18px;background:#E7F1FE'); }
  const AL = [['Bug détecté', 'Page qui plante', tB], ['Clé API expirée', 'Connexion refusée', tK], ['Mise à jour requise', 'Version dépassée', tM], ['Faille de sécurité', 'Accès à vérifier', tS]].map(([a, b, t0], i) => {
    const c = bx(root, 90 + (i % 2) * 40, 880 + i * 140, 840, 124, `border-radius:30px;background:#FDEEEF;border:3px solid ${RD};box-shadow:${SHD}`); c.dataset.bleed = ''; c.style.zIndex = 20 + i;
    const ic = bx(c, 26, 26, 72, 72, `border-radius:50%;background:${RR};padding:14px`); ic.innerHTML = BANG; ui(c, a, 124, 20, 680, 50, `font:900 36px/1 var(--font);color:${INK2};white-space:nowrap`); ui(c, b, 124, 72, 680, 34, 'font:600 26px/1 var(--font);color:#7A5A5C;white-space:nowrap'); return { c, t0, i }; });
  ev('pop', s1.start); [0, 1, 2].forEach(i => ev('tick', chips[i].a, { f: 1300 + i * 120 })); AL.forEach(a => { ev('thump', a.t0, { amp: .7 }); ev('pop', a.t0 + .05); });
  const PR = 'Crée-moi mon outil de suivi clients';
  return t => { hd(t); rise(chat, t, s1.start - .05, 100); typed(inT, PR, t, s1.start + .15, 1.4);
    chips.forEach(({ c, a }) => rise(c, t, a, 40, .3)); rise(app, t, s1.start + 1.9, 160, .55);
    const dim = P(t, tB - .12, .25); app.style.opacity = (cl(P(t, s1.start + 1.9, .55) * 3) * (1 - .78 * dim)).toFixed(3);
    AL.forEach(({ c, t0, i }) => { const p = P(t, t0, .45); c.style.opacity = cl(p * 3); c.style.transform = `translateY(${((1 - eoBack(p)) * -180).toFixed(1)}px) rotate(${(((i % 2) ? 1.6 : -1.6) * eoBack(p)).toFixed(2)}deg) scale(${(.92 + .08 * eoBack(p)).toFixed(3)})`; c.style.visibility = p <= 0 ? 'hidden' : 'visible'; }); };
});

/* ----- 3 — monde : l'option que personne n'utilise → la caméra entre dans Metricool, Brevo, Sheets → chef d'orchestre ----- */
scene('monde', ["L'option que personne n'utilise", 'Des outils éprouvés', 'Tes posts : Metricool', 'Ta newsletter : Brevo', 'Tes chiffres : Google Sheets', "Claude prépare , l'outil exécute", 'Pas un ouvrier', "Ton chef d'orchestre"], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4'), s5 = S(m, 's5'), s6 = S(m, 's6');
  const tEp = wt(s4, 'éprouvés'), tMet = wt(s4, 'posts'), tBre = wt(s4, 'newsletter'), tShe = wt(s4, 'chiffres'), tRef = wt(s6, 'refait'), tRou = wt(s6, 'roue'), tChef = wt(s6, 'chef');
  const hd = titres(root, [[`L'option que${hl('personne')}n'utilise`, s3.start - .05], [`Des outils${hl('éprouvés', GR)}`, s4.start - .05], [`Tes posts :${hl('Metricool')}`, tMet - .15], [`Ta newsletter :${hl('Brevo', GR)}`, tBre - .15], [`Tes chiffres :${hl('Google Sheets', VI)}`, tShe - .15], [`Claude<span style="background:${BL};border-radius:.2em;padding:0 .12em;margin:0 0 0 .14em">prépare</span>,&nbsp;l'outil${hl('exécute', GR)}`, s5.start - .05], [`Pas un${hl('ouvrier', RD)}`, s6.start - .05], [`Ton${hl("chef d'orchestre")}`, tChef - .25]]);
  const Wd = buildWorld(root); const [I_M, I_B, I_S] = Wd.items;
  const tc = { M: 18.35, B: 20.55, S: 22.3 };
  const pt = (it, k) => winPt(it.w, ...it.ui.bpt), pM = pt(I_M), pB = pt(I_B), pS = pt(I_S);
  const K = [{ t: m.start, x: CX, y: CY, z: .6 }, { t: s4.start, x: CX, y: CY, z: .68 }, { t: tMet - .85, x: CX, y: CY, z: .7 },
    { t: tMet - .05, x: I_M.w.cx, y: I_M.w.cy, z: 3.1, dip: .5 }, { t: 19.05, x: I_M.w.cx, y: I_M.w.cy, z: 3.1 },
    { t: 19.75, x: I_B.w.cx, y: I_B.w.cy, z: 3.1, dip: .5 }, { t: 20.95, x: I_B.w.cx, y: I_B.w.cy, z: 3.1 },
    { t: 21.65, x: I_S.w.cx, y: I_S.w.cy, z: 3.1, dip: .5 }, { t: 22.8, x: I_S.w.cx, y: I_S.w.cy, z: 3.1 },
    { t: 23.65, x: CX, y: CY, z: .8 }, { t: 26.7, x: CX, y: CY, z: .8 }, { t: m.end, x: CX, y: CY, z: .66 }];
  /* barre de commande à Claude (écran) : le texte tapé pour chaque outil */
  const bar = bx(root, 50, 1330, 980, 108, `border-radius:54px;background:#fff;box-shadow:${SHD}`); bar.dataset.bleed = ''; bar.style.zIndex = 30;
  logoAt(bar, 'claude', 26, 22, 64); const bt = ui(bar, '', 112, 0, 840, 108, `font:700 36px/1 var(--font);color:${INK2};white-space:nowrap`);
  const CMD = [[17.3, 'Programme mes posts de la semaine', pM, tc.M], [19.8, 'Prépare ma newsletter du jeudi', pB, tc.B], [21.7, 'Mets à jour mon suivi de contenu', pS, tc.S]];
  /* curseur pixel jaune : un clic par outil, aux coordonnées écran de la caméra à l'arrivée */
  const sc = (k, tt) => Wd.scr(camAt(K, tt), k.x, k.y);
  const cl1 = sc(pM, tc.M), cl2 = sc(pB, tc.B), cl3 = sc(pS, tc.S);
  const hand = makeHand(root, handPath({ t: 16.5, x: 900, y: 1500 }, [{ t: tc.M, x: cl1.x, y: cl1.y }, { t: tc.B, x: cl2.x, y: cl2.y }, { t: tc.S, x: cl3.x, y: cl3.y }], { t: 23.5, x: 860, y: 1500 }), [tc.M, tc.B, tc.S]);
  /* chips « prépare / exécute » et la roue barrée */
  const c1 = bx(root, 90, 540, 330, 92, `border-radius:46px;background:${BL};box-shadow:${SHD}`); ui(c1, 'Claude prépare', 0, 0, 330, 92, `justify-content:center;font:900 38px/1 var(--font);color:${INK2}`); c1.style.zIndex = 30;
  const c2 = bx(root, 470, 1220, 370, 92, `border-radius:46px;background:${GR};box-shadow:${SHD}`); ui(c2, "L'outil exécute", 0, 0, 370, 92, `justify-content:center;font:900 38px/1 var(--font);color:#1E5E43`); c2.style.zIndex = 30;
  const wheel = bx(root, 620, 560, 190, 190, `border-radius:50%;background:#fff;box-shadow:${SHD}`); wheel.style.zIndex = 30; wheel.innerHTML = '<svg viewBox="0 0 100 100" width="100%" height="100%"><circle cx="50" cy="50" r="34" fill="none" stroke="#6A7894" stroke-width="7"/><circle cx="50" cy="50" r="6" fill="#6A7894"/><path d="M50 16v68M16 50h68M26 26l48 48M74 26L26 74" stroke="#6A7894" stroke-width="5" stroke-linecap="round"/></svg>';
  const cross = bx(root, 658, 596, 114, 114, ''); cross.style.zIndex = 31; cross.innerHTML = `<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M6 6l36 36M42 6L6 42" stroke="${RR}" stroke-width="7" stroke-linecap="round"/></svg>`;
  const chef = bx(root, 300, 1190, 480, 96, `border-radius:48px;background:${VI};box-shadow:${SHD}`); ui(chef, "Chef d'orchestre", 0, 0, 480, 96, `justify-content:center;font:900 40px/1 var(--font);color:${INK2}`); chef.style.zIndex = 30;
  ev('thump', m.start + .05, { amp: .7 }); ev('whoosh', tMet - .6, { dur: .6 }); ev('tick', tc.M, { f: 1500 }); ev('ding', tc.M + .15, { f: 1318 }); ev('whoosh', 19.2, { dur: .55 }); ev('tick', tc.B, { f: 1500 }); ev('ding', tc.B + .15, { f: 1398 });
  ev('whoosh', 21.1, { dur: .55 }); ev('tick', tc.S, { f: 1500 }); ev('ding', tc.S + .15, { f: 1480 }); ev('whoosh', 23.0, { dur: .6 }); ev('ding', s5.start + .2, { f: 988 }); ev('pop', tRef); ev('thump', tRou, { amp: .8 }); ev('ding', tChef, { f: 1318 });
  [tEp, tEp + .18, tEp + .36, tEp + .54, tEp + .72, tEp + .9].forEach(a => ev('tick', a, { f: 1200 }));
  return t => { hd(t); const c = camAt(K, t); Wd.camSet(c, t, K); Wd.idle(t, m.start + .05);
    const q = P(t, m.start, .5); Wd.orb.style.transform = `scale(${(.7 + .3 * eoBack(q) + .03 * Math.sin(t * 2.4)).toFixed(3)})`;
    /* coches « éprouvé » pendant s4 */
    Wd.items.forEach(it => { popAt(it.ck, t, tEp + it.i * .18, 1, .35); it.ck.style.opacity = it.ck.style.opacity * (1 - P(t, 16.9, .3)); });
    /* flux */
    const on = (a, b) => t >= a && t < b;
    Wd.flowAt(I_M, t, on(23.5, m.end), 1.0); Wd.flowAt(I_B, t, on(23.5, m.end), 1.0); Wd.flowAt(I_S, t, on(23.5, m.end), 1.0);
    Wd.items.slice(3).forEach(it => Wd.flowAt(it, t, t >= 26.9, .9));
    /* interfaces */
    I_M.ui.upd(t, tc.M); I_B.ui.upd(t, tc.B); I_S.ui.upd(t, tc.S);
    /* barre de commande */
    let vis = 0, txtS = ''; CMD.forEach(([a, s]) => { if (t >= a - .1) { vis = 1; txtS = s; typed(bt, s, t, a, .55); } }); const gone = P(t, 22.85, .3); bar.style.opacity = (vis ? cl(P(t, 17.1, .2) * 3) : 0) * (1 - gone); bar.style.visibility = bar.style.opacity > .01 ? 'visible' : 'hidden'; if (!vis) bt.textContent = '';
    CMD.slice().reverse().some(([a, s]) => { if (t >= a - .1) { typed(bt, s, t, a, .55); return true; } return false; });
    hand.upd(t);
    /* s5 : Claude prépare → l'outil exécute */
    rise(c1, t, s5.start + .1, 60, .4); c1.style.opacity = c1.style.opacity * (1 - P(t, s6.start - .1, .3)); rise(c2, t, s5.start + 1.15, 60, .4); c2.style.opacity = c2.style.opacity * (1 - P(t, s6.start - .1, .3));
    /* s6 : la roue refaite est barrée, puis chef d'orchestre */
    const wp = P(t, tRef, .4), wo = 1 - P(t, tChef - .3, .3); wheel.style.opacity = cl(wp * 3) * wo; wheel.style.transform = `scale(${(.4 + .6 * eoBack(wp)).toFixed(3)}) rotate(${(t * 90 % 360).toFixed(1)}deg)`; wheel.style.visibility = wp <= 0 || wo <= 0 ? 'hidden' : 'visible';
    const xp = P(t, tRou, .3); cross.style.opacity = cl(xp * 3) * wo; cross.style.transform = `scale(${(2 - eoBack(xp)).toFixed(3)})`; cross.style.visibility = xp <= 0 || wo <= 0 ? 'hidden' : 'visible';
    rise(chef, t, tChef - .05, 60, .45); };
});

/* ----- 4 — fin : ta valeur n'est pas le code ; commente « outils » et abonne-toi ----- */
scene('fin', ['Ta valeur : pas le code', 'Ton résultat et ton temps', 'Commente « outils »'], (root, m) => {
  const s7 = S(m, 's7'), s8 = S(m, 's8');
  const tCo = wt(s7, 'code'), tRe = wt(s7, 'résultat'), tTe = wt(s7, 'temps'), tOu = wt(s8, 'outils'), tAb = wt(s8, 'abonne');
  const hd = titres(root, [[`Ta valeur :${hl('pas le code', RD)}`, s7.start - .1], [`Ton${hl('résultat')}et ton${hl('temps', GR)}`, tRe - .2], [`Commente${hl('« outils »')}`, s8.start - .1]]);
  const cd = bx(root, 60, 480, 960, 170, `border-radius:36px;background:#fff;box-shadow:${SHD}`); cd.dataset.bleed = '';
  ui(cd, '{ code }', 60, 0, 600, 170, `font:800 64px/1 ui-monospace,Menlo,monospace;color:${INK2}`); const strike = bx(cd, 50, 82, 0, 8, `border-radius:4px;background:${RR}`);
  const nb = bx(cd, 700, 40, 200, 90, `border-radius:45px;background:${RD}`); ui(nb, 'Pas ça', 0, 0, 200, 90, `justify-content:center;font:900 34px/1 var(--font);color:${INK2}`);
  const rs = bx(root, 60, 690, 470, 330, `border-radius:36px;background:#fff;box-shadow:${SHD}`); rs.dataset.bleed = '';
  ui(rs, 'Résultat', 30, 24, 400, 50, `font:900 38px/1 var(--font);color:${INK2}`); [['Posts programmés', 0], ['Newsletter prête', 1], ['Suivi à jour', 2]].forEach(([n, i]) => { chk(rs, 30, 104 + i * 70, 48, GD); ui(rs, n, 92, 104 + i * 70, 360, 48, `font:700 27px/1 var(--font);color:${INK2};white-space:nowrap`); });
  const tm = bx(root, 560, 690, 460, 330, `border-radius:36px;background:#fff;box-shadow:${SHD}`); tm.dataset.bleed = '';
  ui(tm, 'Temps', 30, 24, 400, 50, `font:900 38px/1 var(--font);color:${INK2}`);
  const clock = bx(tm, 130, 100, 200, 200, `border-radius:50%;background:${GR};box-shadow:inset 0 0 0 10px #fff`); const hand1 = bx(clock, 96, 44, 8, 60, `border-radius:4px;background:${INK2};transform-origin:50% 100%`); const hand2 = bx(clock, 96, 70, 8, 34, `border-radius:4px;background:${INK2};transform-origin:50% 100%`);
  const cm = bx(root, 60, 1070, 960, 150, `border-radius:36px;background:#fff;box-shadow:${SHD}`); cm.dataset.bleed = '';
  bx(cm, 28, 36, 78, 78, `border-radius:50%;background:${VI}`); const ci = bx(cm, 126, 30, 640, 90, 'border-radius:45px;background:#F2F7FE;border:2px solid #DCE8F9'); const ct = ui(ci, '', 28, 0, 590, 90, `font:600 34px/1 var(--font);color:${INK2};white-space:nowrap`);
  const sd = BTN(cm, 790, 40, 150, 70, 'Publier', AD, '#fff', 28);
  const sb = bx(root, 60, 1260, 960, 150, `border-radius:75px;background:${AC};box-shadow:${SHD}`); sb.dataset.bleed = ''; const sl = ui(sb, "S'abonner", 0, 0, 960, 150, 'justify-content:center;font:900 66px/1 var(--font);color:#fff');
  const tSend = tOu + .85, tSub = tAb + .5;
  const hnd = makeHand(root, handPath({ t: s8.start - .2, x: 880, y: 1500 }, [{ t: tSend, x: 865, y: 1105 }, { t: tSub + .15, x: 640, y: 1335 }], { t: m.end, x: 700, y: 1380 }), [tSend, tSub + .15]);
  ev('pop', s7.start); ev('thump', tCo, { amp: .7 }); ev('ding', tRe, { f: 1318 }); ev('ding', tTe, { f: 1568 }); ev('tick', tOu, { f: 1400 }); ev('tick', tSend, { f: 1500 }); ev('ding', tSend + .1, { f: 1175 }); ev('tick', tSub + .15, { f: 1500 }); ev('ding', tSub + .25, { f: 1318 });
  return t => { hd(t); rise(cd, t, s7.start - .05, 100); strike.style.width = (P(t, tCo - .1, .3) * 340).toFixed(1) + 'px'; cd.style.opacity = cl(P(t, s7.start - .05, .5) * 3) * (1 - .35 * P(t, tCo, .3));
    rise(nb, t, tCo + .1, 40, .35); rise(rs, t, tRe - .1, 120, .55); rise(tm, t, tTe - .2, 120, .55);
    const sp = P(t, tTe - .1, 1.2); hand1.style.transform = `rotate(${(sp * 720).toFixed(1)}deg)`; hand2.style.transform = `rotate(${(sp * 60 + 20).toFixed(1)}deg)`;
    rise(cm, t, s8.start - .05, 100); typed(ct, 'outils', t, tOu - .05, .4); BTN; sd.b.style.background = t >= tSend ? GD : AD; sd.l.textContent = t >= tSend ? 'Publié' : 'Publier';
    rise(sb, t, tAb - .1, 100); const on = t >= tSub + .15; sb.style.background = on ? GD : AC; sl.textContent = on ? 'Abonné' : "S'abonner";
    hnd.upd(t); };
});
