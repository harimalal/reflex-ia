/* ===== reel n°16 v7 — « Ton texte sent l'IA ? » : tutoriel adapté au contenu (texte réel avec tics surlignés un à un, cartes Wikipédia / StoryScope,
   ChatGPT qui se remplit en liste qui se coche, avant / après empilés, bonus). Plan large : cartes pleine hauteur (y 450 → 1450), pas de zoom de caméra. ===== */
OUV.pillY = 1380;
ORIG.avant = ['#F6F5FB', 'rgba(229,56,59,.12)', 'rgba(108,92,231,.12)'];
ORIG.contexte = ['#E8F3FB', 'rgba(59,139,212,.16)', 'rgba(108,92,231,.10)'];
ORIG.methode = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(59,139,212,.12)'];
ORIG.apres = ['#EAF7F1', 'rgba(25,169,116,.16)', 'rgba(59,139,212,.10)'];
ORIG.bonus = ['#F1EFFD', 'rgba(108,92,231,.16)', 'rgba(229,56,100,.08)'];
const V16 = '#6C5CE7', R16 = '#E5383B';
const KX = 60, KW = 960, KY = 450, KH = 1000;
/* ronde cochée : s'allume en vert quand la règle est écrite */
const rond16 = (p, x, y, d) => { const e = mk(p, 'abs', ICON.check()); e.dataset.deco = ''; place(e, x, y, d, d); e.style.cssText += `;border-radius:50%;background:#C9C7DA;padding:${d * .2}px`; return e; };

/* ----- 0 — ouverture : la couverture en calques ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : un post qui sent l'IA (exemple), les 5 tics surlignés un à un, au mot près ----- */
const POST = 'Dans le travail, l\'IA n\'est <m>pas seulement</m> un outil<m> — </m>c\'est aussi un vrai partenaire. <m>De plus</m>, elle joue un rôle <m>crucial</m> dans notre efficacité. <m>J\'espère que cela t\'aide&#8239;!</m>';
const POST_TXT = 'Dans le travail, l\'IA n\'est pas seulement un outil — c\'est aussi un vrai partenaire. De plus, elle joue un rôle crucial dans notre efficacité. J\'espère que cela t\'aide !';
scene('avant', ['Un post qui sent l\'IA', 'Ton post', 'Exemple', POST_TXT, '5 tics d\'IA', '1 tic', '2 tics', '3 tics', '4 tics', '5 tics'], (root, m) => {
  const s2 = S(m, 's2');
  const tT = [wt(s2, 'seulement'), wt(s2, 'tiret'), wt(s2, 'plus'), wt(s2, 'crucial'), wt(s2, 'espere')].map(x => x - .1), tC = wt(s2, 'cinq') - .1;
  const hd = titres(root, [['Un post qui ' + kc('sent l\'IA', R16), m.start + .05], [kc('5 tics', R16) + ' d\'IA', tC]]);
  const c = card(root, KX, KY, KW, KH);
  const av = mk(c, 'abs', null); av.dataset.deco = ''; place(av, 40, 36, 80, 80); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  ui(c, 'Ton post', 144, 36, 400, 80, 'font:900 50px/1 var(--font)');
  pill(c, 'Exemple', KW - 40 - 210, 44, 210, 64);
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 150, KW, 3); sep.style.background = LINE;
  const body = ui(c, '<span>' + POST.replace(/<m>/g, '<span class="tic">').replace(/<\/m>/g, '</span>') + '</span>', 44, 172, KW - 88, 540, 'align-items:flex-start;font:700 58px/1.38 var(--font)');
  const tics = [...body.querySelectorAll('.tic')]; tics.forEach(e => e.style.cssText = 'border-radius:12px;padding:0 4px;transition:none');
  const cnt = pill(c, '5 tics d\'IA', 190, 820, 580, 130, 'var(--red)', 62); cnt.style.color = '#fff';
  ev('whoosh', m.start + .1, { dur: .4 }); tT.forEach((a, i) => { ev('pop', a); ev('tick', a + .05, { f: 1200 + i * 120 }); }); ev('thump', tC, { amp: .7 }); ev('ding', tC + .2, { f: 880 });
  return t => { hd(t); pop(c, t, m.start, 140);
    let n = 0; tics.forEach((e, i) => { const on = t >= tT[i]; if (on) n++; e.style.background = on ? 'rgba(229,56,59,.20)' : 'transparent'; e.style.color = on ? '#C62828' : INK; e.style.boxShadow = on ? 'inset 0 -7px 0 rgba(229,56,59,.55)' : 'none'; });
    cnt.textContent = n >= 5 ? '5 tics d\'IA' : n + (n > 1 ? ' tics' : ' tic'); cnt.style.opacity = n > 0 ? 1 : 0; cnt.style.transform = `scale(${1 + (n >= 5 ? .06 * Math.sin(P(t, tC, .4) * Math.PI) : 0)})`;
  };
});

/* ----- 2 — contexte : la liste de Wikipédia, l'étude StoryScope, puis « dis-lui quoi éviter » (carte haute) ----- */
scene('contexte', ['Pas qu\'une impression', 'Dis-lui quoi éviter', 'Wikipédia', 'Signs of AI writing', 'La liste des tics d\'IA', 'Université du Maryland', '2026', '61 608 histoires', 'L\'IA explique trop', 'Elle lisse tout', 'Source : étude StoryScope (prépublication)', 'Ne dis pas', '« fais plus humain »', 'Dis-lui', 'quoi éviter'], (root, m) => {
  const s3 = S(m, 's3'), s4 = S(m, 's4');
  const tW = s3.start + .1, tS = wt(s3, 'etude') - .1, tR = [wt(s3, 'explique') - .1, wt(s3, 'lisse') - .1], tOut = s4.start - .2;
  const hd = titres(root, [['Pas qu\'une ' + kc('impression'), s3.start - .05], ['Dis-lui quoi ' + kc('éviter'), s4.start + .1]]);
  const w = card(root, KX, KY, KW, 340);
  const wl = mk(w, 'abs', null); wl.dataset.deco = ''; place(wl, 40, 44, 110, 110); wl.style.cssText += `;border-radius:50%;background:${SOFT};display:flex;align-items:center;justify-content:center;font:900 68px/1 Georgia,serif;color:${INK}`; wl.textContent = 'W';
  ui(w, 'Wikipédia', 180, 40, 500, 66, 'font:900 56px/1 var(--font)');
  ui(w, 'Signs of AI writing', 180, 108, 700, 50, `font:700 38px/1 var(--font);color:${MUTED}`);
  ui(w, 'La liste des tics d\'IA', 40, 200, KW - 80, 100, 'font:900 62px/1 var(--font)');
  const st = card(root, KX, KY + 370, KW, KH - 370);
  ui(st, 'Université du Maryland', 40, 36, 640, 70, 'font:900 52px/1 var(--font)');
  pill(st, '2026', KW - 40 - 170, 42, 170, 62, SOFT, 36);
  ui(st, '<span><span class="hl" style="--p:1">61 608 histoires</span></span>', 40, 130, KW - 80, 110, 'font:900 84px/1 var(--font)');
  const rows = ['L\'IA explique trop', 'Elle lisse tout'].map((s, i) => { const r = mk(st, 'abs', null); r.dataset.deco = ''; place(r, 40, 270 + i * 150, KW - 80, 124); r.style.cssText += `;border-radius:30px;background:${SOFT}`;
    const ic = mk(r, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M14 14l20 20M34 14L14 34" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>'); ic.dataset.deco = ''; place(ic, 26, 22, 80, 80); ic.style.cssText += ';border-radius:50%;background:var(--red);padding:14px';
    ui(r, s, 134, 12, KW - 240, 100, 'font:900 56px/1 var(--font)'); return r; });
  ui(st, 'Source : étude StoryScope (prépublication)', 40, 580, KW - 80, 40, `font:700 30px/1 var(--font);color:${MUTED}`);
  /* carte haute : « ne dis pas … / dis-lui quoi éviter » */
  const big = card(root, KX, KY, KW, KH);
  ui(big, 'Ne dis pas', 40, 70, KW - 80, 110, `justify-content:center;font:900 76px/1 var(--font);color:${MUTED}`);
  const no = ui(big, '<span style="text-decoration:line-through;text-decoration-color:#E5383B;text-decoration-thickness:.1em">« fais plus humain »</span>', 20, 200, KW - 40, 150, 'justify-content:center;font:900 90px/1.05 var(--font);white-space:nowrap');
  const sp = mk(big, 'abs', null); sp.dataset.deco = ''; place(sp, 120, 440, KW - 240, 4); sp.style.background = LINE;
  ui(big, 'Dis-lui', 40, 520, KW - 80, 110, 'justify-content:center;font:900 90px/1 var(--font)');
  ui(big, '<span class="hl" style="--p:1">quoi éviter</span>', 20, 680, KW - 40, 200, 'justify-content:center;font:900 130px/1.05 var(--font);white-space:nowrap');
  ev('whoosh', tW, { dur: .4 }); ev('whoosh', tS, { dur: .4 }); tR.forEach(a => { ev('pop', a); ev('thump', a + .05, { amp: .5 }); }); ev('whoosh', tOut, { dur: .4 }); ev('pop', s4.start + .2); ev('ding', wt(s4, 'quoi'), { f: 1568 });
  return t => { hd(t);
    const out = P(t, tOut, .35);
    [[w, tW], [st, tS]].forEach(([e, a]) => { const p = P(t, a, .45); put(e, { y: (1 - eoBack(p)) * 160 - eo(out) * 260 + Math.sin(t * 1.5 + a) * 6 * p, s: .94 + .06 * eoBack(p), op: cl(p * 3) * (1 - out) }); e.style.visibility = out >= 1 ? 'hidden' : 'visible'; });
    rows.forEach((r, i) => { const p = P(t, tR[i], .4); put(r, { x: (1 - eoBack(p)) * -120 + Math.sin(t * 1.8 + i * 1.7) * 5 * p, op: cl(p * 3) }); });
    const pb = P(t, s4.start - .1, .5); put(big, { y: (1 - eoBack(pb)) * 200 + Math.sin(t * 1.6) * 6 * pb, s: .94 + .06 * eoBack(pb), op: cl(pb * 3) }); big.style.visibility = t < s4.start - .12 ? 'hidden' : 'visible';
  };
});

/* ----- 3 — la méthode, dans ChatGPT : texte collé, 5 règles qui s'écrivent et se cochent une à une, la souris clique sur Envoyer ----- */
const RULES = ['Pas de « non seulement… mais aussi »', 'Pas de tirets longs', 'Pas de mots creux', 'Phrases courtes, comme à l\'oral', 'Pas de morale à la fin'];
scene('methode', ['Colle ton texte', 'Ajoute 5 règles', 'Envoie', 'ChatGPT', 'Ton texte', 'collé', 'Réécris ce texte. Règles :', ...RULES], (root, m) => {
  const s5 = S(m, 's5');
  const tP = wt(s5, 'colle'), tA = wt(s5, 'ajoute'), tR = [wt(s5, 'pas', 0), wt(s5, 'pas', 1), wt(s5, 'pas', 2), wt(s5, 'phrases'), wt(s5, 'pas', 3)], tE = wt(s5, 'envoies');
  const hd = titres(root, [['Colle ton ' + kc('texte'), m.start + .05], ['Ajoute ' + kc('5 règles'), tA - .1], [kc('Envoie'), tE - .35]]);
  const c = card(root, KX, KY, KW, KH);
  logoAt(c, 'chatgpt', 40, 30, 72);
  ui(c, 'ChatGPT', 134, 30, 400, 72, 'font:900 52px/1 var(--font)');
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 130, KW, 3); sep.style.background = LINE;
  const box = mk(c, 'abs', null); box.dataset.deco = ''; place(box, 30, 150, KW - 60, 840); box.style.cssText += `;border-radius:36px;border:4px solid ${LINE};background:#FCFCFE`;
  const chip = mk(c, 'abs', null); chip.dataset.deco = ''; place(chip, 60, 180, 500, 120); chip.style.cssText += `;border-radius:26px;background:${SOFT}`;
  const doc = mk(chip, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M12 6h16l10 10v26H12z" fill="#fff" stroke="#6C5CE7" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 24h14M18 31h14" stroke="#6C5CE7" stroke-width="3.5" stroke-linecap="round"/></svg>'); doc.dataset.deco = ''; place(doc, 22, 20, 80, 80);
  ui(chip, 'Ton texte', 122, 20, 350, 48, 'font:900 42px/1 var(--font)'); ui(chip, 'collé', 122, 68, 350, 36, `font:700 30px/1 var(--font);color:${MUTED}`);
  const head = ui(c, 'Réécris ce texte. Règles :', 60, 320, KW - 120, 70, 'font:900 50px/1 var(--font)');
  const RY = 408, RS = 98;
  const rows = RULES.map((r, i) => { const rc = rond16(c, 60, RY + i * RS + 12, 64); const tx = ui(c, '', 150, RY + i * RS, KW - 240, 88, 'font:800 44px/1.1 var(--font);white-space:nowrap'); return { rc, tx }; });
  const send = mk(c, 'abs', '<svg viewBox="0 0 48 48" width="100%" height="100%"><path d="M24 36V12M13 23l11-11 11 11" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>'); send.dataset.deco = '';
  const SX = KW - 30 - 40 - 120, SY = 860; place(send, SX, SY, 120, 120); send.style.cssText += `;border-radius:50%;background:${INK};padding:24px`;
  const cur = makeCursor(root, [{ t: m.start + .3, x: 880, y: 1500 }, { t: tE - .05, x: KX + SX + 60, y: KY + SY + 60 }, { t: tE + 2, x: KX + SX + 60, y: KY + SY + 60 }]);
  const clicks = makeClicks(root, cur, [tE]);
  ev('whoosh', m.start + .1, { dur: .4 }); ev('pop', tP + .1); ev('pop', tA + .05); ev('tick', tE, { f: 2400 }); ev('whoosh', tE + .1, { dur: .4 }); ev('ding', tE + .3, { f: 1568 });
  tR.forEach((a, i) => { const end = i < 4 ? tR[i + 1] - .2 : a + 1.1; const n = Math.max(3, Math.round((end - a) / .09)); for (let k = 0; k < n; k++) ev('tick', a + k * (end - a) / n, { f: 2600 + (k % 5) * 60, amp: .35 }); ev('ding', end, { f: 1318, amp: .4 }); });
  return t => { hd(t); pop(c, t, m.start, 140);
    const pc = P(t, tP, .4); put(chip, { y: (1 - eoBack(pc)) * 40, s: .9 + .1 * eoBack(pc), op: cl(pc * 3) });
    head.style.opacity = t >= tA ? 1 : 0;
    rows.forEach((o, i) => { const end = i < 4 ? tR[i + 1] - .2 : tR[i] + 1.1, r = RULES[i], p = cl((t - tR[i]) / Math.max(.2, end - tR[i]));
      o.tx.textContent = t >= tR[i] ? r.slice(0, Math.round(r.length * p)) : ''; o.rc.style.opacity = t >= tR[i] ? 1 : 0; o.rc.style.background = p >= 1 ? 'var(--green)' : '#C9C7DA'; o.rc.style.transform = `scale(${1 + .25 * Math.sin(P(t, end, .3) * Math.PI)})`; });
    box.style.borderColor = t >= tA ? 'var(--violet)' : LINE;
    const sent = t >= tE; send.style.background = sent ? 'var(--green)' : INK; send.style.transform = `scale(${1 - .1 * Math.sin(P(t, tE - .1, .25) * Math.PI)})`;
    cur.upd(t); clicks(t); };
});

/* ----- 4 — le résultat : avant / après empilés (exemple) ----- */
const APRES = 'L\'IA me fait gagner du temps chaque jour. Je lui donne mes mails, elle prépare les réponses. Je relis, j\'envoie.';
scene('apres', ['Le résultat', 'Avant', 'Après', 'Exemple', POST_TXT, APRES], (root, m) => {
  const s7 = S(m, 's7');
  const tB = wt(s7, 'direct') - .25;
  const hd = titres(root, [['Le ' + kc('résultat', GR11_16()), m.start + .05]]);
  const a = card(root, KX, KY, KW, 440);
  pill(a, 'Avant', 40, 34, 190, 62, 'rgba(229,56,59,.16)', 34).style.color = '#C62828';
  pill(a, 'Exemple', KW - 40 - 210, 34, 210, 62);
  ui(a, POST_TXT, 40, 120, KW - 80, 300, `align-items:flex-start;font:700 44px/1.34 var(--font);color:${MUTED};text-decoration:line-through;text-decoration-color:rgba(229,56,59,.6)`);
  const b = card(root, KX, KY + 470, KW, KH - 470);
  pill(b, 'Après', 40, 34, 190, 62, 'rgba(25,169,116,.18)', 34).style.color = '#0E7A50';
  ui(b, APRES, 40, 120, KW - 80, 390, 'align-items:flex-start;font:900 62px/1.28 var(--font)');
  ev('whoosh', m.start + .1, { dur: .4 }); ev('whoosh', tB, { dur: .4 }); ev('ding', tB + .3, { f: 1568 });
  return t => { hd(t); pop(a, t, m.start, 120); const o = a.style.opacity; a.style.opacity = .92 * o; pop(b, t, tB, 180); };
});
function GR11_16() { return '#0E8F5F'; }

/* ----- 5 — bonus : les mêmes règles dans les instructions personnalisées ----- */
scene('bonus', ['Bonus : automatique', 'Personnalisation', 'Instructions personnalisées', 'Enregistré', ...RULES], (root, m) => {
  const s8 = S(m, 's8');
  const tI = wt(s8, 'colle') - .1, tE = wt(s8, 'personnalisees') + .3;
  const hd = titres(root, [['Bonus : ' + kc('automatique'), m.start + .05]]);
  const c = card(root, KX, KY, KW, KH);
  ui(c, 'Personnalisation', 40, 34, 640, 76, 'font:900 56px/1 var(--font)');
  const sep = mk(c, 'abs', null); sep.dataset.deco = ''; place(sep, 0, 140, KW, 3); sep.style.background = LINE;
  ui(c, 'Instructions personnalisées', 40, 170, KW - 80, 70, 'font:900 48px/1 var(--font)');
  const area = mk(c, 'abs', null); area.dataset.deco = ''; place(area, 40, 260, KW - 80, 560); area.style.cssText += `;border-radius:30px;border:4px solid var(--violet);background:#FCFCFE`;
  const rows = RULES.map((r, i) => { const rc = rond16(c, 70, 300 + i * 105 + 12, 64); const tx = ui(c, '', 160, 300 + i * 105, KW - 250, 88, 'font:800 44px/1.1 var(--font);white-space:nowrap'); return { rc, tx }; });
  const btn = ui(c, 'Enregistré', 40, 850, KW - 80, 116, `justify-content:center;border-radius:32px;background:var(--green);color:#fff;font:900 52px/1 var(--font)`);
  ev('whoosh', m.start + .1, { dur: .4 }); ev('ding', tE + .5, { f: 1568 });
  for (let k = 0; k < 14; k++) ev('tick', tI + k * .08, { f: 2600 + (k % 5) * 60, amp: .3 });
  return t => { hd(t); pop(c, t, m.start, 140);
    RULES.forEach((r, i) => { const a = tI + i * .26, p = cl((t - a) / .24), o = rows[i]; o.tx.textContent = t >= a ? r.slice(0, Math.round(r.length * p)) : ''; o.rc.style.opacity = t >= a ? 1 : 0; o.rc.style.background = p >= 1 ? 'var(--green)' : '#C9C7DA'; });
    pop(btn, t, tE + .4, 40); };
});

/* ----- 6 — appel : « Retrouve le détail de tout ça en commentant « texte » » → « texte » tapé, le détail arrive ----- */
scene('cta', ['Commente « texte »', 'texte', 'Le détail de tout ça', 'ChatGPT', 'Claude'], (root, m) => {
  const k1 = S(m, 'k1');
  const lab = swap(root, 'lbl w', [{ html: 'Commente « <span class="hl" style="margin:0 .08em;--p:1">texte</span> »', a: k1.start - .1 }], 84, LAB_Y, 846, LAB_H);
  const lg = ['chatgpt', 'claude'].map((k, i) => { const e = bx(root, 540 - 215 + i * 250, 470, 180, 180, 'border-radius:46px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center'); const im = img(e, `assets/logos/${k}.png`); im.style.cssText += ';width:118px;height:118px;object-fit:contain'; return e; });
  const cm = mk(root, 'abs', null); cm.dataset.deco = ''; place(cm, 84, 850, 846, 200); cm.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const av = mk(cm, 'abs', null); av.dataset.deco = ''; place(av, 34, 50, 100, 100); av.style.cssText += ';border-radius:50%;background:#C9C4F2';
  const ty = txt(cm, 'mname', '', 160, 40, 540, 120); ty.style.cssText += ';display:flex;align-items:center;font:900 70px/1 var(--font);color:#0F1020;letter-spacing:-.03em';
  const snd = mk(cm, 'abs', ICON.send()); snd.dataset.deco = ''; place(snd, 846 - 34 - 110, 45, 110, 110); snd.style.cssText += ';border-radius:50%;background:#6C5CE7;padding:28px';
  const doc = mk(root, 'abs', null); doc.dataset.deco = ''; place(doc, 84, 1110, 846, 260); doc.style.cssText += ';background:#fff;border-radius:40px;box-shadow:0 24px 60px rgba(0,0,0,.35)';
  const di = mk(doc, 'abs', PDFI); di.dataset.deco = ''; place(di, 40, 50, 150, 160);
  const dt = txt(doc, 'mname', 'Le détail de tout ça', 220, 40, 590, 180); dt.style.cssText += ';display:flex;align-items:center;font:900 54px/1.1 var(--font);color:#0F1020;letter-spacing:-.02em';
  const WORD = 'texte', typeAt = wt(k1, 'commentant') + .25, ST = .12, tSend = typeAt + WORD.length * ST + .15, tDoc = Math.max(wt(k1, 'detail') - .1, tSend + .3);
  ev('whoosh', m.start + .2, { dur: .5 }); lg.forEach((_, i) => ev('pop', m.start + .35 + i * .08)); WORD.split('').forEach((_, i) => ev('tick', typeAt + i * ST, { f: 2600 + i * 40 })); ev('pop', tSend); ev('ding', tSend + .1, { f: 1174 }); ev('ding', tDoc + .3, { f: 1568 });
  return t => { lab(t);
    lg.forEach((e, i) => { const p = P(t, m.start + .35 + i * .08, .45); put(e, { y: (1 - eoBack(p)) * 200 + Math.sin(t * 1.6 + i) * 5 * p, r: Math.sin(t + i) * 3 * p, s: .6 + .4 * eoBack(p), op: cl(p * 3) }); });
    const pc = P(t, m.start + .6, .5); put(cm, { y: (1 - eoBack(pc)) * 260, s: .94 + .06 * eoBack(pc), op: cl(pc * 3) });
    ty.textContent = WORD.slice(0, Math.floor(cl((t - typeAt) / ST, 0, WORD.length)));
    const sp = P(t, tSend, .3); snd.style.transform = `scale(${1 + .25 * Math.sin(sp * Math.PI)})`; snd.style.background = sp >= 1 ? 'var(--green)' : '#6C5CE7';
    const pd = P(t, tDoc, .5); put(doc, { y: (1 - eoBack(pd)) * 220 + Math.sin(t * 1.4) * 6 * pd, s: .9 + .1 * eoBack(pd), op: cl(pd * 3) }); doc.style.visibility = pd <= 0 ? 'hidden' : 'visible'; };
});
