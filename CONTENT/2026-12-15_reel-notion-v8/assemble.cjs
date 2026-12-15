/* Assemble story.html : gabarit du skill (jusqu'au commentaire « reel n°N ») + calques + module commun + briques + scenes20-body.js + pilotage temporel.
   Usage : node assemble.cjs   (après layers.cjs et plan.py) */
const fs = require('fs'); const path = require('path');
const SK = '/home/user/appmee./.claude/skills/reel-factory-reflexia/assets/modele';
const tpl = fs.readFileSync(path.join(SK, 'story.template.html'), 'utf8');
const iA = tpl.indexOf('/* ===== reel n°N — À REMPLIR'), iB = tpl.indexOf('/* ---------- pilotage temporel');
if (iA < 0 || iB < 0) throw new Error('marqueurs du gabarit introuvables');
const s18 = fs.readFileSync(path.join(__dirname, '..', '2026-11-30_reel-vendre-affaires-ia', 'scenes18.js'), 'utf8');
const a = s18.indexOf('/* Briques « écrans qui travaillent »'), b = s18.indexOf('/* ----- 0 — ouverture');
if (a < 0 || b < 0) throw new Error('briques du n°18 introuvables');
const layers = fs.readFileSync(path.join(__dirname, 'assets', 'layers', 'layers.json'), 'utf8').trim();
const commun = fs.readFileSync(path.join(SK, 'commun-ouverture-soustitres.js'), 'utf8');
const common = fs.readFileSync(path.join(__dirname, '..', 'REELS_COMMUN', 'enregistrement.js'), 'utf8');
const cam = fs.readFileSync(path.join(__dirname, '..', 'REELS_COMMUN', 'camera.js'), 'utf8');
const camV8 = cam.replace(/const kc = .*\n/, "const kc = (s, col) => `<span style=\"background:#CFE3FB;border-radius:.2em;padding:0 .14em;margin:0 .1em;color:#1B1A18\">${s}</span>`;\n");
const body = common + '\n' + camV8 + '\n' + fs.readFileSync(path.join(__dirname, process.env.BODY || 'scenes22v8-body.js'), 'utf8');
const head = `/* ===== reel n°22 v8 — Notion + Claude, charte C. Standard Reflex IA. ===== */\nconst LAYERS = ${layers};\n`;
let html = tpl.slice(0, iA) + head + commun + '\n' + s18.slice(a, b) + '\n' + body + '\n' + tpl.slice(iB);
html = html.replace('<title>Reel n°N</title>', '<title>Reel n°22 v8 — Notion + Claude</title>');
/* charte C : aucun jaune (le curseur pixel garde le sien), sous-titre actif en pastel bleu à texte foncé, ombres neutres */
html = html.replace('</style>', ':root{--yellow:#CFE3FB;--violet:#7FB2F5}.lbl{color:#1B1A18}</style>');
const sub0 = "s.style.background = on ? subAccent(x.sc) : 'transparent';";
if (!html.includes(sub0)) throw new Error('sous-titres : motif introuvable');
html = html.replace(sub0, "s.style.background = on ? '#CFE3FB' : 'transparent'; s.style.color = on ? '#1B1A18' : '#fff';");
html = html.replace('background:rgba(15,16,32,.86);box-shadow:0 14px 34px rgba(15,16,32,.30)', 'background:#1B1A18;box-shadow:0 14px 34px -8px rgba(40,38,34,.35)');
fs.writeFileSync(path.join(__dirname, 'story.html'), html); console.log('story.html', html.length, 'octets');
