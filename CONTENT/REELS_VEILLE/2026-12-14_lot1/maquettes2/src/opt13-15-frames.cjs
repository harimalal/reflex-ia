const L = require('./opt11-15-lib.cjs');
const { Y, INK, INK2, SAND, CURSOR, page, pillsCover, pillN, cap, logo, p3, win, lock, check, L13, L20, SH20, ART, f } = L;

const bar = (done, total = 10) => `<div class="abs" style="left:60px;right:60px;top:236px;display:flex;gap:8px;z-index:30">${[...Array(total)].map((_, i) => `<div style="flex:1;height:26px;border-radius:14px;background:${i < done ? Y : SAND};border:4px solid ${i < done ? INK : '#E3D8C6'};box-shadow:${i < done ? '0 8px 14px rgba(40,30,20,.25)' : 'none'}"></div>`).join('')}</div>`;
const head = (n, total, t) => `${bar(n)}<div class="abs lbl" style="left:60px;top:292px;z-index:30">Niveau ${n} sur ${total}</div><div class="abs" style="left:60px;right:60px;top:340px;font-size:104px;font-weight:900;line-height:1;letter-spacing:-.02em;z-index:30"><span class="hl">${t}</span></div>`;
const typed = t => `<span class="serif" style="font-weight:700">${t}</span><span class="typing"></span>`;

/* ================= OPTION 13 : niveaux 1→10, cadenas qui s'ouvrent (n°20) ================= */
const USAGES = ['Brief du matin', 'PDF pro', 'Abonnements oubliés', 'Réclamation', 'Offres comparées', 'Posts et carrousels', 'Site pro', 'Application', 'Voyage', 'Assistant perso'];
function tiles(open, done = [], x = 60, y = 560, rx = 20, rz = -1.5, h = 214) {
  const t = USAGES.map((u, i) => {
    const n = i + 1, o = open.includes(n), d = done.includes(n);
    return `<div style="height:${h}px;border-radius:34px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 24px;border:${o || d ? '7px solid ' + INK : '4px solid #E7DDCC'};box-shadow:${o || d ? '0 2px 3px rgba(40,30,20,.12),0 12px 20px rgba(40,30,20,.14),0 40px 70px rgba(40,30,20,.22)' : '0 6px 12px rgba(40,30,20,.10)'};${o || d ? `background:linear-gradient(135deg,#fff 55%,rgba(255,230,0,.38));` : ''}opacity:${o || d ? 1 : .9}">
      <div class="serif" style="font-size:110px;line-height:1;width:96px;text-align:center">${n}</div>
      <div style="flex:1;font-size:35px;font-weight:900;line-height:1.1">${u}</div>
      <div>${d ? check(70) : lock(o, 74, o ? INK : '#B7AC9A')}</div></div>`;
  }).join('');
  return `<div class="abs" style="left:${x}px;top:${y}px;width:900px;perspective:2400px;z-index:10"><div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;transform:rotateX(${rx}deg) rotateZ(${rz}deg);transform-origin:50% 0">${t}</div></div>`;
}
const chatIn = (user, inner, prompt) => `<div style="padding:34px 40px">
  <div style="margin-left:auto;max-width:820px;background:#F5EFE5;border-radius:30px;padding:26px 34px;font-size:42px;font-weight:700;line-height:1.2">${user}</div>
  <div style="display:flex;gap:20px;margin-top:34px"><img src="${L.L21('claude')}" style="width:76px;height:76px;flex:none"><div style="flex:1">${inner}</div></div></div>
  <div class="abs card2" style="left:34px;right:34px;bottom:30px;height:130px;border-radius:60px;display:flex;align-items:center;padding:0 40px;font-size:40px;color:${INK2};font-weight:600">${prompt}<span style="margin-left:auto;width:84px;height:84px;border-radius:50%;background:${Y};display:flex;align-items:center;justify-content:center;font-size:44px;color:${INK}">↑</span></div>`;
const bars = (ws, c = SAND) => ws.map(w => `<div style="margin-top:20px;height:22px;width:${w}%;border-radius:12px;background:${c}"></div>`).join('');

const opt13 = [
  // 13.1 couverture : le système entier = 10 cadenas
  page(`${pillsCover(20)}<div class="abs" style="left:56px;right:56px;top:240px;font-size:90px;font-weight:900;line-height:1.02;letter-spacing:-.02em;z-index:30">10 choses que Claude<br><span class="hl">fait à ta place</span></div>
  ${tiles([1], [], 60, 600, 20, -1.5)}
  <div class="abs" style="left:560px;top:500px;transform:rotate(-7deg);z-index:36"><span class="stamp" style="font-size:42px;border-width:6px;white-space:nowrap">1 sur 10 débloqué</span></div>`),
  // 13.2 niveau 1
  page(`${pillN(20)}${head(1, 10, 'Le brief du matin')}
  ${win(40, 560, 1000, 940, ['Chat', 'Gmail', 'Agenda'], 0, chatIn('Lis mes mails et dis-moi ce que je ne dois pas rater.', `<div class="card2" style="padding:28px 34px"><div style="display:flex;align-items:center;gap:16px"><span style="background:${Y};border-radius:14px;padding:6px 20px;font-size:32px;font-weight:900">À répondre aujourd’hui</span></div>${bars([92, 70])}<div style="margin-top:30px"><span style="background:${SAND};border-radius:14px;padding:6px 20px;font-size:32px;font-weight:900">À lire plus tard</span></div>${bars([84, 60])}<div style="margin-top:30px"><span style="background:${SAND};border-radius:14px;padding:6px 20px;font-size:32px;font-weight:900;color:${INK2}">Rien à faire</span></div></div>`, typed('Et demain matin ?')))}
  <div class="abs" style="left:790px;top:480px;width:210px;height:210px;border-radius:50%;background:${Y};border:8px solid ${INK};display:flex;align-items:center;justify-content:center;transform:rotate(10deg);box-shadow:0 26px 46px rgba(40,30,20,.35);z-index:36">${lock(true, 120)}</div>
  <div class="abs card2" style="left:-70px;top:1290px;width:520px;height:330px;transform:rotate(-5deg);overflow:hidden;z-index:30"><img src="${SH20('gmail')}" style="width:520px;margin-top:-40px"></div>
  ${CURSOR(880, 1370, 1.3)}${cap('Zéro mail <b>raté</b>.')}`),
  // 13.3 niveau 2
  page(`${pillN(20)}${head(2, 10, 'Des PDF pro')}
  ${win(40, 560, 1000, 900, ['Chat', 'Fichiers', 'Artifacts'], 0, chatIn('Crée-moi un contrat de prestation en PDF.', `<div class="card2" style="padding:28px 34px"><div style="font-size:40px;font-weight:800">Voilà ton contrat, prêt à envoyer.</div>${bars([90, 76, 84])}<div style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap">${['Contrat', 'Conditions de vente', 'Revue de presse', 'Livre blanc'].map((t, i) => `<span style="background:${i === 0 ? Y : SAND};border-radius:30px;padding:8px 22px;font-size:30px;font-weight:800">${t}</span>`).join('')}</div></div>`, typed('Ajoute mon logo')))}
  <div class="abs card2" style="left:600px;top:1180px;width:430px;height:560px;border-radius:14px;transform:rotate(6deg);z-index:36;padding:36px 34px">
    <div style="font-size:30px;font-weight:900;letter-spacing:.12em;color:${INK2}">PDF</div><div class="serif" style="font-size:54px;margin-top:10px;line-height:1.05">Contrat de prestation</div>${bars([100, 92, 96, 70])}<div style="margin-top:34px;height:14px;width:60%;background:${Y};border-radius:8px"></div>${bars([88, 94, 52])}
    <div class="abs" style="right:26px;bottom:26px;background:${INK};color:${Y};border-radius:14px;padding:8px 20px;font-size:30px;font-weight:900">.pdf</div></div>
  ${CURSOR(700, 1500, 1.3)}${cap('Des heures <b>gagnées</b>.')}`),
  // 13.4 niveau 4
  page(`${pillN(20)}${head(4, 10, 'La réclamation')}
  ${win(40, 560, 1000, 900, ['Chat', 'Gmail'], 0, chatIn('Rédige ma réclamation, avec les articles de loi en ma faveur.', `<div class="card2" style="padding:28px 34px"><div style="font-size:40px;font-weight:800">Voici ta lettre.</div>${bars([96, 90])}<div style="margin-top:22px;display:inline-block;background:${Y};border-radius:10px;padding:8px 22px;font-size:34px;font-weight:900">article de loi cité</div>${bars([92, 80, 60])}</div>`, typed('Rends-la plus ferme')))}
  <div class="abs" style="left:560px;top:1180px;transform:rotate(-7deg);z-index:36"><span class="stamp" style="font-size:54px">PRÊTE À ENVOYER</span></div>
  ${cap('Fais valoir tes <b>droits</b>.')}`),
  // 13.5 niveau 7 : le site
  page(`${pillN(20)}${head(7, 10, 'Un site pro')}
  ${win(40, 560, 1000, 880, ['Mon site', 'Claude Code'], 0, `<img src="${SH20('site-accueil')}" style="width:1000px;display:block">`)}
  <div class="abs" style="left:60px;top:1470px;display:flex;gap:18px;z-index:30">${[8, 9, 10].map(n => `<div class="card2" style="width:300px;height:130px;border-radius:30px;display:flex;align-items:center;gap:14px;padding:0 22px;border:4px solid #E7DDCC;opacity:.95"><span class="serif" style="font-size:70px">${n}</span><span style="font-size:30px;font-weight:800;line-height:1.05;flex:1">${USAGES[n - 1]}</span>${lock(false, 48, '#B7AC9A')}</div>`).join('')}</div>
  ${CURSOR(820, 1000, 1.3)}${cap('Ton site, sans <b>agence</b>.')}`),
  // 13.6 fin
  page(`${bar(10)}<div class="abs lbl" style="left:60px;top:292px;z-index:30">Niveau 10 sur 10</div><div class="abs" style="left:60px;right:60px;top:340px;font-size:104px;font-weight:900;line-height:1;z-index:30"><span class="hl">Tout débloqué</span></div>
  ${pillN(20)}${tiles([], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 60, 500, 16, -1.5, 190)}
  <div class="abs card2" style="left:80px;top:1590px;width:920px;height:120px;border-radius:70px;display:flex;align-items:center;padding:0 40px;font-size:50px;font-weight:800;z-index:30;gap:12px"><span class="lbl" style="font-size:28px">Commente</span> <span class="serif" style="font-size:56px">« dix »</span><span class="typing"></span><span style="margin-left:auto;background:${Y};border-radius:50px;padding:12px 40px;font-size:42px;font-weight:900">Publier</span></div>${CURSOR(960, 1640, 1.3)}`),
];

/* ================= OPTION 14 : interface Claude en très grand, prompt → résultat (n°23) ================= */
const claudeWin = (y, h, user, res, prompt, tabs = ['Chat', 'Cowork', 'Code']) => win(40, y, 1000, h, tabs, 0, chatIn(user, res, prompt));
const artImg = (n, w, h, mt = 0) => `<div style="width:${w}px;height:${h}px;overflow:hidden;border-radius:22px"><img src="${ART(n)}" style="width:${w}px;margin-top:${mt}px;display:block"></div>`;
const opt14 = [
  // 14.1 couverture
  page(`${pillsCover(23)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:76px;font-weight:900;line-height:1.05;letter-spacing:-.02em;z-index:30">Un article SEO complet,<br><span class="hl">une seule commande</span></div>
  ${claudeWin(700, 720, 'Lance le Blog Factory : combien coûte OpenClaw ?', `<div class="card2" style="padding:26px 32px"><div style="font-size:38px;font-weight:800">Recherche, rédaction, audit, publication…</div>${bars([88, 72])}<div style="margin-top:24px;height:22px;width:50%;border-radius:12px;background:${Y}"></div></div>`, typed('/blog-factory'))}
  <div class="abs card2" style="left:520px;top:1180px;width:560px;border-radius:26px;padding:0;overflow:hidden;transform:rotate(5deg);z-index:36">${artImg('claw-titre', 560, 620)}</div>
  ${['SEO', 'Sources', 'Sommaire'].map((t, i) => `<div class="abs" style="left:${60 + i * 190}px;top:${1500 + i * 40}px;background:${Y};border:5px solid ${INK};border-radius:40px;padding:8px 26px;font-size:36px;font-weight:900;transform:rotate(${-6 + i * 5}deg);box-shadow:0 14px 26px rgba(40,30,20,.28);z-index:37">${t}</div>`).join('')}`),
  // 14.2 hook : texte plat
  page(`${pillN(23)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:104px;font-weight:900;line-height:1;z-index:30">Une commande simple…<br><span class="hl">un texte plat.</span></div>
  ${claudeWin(700, 800, 'Écris-moi un article SEO.', `<div class="card2" style="padding:26px 32px;background:#F3F0EA"><div style="font-size:36px;font-weight:700;color:${INK2}">Introduction</div>${bars([100, 96, 98, 90], '#DDD8CE')}${bars([100, 94], '#DDD8CE')}</div>`, typed('Écris-moi un article SEO'))}
  <div class="abs" style="left:560px;top:1340px;transform:rotate(-8deg);z-index:36"><span class="stamp" style="font-size:56px">TEXTE PLAT</span></div>
  ${cap('Un texte court, <b>générique</b>, sans sources.')}`),
  // 14.3 le skill : un principal + cinq spécialisés
  page(`${pillN(23)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:100px;font-weight:900;line-height:1;z-index:30">Un skill principal,<br><span class="hl">cinq spécialisés</span></div>
  ${p3(`<div style="height:100%;display:flex;flex-direction:column;justify-content:center;padding:0 44px;border-radius:34px;border:10px solid ${Y}"><div class="lbl">Skill principal</div><div style="font-size:60px;font-weight:900">SKILL_BLOG_FACTORY.md</div></div>`, 860, 220, 110, 580, 10, -8, 0, '', 'card')}
  ${[['Recherche', 'SKILL_RESEARCH.md'], ['Mise en page', 'SKILL_ARTICLE_LAYOUT.md'], ['Écriture humaine', 'SKILL_HUMAN_WRITING.md'], ['SEO', 'SKILL_SEO_GEO.md'], ['Audit', 'SKILL_AUDIT_CONTENU.md']].map(([n, fl], i) => `<div class="abs" style="left:${i % 2 ? 480 : 70}px;top:${860 + i * 115}px;width:530px;height:190px;perspective:2000px;z-index:${10 + i}"><div class="card" style="height:100%;border-radius:30px;padding:26px 34px;transform:rotateX(10deg) rotateY(${i % 2 ? 12 : -12}deg);display:flex;flex-direction:column;justify-content:center"><div style="font-size:48px;font-weight:900">${n}</div><div style="font-size:26px;font-weight:700;color:${INK2};font-family:'DejaVu Sans Mono',monospace">${fl}</div></div></div>`).join('')}
  <div class="abs" style="left:530px;top:790px;width:12px;height:90px;background:${Y};border:3px solid ${INK};border-radius:8px;z-index:5"></div>
  ${cap('Recherche, écriture, <b>SEO</b>, audit.')}`),
  // 14.4 résultat : l'article réel
  page(`${pillN(23)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:100px;font-weight:900;line-height:1;z-index:30">Voilà ce qu’il<br><span class="hl">produit</span></div>
  ${win(70, 560, 940, 960, ['reflex-ia.com', 'Article'], 0, `<img src="${ART('claw-titre')}" style="width:940px;display:block">`)}
  <div class="abs card2" style="left:480px;top:1370px;width:720px;overflow:hidden;border-radius:20px;transform:rotate(-3deg);z-index:36"><img src="${ART('claw-pull')}" style="width:720px;display:block"></div>
  <div class="abs card2" style="left:-60px;top:1170px;width:520px;height:520px;overflow:hidden;border-radius:20px;transform:rotate(-5deg);z-index:35"><img src="${ART('claw-table')}" style="width:520px;display:block"></div>
  ${cap('Un titre pensé pour la <b>recherche</b>.')}`),
  // 14.5 sommaire, tableaux, citations en 3 plans
  page(`${pillN(23)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:100px;font-weight:900;line-height:1;z-index:30">Sommaire, tableaux,<br><span class="hl">citations</span></div>
  <div class="abs" style="filter:blur(2.5px);left:60px;top:620px;z-index:5"><div class="card2" style="width:560px;height:820px;overflow:hidden;transform:rotate(-4deg)"><img src="${ART('claw-toc')}" style="width:560px;display:block"></div></div>
  <div class="abs card2" style="left:420px;top:760px;width:640px;height:780px;overflow:hidden;transform:rotate(3deg);z-index:20"><img src="${ART('claw-table')}" style="width:640px;display:block"></div>
  <div class="abs card2" style="left:90px;top:1300px;width:800px;overflow:hidden;transform:rotate(-2deg);z-index:36"><img src="${ART('claw-reddit')}" style="width:800px;display:block"></div>
  ${cap('Des <b>citations</b> de vrais utilisateurs.')}`),
  // 14.6 fin
  page(`${pillN(23)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:100px;font-weight:900;line-height:1;z-index:30">Le skill,<br><span class="hl">je te l’envoie</span></div>
  ${[['claw-titre', -9, 40, 640], ['claw-toc', 0, 350, 600], ['claw-table', 8, 640, 660]].map(([n, r, x, y]) => `<div class="abs card2" style="left:${x}px;top:${y}px;width:380px;height:560px;overflow:hidden;transform:rotate(${r}deg);z-index:${10 + r}"><img src="${ART(n)}" style="width:380px;display:block"></div>`).join('')}
  <div class="abs card2" style="left:80px;top:1400px;width:920px;height:130px;border-radius:70px;display:flex;align-items:center;padding:0 40px;font-size:50px;font-weight:800;z-index:40;gap:12px"><span class="lbl" style="font-size:28px">Commente</span> <span class="serif" style="font-size:58px">« blog »</span><span class="typing"></span><span style="margin-left:auto;background:${Y};border-radius:50px;padding:12px 40px;font-size:42px;font-weight:900">Publier</span></div>${CURSOR(880, 1455, 1.3)}
  ${cap('Commente « <b>blog</b> ».')}`),
];

/* ================= OPTION 15 : tableau en relief (n°13) ================= */
const ROWS = [['Écrire un long texte', 'claude', 'Claude'], ['Images et vidéo', 'gemini', 'Gemini'], ['Un peu de tout', 'chatgpt', 'ChatGPT'], ['Données en Europe', 'mistral', 'Mistral']];
const slab = (x, y, w, h, inner, o = {}) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;perspective:2400px;z-index:${o.z || 10};${o.fx || ''}"><div style="width:100%;height:100%;border-radius:34px;background:${o.bg || '#fff'};transform:rotateX(${o.rx ?? 20}deg) rotateZ(${o.rz ?? -3}deg);box-shadow:0 11px 0 #E2D7C4,0 22px 0 #D6CAB4,0 34px 0 #CBBFA9,0 70px 80px rgba(40,30,20,.30);border:${o.b || '4px solid #E7DDCC'};position:relative">${inner}</div></div>`;
const rowIn = (t, k, big = false) => `<div style="display:flex;align-items:center;height:100%;padding:0 36px"><div style="flex:1"><div class="lbl" style="font-size:24px">Si tu veux…</div><div style="font-size:${big ? 58 : 50}px;font-weight:900;line-height:1.05">${t}</div></div><div style="font-size:60px;font-weight:900;margin:0 20px">→</div><div style="width:${big ? 260 : 190}px;flex:none"></div></div>`;
const puck = (k, x, y, s, rot = 0, z = 30) => `<div class="abs" style="left:${x}px;top:${y}px;z-index:${z};transform:rotate(${rot}deg)">${logo(L13(k), s, 'box-shadow:0 4px 6px rgba(40,30,20,.2),0 30px 50px rgba(40,30,20,.35);border:4px solid #fff')}</div>`;
const table = (dim = null, ys = 600, gap = 255) => ROWS.map(([t, k], i) => {
  const d = dim !== null && dim !== i;
  return slab(100, ys + i * gap, 880, 200, rowIn(t, k), { z: 10 + i, fx: d ? 'filter:blur(4px);opacity:.5' : '' }) + puck(k, 770, ys + i * gap - 10, 190, i % 2 ? 4 : -4, 30 + i);
}).join('');

const opt15 = [
  // 15.1 couverture
  page(`${pillsCover(13)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:140px;font-weight:900;line-height:.98;letter-spacing:-.02em;z-index:30">Quelle IA<br><span class="hl">pour quoi ?</span></div>
  ${table(null, 620, 245)}
  <div class="abs" style="left:560px;top:1640px;transform:rotate(-6deg);z-index:50"><span class="stamp" style="font-size:42px;border-width:6px;white-space:nowrap">novembre 2026</span></div>`),
  // 15.2 hook
  page(`${pillN(13)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:112px;font-weight:900;line-height:1;z-index:30">La même IA<br><span class="hl">pour tout ?</span></div>
  <div class="abs" style="filter:blur(4px);opacity:.7">${table(null, 780, 235)}</div>
  ${['chatgpt', 'claude', 'gemini', 'mistral'].map((k, i) => puck(k, 70 + i * 240, 900 + (i % 2) * 70, 215, [-6, 5, -4, 6][i], 40)).join('')}
  ${cap('Tu passes sûrement à côté de la <b>bonne</b>.')}`),
  // 15.3 Claude
  page(`${pillN(13)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:90px;font-weight:900;line-height:1.02;z-index:30">Écrire un long texte ?<br><span class="hl">Claude</span></div>
  ${table(0, 640, 255)}${puck('claude', 690, 590, 330, 6, 60)}
  ${cap('Écrire un long texte ? <b>Claude</b>.')}`),
  // 15.4 Gemini
  page(`${pillN(13)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:90px;font-weight:900;line-height:1.02;z-index:30">Images et vidéo ?<br><span class="hl">Gemini</span></div>
  ${table(1, 640, 255)}${puck('gemini', 690, 830, 330, -6, 60)}
  ${cap('Images et vidéo ? <b>Gemini</b>.')}`),
  // 15.5 gratuit : attention
  page(`${pillN(13)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:112px;font-weight:900;line-height:1;z-index:30">Gratuit :<br><span class="hl">attention</span></div>
  ${[['claude', 'Claude', 'Sonnet et Haiku · usage limité, remis à zéro toutes les 5 heures'], ['chatgpt', 'ChatGPT', 'Version allégée, avec publicité'], ['gemini', 'Gemini', 'Gemini 4 Hydrogen en mode auto'], ['mistral', 'Mistral', 'Messages et recherches web limités']].map(([k, n, t], i) => slab(100, 640 + i * 255, 880, 200, `<div style="display:flex;align-items:center;height:100%;padding:0 36px"><div style="flex:1;padding-right:230px"><div style="font-size:48px;font-weight:900">${n}</div><div style="font-size:33px;font-weight:700;line-height:1.15;color:#5E5A52">${t}</div></div></div>`, { z: 10 + i }) + puck(k, 770, 630 + i * 255, 190, i % 2 ? 4 : -4, 30 + i)).join('')}
  ${cap('Le gratuit, c’est une <b>version allégée</b>.')}`),
  // 15.6 fin / CTA
  page(`${pillN(13)}<div class="abs" style="left:56px;right:56px;top:250px;font-size:112px;font-weight:900;line-height:1;z-index:30">Ton IA,<br><span class="hl">selon ton besoin</span></div>
  ${['chatgpt', 'claude', 'gemini', 'mistral'].map((k, i) => puck(k, 90 + (i % 2) * 440, 640 + Math.floor(i / 2) * 330 + (i % 2) * 40, 290, [-5, 6, 4, -6][i], 30)).join('')}
  <div class="abs card2" style="left:240px;top:1420px;width:600px;height:130px;border-radius:70px;background:${INK};color:#fff;display:flex;align-items:center;justify-content:center;font-size:54px;font-weight:900;gap:16px;z-index:40">Abonné <span style="color:${Y}">✓</span></div>${CURSOR(700, 1470, 1.4)}
  ${cap('Abonne-toi pour <b>la suite</b>.')}`),
];

module.exports = { opt13, opt14, opt15 };
