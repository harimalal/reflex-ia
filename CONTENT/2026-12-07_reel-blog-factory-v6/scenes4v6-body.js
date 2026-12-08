/* ===== reel n°4 v6 « 64 articles de blog en deux mois » (7/12/2026) — style caméra du n°2 v6b (REELS_COMMUN/STYLE_CAMERA.md).
   Vrai : l'article « Make vs n8n (2026) » capturé sur reflex-ia.com (titre, tarifs, questions fréquentes ; 96/100 au journal), ses mots-clés et son angle (.md),
   les phases et les 5 critères pondérés de SKILL_BLOG_FACTORY.md, les 64 lignes « Publié — NN/100 » d'août-septembre (AUTOMATION/production_log.md)
   avec l'aperçu réel de chaque page, 4 vraies pages du blog. Reconstitué : Google, éditeur, assistant IA générique, terminal Claude Code, carte d'audit. ===== */
OUV.pillY = 1330;
const B4 = ['#F6F5FB', 'rgba(108,92,231,.10)', 'rgba(59,139,212,.06)'];
['probleme', 'etapes', 'chiffres', 'exemples'].forEach(k => ORIG[k] = B4);
const V4 = '#6C5CE7', G4 = '#19A974', R4 = '#E5383B', MONO4 = "'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace";
window.LOG4 = [["2026-08-02", "Coût réel des LLM (2026) : Claude, DeepSeek et Mistral", 90], ["2026-08-03", "Copy.ai 2026 : forces, failles et verdict honnête", 87], ["2026-08-03", "Notion AI vs Coda AI vs Craft : comparatif 2026", 91], ["2026-08-04", "Jasper AI 2026 : prix décortiqués et verdict honnête", 93], ["2026-08-04", "Writesonic 2026 : test complet — prix, GEO et limites", 92], ["2026-08-05", "Semrush vs Ahrefs vs SE Ranking : comparatif SEO 2026", 91], ["2026-08-05", "Taskade 2026 : remplacer Notion, Trello et Slack ?", 93], ["2026-08-06", "Copywriting IA 2026 : Jasper, Copy.ai ou Writesonic ?", 85], ["2026-08-06", "Prospection LinkedIn 2026 : Clay, Expandi ou Waalaxy ?", 86], ["2026-08-07", "Make vs n8n 2026 : lequel choisir pour automatiser ?", 96], ["2026-08-07", "Zapier gratuit ou payant en 2026 : le guide pour débuter", 95], ["2026-08-08", "Jasper Brand Voice : prix du plan Business (2026)", 89], ["2026-08-08", "Semrush + Make : reporting SEO automatisé (prix du stack)", 91], ["2026-08-09", "Copy.ai vs Jasper : le match publicités 2026", 95], ["2026-08-11", "Claude Projects vs Notion AI vs GPTs en équipe : le match", 91], ["2026-08-11", "Copy.ai pour agences : plans et multi-clients (2026)", 90], ["2026-08-11", "ManyChat vs Chatfuel 2026 : quel chatbot Instagram/DM ?", 92], ["2026-08-11", "Voiceflow vs Botpress : quel chatbot IA choisir en 2026 ?", 92], ["2026-08-12", "Taskade pour freelances : prix et organisation de 5 clients", 100], ["2026-08-12", "Writesonic + Make : 100 meta descriptions SEO, quel plan ?", 100], ["2026-08-15", "Notion AI, Mem.ai ou Obsidian : quel PKM choisir en 2026 ?", 90], ["2026-08-15", "n8n vs Zapier vs Make : le guide pour choisir en 2026", 92], ["2026-08-16", "Clay + Make vs Sales Navigator : prospection LinkedIn", 93], ["2026-08-16", "CrewAI, AutoGPT ou AgentGPT : quel agent IA pour leads ?", 88], ["2026-08-16", "Ebook IA : Jasper+Designrr peut-il battre ChatGPT+Canva ?", 93], ["2026-08-16", "ElevenLabs vs Resemble AI : quel clonage vocal en 2026 ?", 94], ["2026-08-16", "Midjourney vs Ideogram : quelle IA image pour le texte ?", 92], ["2026-08-16", "Shorts et Reels IA 2026 : Opus Clip, Quso ou Munch ?", 86], ["2026-08-16", "Writesonic e-commerce : prix et Bulk Generator (2026)", 88], ["2026-08-17", "Make + Claude : relance commerciale, prix et méthode", 91], ["2026-08-17", "Notion + Make : prix et workflow d'onboarding client (2026)", 93], ["2026-09-12", "HeyGen, Synthesia ou Colossyan : quel avatar IA français ?", 93], ["2026-09-12", "Perplexity vs Google et ChatGPT : quel moteur IA en 2026 ?", 92], ["2026-09-13", "7 Zaps Zapier qui font gagner du temps aux freelances (2026)", 93], ["2026-09-13", "Surfer SEO vs Frase vs MarketMuse : quel choisir en 2026", 96], ["2026-09-13", "n8n + OpenAI : agent IA auto-hébergé, le coût réel (2026)", 90], ["2026-09-14", "Chatbot IA service client : Make, Chatbase ou Dante AI ?", 90], ["2026-09-14", "Notion AI peut-il remplacer un logiciel de proposition commerciale ?", 92], ["2026-09-15", "Automatiser ses visuels réseaux sociaux avec Make (2026)", 90], ["2026-09-15", "Notion AI : automatiser son calendrier éditorial (2026)", 92], ["2026-09-16", "Make pour alimenter son CRM depuis les emails (2026)", 93], ["2026-09-16", "Make pour répondre aux avis Google automatiquement (2026)", 92], ["2026-09-17", "Make AI Agents : quelle autonomie, quels risques (2026)", 100], ["2026-09-18", "Automatiser le tri des CV avec Make (2026)", 93], ["2026-09-18", "Automatiser sa facturation freelance avec Make (2026)", 89], ["2026-09-19", "Notion AI : bibliothèque de contrats freelance (2026)", 95], ["2026-09-20", "Make pour automatiser un programme de coaching (2026)", 91], ["2026-09-20", "Notion AI : suivi et relance de devis (2026)", 94], ["2026-09-21", "Automatiser sa comptabilité freelance avec Make (2026)", 92], ["2026-09-21", "Automatiser son reporting client avec Make (2026)", 96], ["2026-09-22", "Agence créative : automatiser sa production avec Make (2026)", 100], ["2026-09-22", "Automatiser sa veille technologique avec Make (2026)", 96], ["2026-09-23", "Automatiser son community management avec Make (2026)", 100], ["2026-09-23", "Runway vs Kling vs Veo 3 : quel générateur vidéo IA (2026) ?", 100], ["2026-09-24", "Analyser le sentiment de ses avis clients avec Make (2026)", 93], ["2026-09-24", "Descript vs Riverside vs Podcastle : quelle suite IA podcast ?", 94], ["2026-09-25", "Automatiser la création d'un livre blanc B2B avec Make (2026)", 91], ["2026-09-25", "Notion AI : automatiser l'onboarding RH de vos employés (2026)", 90], ["2026-09-28", "Automatiser la transcription d'appels avec Zapier (2026)", 93], ["2026-09-28", "Créer un agent IA RAG avec Make pour sa PME (2026)", 94], ["2026-09-29", "Automatiser la traduction d'articles avec Make (2026)", 92], ["2026-09-29", "Automatiser la vente de produits numériques avec Make (2026)", 90], ["2026-09-30", "Automatiser le suivi des candidatures RH avec Make (2026)", 90], ["2026-09-30", "Lead scoring IA avec HubSpot et Make : prix et tuto (2026)", 90]];
const FAQ4 = ['n8n est-il vraiment gratuit en self-hosted ?', 'Make est-il conforme au RGPD en 2026 ?', 'Peut-on utiliser Make et n8n ensemble ?', 'Make ou n8n pour construire des agents IA ?'];
const KW4 = ['make vs n8n', 'make.com', 'n8n', 'no-code', 'self-hosted', 'RGPD', 'agents IA'];
const PH4 = ['PHASE 0 : QUESTIONS MINING', 'PHASE 1 : RECHERCHE WEB RÉELLE', 'PHASE 2 : RÉDACTION COMPLÈTE', 'PHASE 3 : AUDIT QUALITÉ', 'PHASE 4 : PUBLICATION'];
const CRI4 = [['SEO technique', 20], ['Qualité du contenu', 25], ['Facilité de lecture', 20], ['Rétention', 20], ['Détection IA', 15]];
const ART = { src: 'assets/shots/duel.jpg', W: 1280, H: 17309 };   /* vraie page « Make vs n8n (2026) » */

/* ----- 0 — ouverture ----- */
scene('intro', [], introCover);

/* ----- 1 — le problème : ce que cherche le lecteur (Google), mots-clés, angle ; à la main (des jours) ; une IA sans méthode (texte moyen) ----- */
scene('probleme', ['Ce que cherche le lecteur', 'Les mots-clés', 'Un angle original', 'À la main : des jours', 'Une IA sans méthode', 'Un texte moyen'], (root, m) => {
  const p1 = S(m, 'p1'), p2 = S(m, 'p2'), tL = wt(p1, 'lecteur') - .3, tK = wt(p1, 'mots') - .2, tA = wt(p1, 'angle') - .2, tM = p2.start - .1, tI = wt(p2, 'methode') - .6, tT = wt(p2, 'moyen') - .3;
  const hd = titres(root, [['Ce que cherche le ' + kc('lecteur'), p1.start - .1], [kc('Les mots-clés'), tK], ['Un ' + kc('angle original'), tA], ['À la main : des ' + kc('jours'), tM], [kc('Une IA') + ' sans méthode', tI], [kc('Un texte moyen'), tT]]);
  const PL = plateau(root), W = PL.w;
  /* Google (reconstitution) avec les vraies questions de l'article */
  const G = carte(W, 90, 0, 900, 900); recon(G, 660, 16);
  ui(G, '<span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span>', 36, 30, 220, 70, 'font:700 56px/1 Arial,sans-serif;white-space:nowrap');
  const sb = bx(G, 36, 120, 828, 84, 'border-radius:36px;border:2px solid #DADCE0'), sq = ui(sb, '', 30, 0, 760, 72, 'font:500 32px/1 Arial,sans-serif;color:#202124;white-space:nowrap');
  ui(G, 'Autres questions posées', 36, 240, 760, 60, 'font:700 36px/1 Arial,sans-serif;color:#202124;white-space:nowrap');
  const Q = FAQ4.map((q, i) => { const r = bx(G, 36, 320 + i * 136, 828, 130, 'border-top:2px solid #EBEBEB'); ui(r, q, 10, 0, 780, 130, 'font:500 36px/1.2 Arial,sans-serif;color:#202124;white-space:normal'); return r; });
  const hQ = halo(W, 120, 314, 840, 560, V4);
  /* mots-clés réels (frontmatter) */
  const K = carte(W, 1100, 0, 760, 900); ui(K, 'Mots-clés', 40, 34, 600, 70, 'font:900 52px/1 var(--font);white-space:nowrap');
  const chips = KW4.map((k, i) => ui(K, k, 40, 140 + i * 104, 680, 84, 'padding:0 28px;border-radius:42px;background:#E8F0FE;font:700 42px/1 var(--font);color:#1A56C4;white-space:nowrap;width:auto'));
  /* l'angle réel de l'article */
  const A = carte(W, 1960, 0, 860, 900, 'background:#FFF8E1;border:4px solid #E5A800'); ui(A, '<span><b>Angle de l\'article :</b><br>« ce qui suit est différent : des chiffres réels, des cas concrets, et un verdict assumé selon ton profil exact ».</span>', 60, 0, 740, 900, 'font:800 56px/1.3 var(--font);white-space:normal');
  /* à la main (éditeur, reconstitution) */
  const E = carte(W, 2960, 0, 900, 960); recon(E, 660, 16); const day = pill(E, 'Jour 1', 680, 60, 180, 64, '#0F1020', 32); day.style.color = '#fff';
  const wc = ui(E, '0 mot', 60, 60, 400, 64, 'font:800 32px/1 var(--font);color:#6A6B80;white-space:nowrap'); const dt = ui(E, '', 60, 150, 780, 780, 'align-items:flex-start;display:block;font:400 36px/1.5 Georgia,serif;color:#202124;white-space:normal');
  /* une IA sans méthode (reconstitution, réponse d'exemple) */
  const C = carte(W, 4000, 0, 900, 560, 'background:#F7F7F8'); recon(C, 660, 16);
  const um = ui(C, '', 300, 60, 560, 72, 'justify-content:flex-start;padding:0 24px;border-radius:24px;background:#E9E9EB;font:500 30px/1 var(--font);white-space:nowrap');
  const an = ui(C, '', 40, 170, 820, 360, 'align-items:flex-start;display:block;font:400 34px/1.45 var(--font);color:#202124;white-space:normal');
  const clones = [0, 1, 2].map(i => { const c = carte(W, 4000 + i * 310, 620, 290, 330); bx(c, 20, 24, 210, 22, 'border-radius:11px;background:#D8D8DE'); bx(c, 20, 64, 250, 14, 'border-radius:7px;background:#ECECF0'); bx(c, 20, 90, 230, 14, 'border-radius:7px;background:#ECECF0');
    ui(c, '« ça dépend de vos besoins »', 10, 130, 270, 64, 'justify-content:center;border-radius:10px;background:#FFE08A;font:800 21px/1.1 var(--font);white-space:nowrap'); bx(c, 20, 220, 250, 14, 'border-radius:7px;background:#ECECF0'); bx(c, 20, 246, 190, 14, 'border-radius:7px;background:#ECECF0'); return c; });
  const cur = makeCursor(W, [{ t: p1.start, x: 700, y: 400 }, { t: p1.start + .3, x: 500, y: 146 }, { t: tL + .2, x: 500, y: 330 }, { t: tK, x: 1300, y: 250 }, { t: tA, x: 2400, y: 700 }, { t: tM, x: 3300, y: 300 }, { t: tI, x: 4400, y: 96 }, { t: tT, x: 4300, y: 800 }, { t: m.end, x: 4500, y: 820 }]);
  const clk = makeClicks(W, cur, [p1.start + .3, tL + .2, tI + .1]);
  ticks(p1.start + .35, 8, 2500); ev('whoosh', tK, { dur: .5 }); ev('whoosh', tA, { dur: .5 }); ev('whoosh', tM, { dur: .6 }); ticks(tM + .3, 10, 2300); ev('whoosh', tI, { dur: .6 }); ticks(tI + .2, 6, 2500); [0, 1, 2].forEach(i => ev('thump', tT + .2 + i * .25, { amp: .3 }));
  return t => { hd(t); typeIn(sq, 'make ou n8n', t, p1.start + .4, p1.start + 1.2); Q.forEach((r, i) => glisse(r, t, p1.start + 1.0 + i * .15, 60, 0, .4)); haloUpd(hQ, t, tL + .1, tK);
    chips.forEach((c, i) => glisse(c, t, tK + .2 + i * .12, 80, 0, .35)); glisse(A, t, tA, 0, 80);
    const TXT = 'La plupart des comparatifs Make vs n8n t\'expliquent que « ça dépend de tes besoins » et s\'arrêtent là. Ce n\'est pas utile…'; typeIn(dt, TXT, t, tM + .3, tI - .2); wc.textContent = (dt.textContent.trim() ? dt.textContent.trim().split(/\s+/).length : 0) + ' mots sur ≈ 5 000';
    day.textContent = 'Jour ' + (1 + Math.min(2, Math.floor(3 * cl((t - tM) / Math.max(.5, tI - tM)))));
    typeIn(um, 'Écris un article Make vs n8n', t, tI + .2, tI + 1.0); um.style.visibility = t < tI + .15 ? 'hidden' : 'visible';
    typeIn(an, 'Make et n8n sont deux outils d\'automatisation populaires. Le choix dépend de vos besoins, de votre budget et de votre niveau technique…', t, tI + 1.1, tT + .3);
    clones.forEach((c, i) => glisse(c, t, tT + .2 + i * .25, 0, 120)); cur.upd(t, 1); clk(t);
    PL.cam(t, [{ t: m.start, x: 540, y: 450, z: 1.0 }, { t: tK - .1, x: 540, y: 455, z: 1.0 }, { t: tK + .4, x: 1480, y: 450, z: 1.0 }, { t: tA - .1, x: 1480, y: 455, z: 1.0 }, { t: tA + .4, x: 2390, y: 450, z: 1.0 }, { t: tM - .1, x: 2390, y: 455, z: 1.0 }, { t: tM + .5, x: 3410, y: 480, z: .96 }, { t: tI - .1, x: 3410, y: 485, z: .96 }, { t: tI + .5, x: 4450, y: 475, z: 1.02 }, { t: m.end, x: 4450, y: 480, z: 1.02 }]); };
});

/* ----- 2 — le système : terminal + skill, puis la caméra va chercher dans le VRAI article ce que chaque phase produit, puis l'audit ----- */
scene('etapes', ['Un système, étape par étape', 'Phase 0 : les vraies questions', 'Phase 1 : recherche web', 'Phase 2 : il rédige', 'Phase 3 : audit sur 100'], (root, m) => {
  const s1 = S(m, 's1'), s2 = S(m, 's2'), s3 = S(m, 's3'), s4 = S(m, 's4'), s5 = S(m, 's5'), tSk = wt(s1, 'skills') - .3, tSc = wt(s5, '100') - .1, tQ = wt(s5, '80') - .2;
  const hd = titres(root, [['Un système, ' + kc('étape par étape'), s1.start - .1], ['Phase 0 : ' + kc('les vraies questions'), s2.start - .1], ['Phase 1 : ' + kc('recherche web'), s3.start - .1], ['Phase 2 : ' + kc('il rédige'), s4.start - .1], ['Phase 3 : ' + kc('audit sur 100'), s5.start - .1]]);
  const PL = plateau(root), W = PL.w;
  const T = carte(W, 90, 0, 900, 330, 'background:#16161E'); logoAt(T, 'claude', 30, 26, 48); ui(T, 'Claude Code', 92, 24, 400, 52, `font:700 32px/1 ${MONO4};color:#F0EEE6;white-space:nowrap`); recon(T, 650, 30);
  const pr = ui(T, '', 30, 120, 840, 56, `font:600 34px/1 ${MONO4};color:#F0EEE6;white-space:pre`), sk = ui(T, '<span style="color:#5BD68F">Skill</span>  SKILL_BLOG_FACTORY.md', 30, 200, 840, 56, `font:600 32px/1 ${MONO4};color:#E6E6F0;white-space:pre`);
  const K = carte(W, 90, 400, 900, 470); ui(K, 'SKILL_BLOG_FACTORY.md', 40, 24, 700, 50, `font:800 30px/1 ${MONO4};color:#6A6B80;white-space:nowrap`);
  const phs = PH4.map((h, i) => ui(K, h, 30, 90 + i * 74, 840, 64, `padding:0 18px;border-radius:14px;font:800 32px/1 ${MONO4};color:#1E1E2A;white-space:nowrap`));
  const AR = capture(W, ART.src, 1200, 0, 900, ART.W, ART.H), sA = AR.s;
  const hF = halo(W, 1200 + 140 * sA, 15540 * sA, 700 * sA, 1180 * sA, V4), hP = halo(W, 1200 + 150 * sA, 4620 * sA, 680 * sA, 900 * sA, V4), hT = halo(W, 1200 + 286 * sA, 190 * sA, 708 * sA, 230 * sA, V4);
  const AU = carte(W, 90, 1000, 900, 880); ui(AU, 'Audit', 40, 24, 400, 60, 'font:900 44px/1 var(--font);white-space:nowrap'); recon(AU, 650, 34);
  const cri = CRI4.map(([n, w], i) => { const r = bx(AU, 30, 110 + i * 92, 840, 82, 'border-radius:16px;background:#F6F5FB'); ui(r, n, 24, 0, 560, 82, 'font:700 40px/1 var(--font);white-space:nowrap'); ui(r, w + ' %', 640, 0, 180, 82, `justify-content:flex-end;font:800 38px/1 ${MONO4};color:${V4};white-space:nowrap`); return r; });
  const sv = ui(AU, '0 / 100', 430, 600, 440, 90, `justify-content:flex-end;font:900 80px/1 var(--font);color:${G4};white-space:nowrap`); ui(AU, 'Make vs n8n', 30, 615, 420, 64, 'font:800 40px/1 var(--font);color:#3D3D52;white-space:nowrap');
  const gb = bx(AU, 30, 720, 840, 56, 'border-radius:22px;background:#ECEAF3;overflow:hidden'), gf = bx(gb, 0, 0, 840, 56, `background:${G4};transform-origin:0 50%`), thr = bx(AU, 30 + 840 * .8 - 3, 708, 6, 80, `background:${R4};border-radius:3px`);
  const stk = sticker(W, 'Sous 80 : il corrige', 280, 1800, 560, 40);
  const ph = [s2.start, s3.start, s4.start, s5.start];
  const cur = makeCursor(W, [{ t: s1.start, x: 700, y: 250 }, { t: s1.start + .3, x: 400, y: 148 }, { t: tSk, x: 500, y: 560 }, { t: s2.start, x: 1700, y: 15700 * sA }, { t: s3.start, x: 1700, y: 4800 * sA }, { t: s4.start, x: 1700, y: 300 * sA }, { t: s5.start, x: 700, y: 1300 }, { t: m.end, x: 760, y: 1560 }]);
  const clk = makeClicks(W, cur, [s1.start + .3]);
  ticks(s1.start + .4, 9, 2500); ev('pop', tSk, { amp: .4 }); ph.forEach(a => ev('whoosh', a, { dur: .8 })); CRI4.forEach((_, i) => ev('pop', s5.start + .3 + i * .15, { amp: .25 })); ev('ding', tSc + 1.0, { f: 1568 }); ev('thump', tQ + .2, { amp: .4 });
  return t => { hd(t); typeIn(pr, '> /blog-factory Make vs n8n', t, s1.start + .35, s1.start + 1.3); glisse(sk, t, tSk, 60, 0, .35);
    phs.forEach((e, i) => { glisse(e, t, tSk + .2 + i * .1, 60, 0, .35); e.style.background = (i === 0 && t >= s2.start) || (i === 1 && t >= s3.start) || (i === 2 && t >= s4.start) || (i === 3 && t >= s5.start) ? '#E7F8EE' : 'transparent'; });
    haloUpd(hF, t, s2.start + .7, s3.start); haloUpd(hP, t, s3.start + .7, s4.start); haloUpd(hT, t, s4.start + .7, s5.start);
    cri.forEach((r, i) => glisse(r, t, s5.start + .3 + i * .15, 80, 0, .35)); const sp = io(P(t, tSc, 1.0)); gf.style.transform = `scaleX(${(.96 * sp).toFixed(3)})`; sv.textContent = Math.round(96 * sp) + ' / 100';
    thr.style.boxShadow = t >= tQ && t < tQ + 1.4 ? `0 0 20px ${R4}` : 'none'; stickerUpd(stk, t, tQ + .1); cur.upd(t, 1); clk(t);
    const ax = 1650;
    PL.cam(t, [{ t: m.start, x: 540, y: 435, z: 1.05 }, { t: s2.start - .1, x: 540, y: 440, z: 1.05 }, { t: s2.start + .6, x: ax, y: 15900 * sA, z: 1.05 }, { t: s3.start - .1, x: ax, y: 15950 * sA, z: 1.05 },
      { t: s3.start + .6, x: ax, y: 5050 * sA, z: 1.05 }, { t: s4.start - .1, x: ax, y: 5100 * sA, z: 1.05 }, { t: s4.start + .6, x: ax, y: 330 * sA, z: 1.35 }, { t: s5.start - .1, x: ax, y: 340 * sA, z: 1.35 }, { t: s5.start + .5, x: 540, y: 1440, z: 1.0 }, { t: tQ, x: 540, y: 1450, z: 1.0 }, { t: tQ + .5, x: 540, y: 1470, z: .92 }, { t: m.end, x: 540, y: 1475, z: .92 }]); };
});

/* ----- 3 — le résultat : le vrai journal défile, l'aperçu montre la vraie page de la ligne surlignée, le compteur monte à 64 ----- */
scene('chiffres', ['64 articles', 'Notés 85 à 100'], (root, m) => {
  const n1 = S(m, 'n1'), tN = wt(n1, 'notes') - .2;
  const hd = titres(root, [[kc('64') + ' articles', n1.start - .1], ['Notés ' + kc('85 à 100'), tN]]);
  const PL = plateau(root), W = PL.w, LG = window.LOG4, RH = 64, L = carte(W, 40, 0, 540, LG.length * RH + 40); recon(L, 300, 6);
  const rws = LG.map(([d, ti, sc], i) => { const r = bx(L, 14, 40 + i * RH, 512, RH - 6, 'border-radius:12px;background:#fff;border:2px solid #ECEAF3');
    ui(r, d.slice(5).split('-').reverse().join('/'), 10, 0, 80, RH - 6, `font:600 21px/1 ${MONO4};color:#8C8FA8;white-space:nowrap`); ui(r, ti.length > 19 ? ti.slice(0, 18) + '…' : ti, 92, 0, 290, RH - 6, 'font:700 23px/1 var(--font);color:#23233A;white-space:nowrap;overflow:hidden');
    const s = ui(r, sc + '/100', 382, 0, 120, RH - 6, `justify-content:flex-end;font:800 23px/1 ${MONO4};color:${sc >= 95 ? G4 : V4};white-space:nowrap`); return { r, s }; });
  const pv = bx(root, 600, VP.y + 20, 344, 560, 'z-index:25;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 14px 34px rgba(20,15,50,.22)');
  const pvi = LG.map((_, i) => { const im = img(pv, `assets/log/a${String(i).padStart(2, '0')}.jpg`); im.style.cssText += ';position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:none'; return im; });
  const cnt = bx(root, 600, VP.y + 600, 344, 150, 'z-index:25;border-radius:24px;background:#0F1020'), cv = ui(cnt, '0', 0, 0, 344, 150, 'justify-content:center;font:900 96px/1 var(--font);color:#fff;white-space:nowrap');
  const rg = pastille(root, '85 → 100 / 100', 600, VP.y + 780, 344, G4, 32); rg.style.zIndex = 25;
  const H = LG.length * RH, t0 = m.start + .3, t1 = m.end - .3;
  ev('whoosh', m.start + .1, { dur: 1.2 }); ticks(n1.start + .3, 14, 2600); ev('ding', tN + .5, { f: 1568 });
  return t => { hd(t); const p = P(t, t0, t1 - t0), cy = 380 + (H - 300) * io(p);
    let hot = 0; LG.forEach((_, i) => { if (Math.abs(40 + i * RH + RH / 2 - cy) < RH / 2) hot = i; }); rws.forEach(({ r, s }, i) => { s.style.background = i === hot ? '#FFE08A' : 'transparent'; r.style.borderColor = i === hot ? '#E5A800' : '#ECEAF3'; });
    pvi.forEach((im, i) => im.style.display = i === hot ? 'block' : 'none'); glisse(pv, t, m.start + .2, 200, 0); glisse(cnt, t, n1.start + .2, 200, 0); cv.textContent = String(Math.min(64, Math.round(64 * io(P(t, n1.start + .3, Math.max(1, tN - n1.start - .3)))))); pastilleUpd(rg, t, tN + .2);
    PL.cam(t, [{ t: m.start, x: 540, y: 380, z: 1.0 }, { t: t1, x: 540, y: 380 + H - 300, z: 1.0 }, { t: m.end, x: 540, y: 380 + H - 280, z: 1.0 }]); };
});

/* ----- 4 — exemples : la caméra glisse d'une vraie page à l'autre au moment où le type est dit, puis recule sur les quatre ----- */
const EX4 = [['comparatif', 'Comparatif', 'comparatif'], ['duel', 'Duel', 'duel'], ['tuto', 'Tutoriel', 'tutoriel'], ['risques', 'Analyse de risques', 'analyse']];
scene('exemples', ['Un format par sujet', 'La structure suit le sujet', 'Comparatif', 'Duel', 'Tutoriel', 'Analyse de risques'], (root, m) => {
  const e1 = S(m, 'e1'), tS = wt(e1, 'structure') - .2;
  const hd = titres(root, [['Un format ' + kc('par sujet'), e1.start - .1], ['La structure ' + kc('suit le sujet'), tS]]);
  const PL = plateau(root), W = PL.w, PG = EX4.map(([k, n, w], i) => { const gx = (i % 2) * 1000, gy = Math.floor(i / 2) * 1350; const c = capture(W, `assets/shots/top-${k}.jpg`, gx, gy + 100, 900, 900, 1125); const s = sticker(W, n, gx + 160, gy, 580, 44); return { c, s, a: wt(e1, w) - .25 }; });
  PG.forEach(({ a }) => ev('whoosh', a, { dur: .5 })); ev('ding', tS + .6, { f: 1568 });
  const keys = [{ t: m.start, x: 450, y: 620, z: .8 }]; PG.forEach(({ a }, i) => { const gx = (i % 2) * 1000 + 450, gy = Math.floor(i / 2) * 1350 + 620; keys.push({ t: a, x: gx, y: gy, z: .8 }, { t: a + .5, x: gx, y: gy, z: .8 }); });
  keys.push({ t: tS + .1, x: 1450, y: 1970, z: .8 }, { t: tS + .9, x: 950, y: 1290, z: .4 }, { t: m.end, x: 950, y: 1290, z: .405 });
  return t => { hd(t); PG.forEach(({ s, a }) => stickerUpd(s, t, a + .3)); PL.cam(t, keys.sort((x, y) => x.t - y.t)); };
});

/* ----- 5 — appel : abonne-toi (carte du compte Reflex IA) ----- */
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
