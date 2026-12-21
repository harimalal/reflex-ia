/** 4 couvertures sur les fonds validés (n°29 chaud, n°28 froid). Usage : NODE_PATH=$(npm root -g) node covers.cjs <dossier> */
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const MK = (s, c = '') => `<span class="mk ${c}">${s}</span>`;
const V = [
  { id: 'A', t: 0, bg: 'chaud', ttl: `Tout ${MK('Claude')}<br>en une carte`, kick: 'Tu en utilises <b>combien</b>&#8239;?' },
  { id: 'B', t: 0, bg: 'froid', ttl: `Tout ${MK('Claude', 'b')}<br>en une carte`, kick: 'Tu en utilises <b>combien</b>&#8239;?' },
  { id: 'C', t: 0, bg: 'chaud', ttl: `Tu en utilises<br>${MK('combien', 'b')}&#8239;?`, kick: 'Les <b>5 fonctions</b> de Claude', fs: 112 },
  { id: 'D', t: 27.5, bg: 'chaud', ttl: `${MK('4 sur 5')}<br>sont gratuites`, kick: 'Tout Claude <b>en une carte</b>' },
];
(async () => { const out = path.resolve(process.argv[2]); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const v of V) {
    await p.goto('file://' + path.resolve(__dirname, 'story.html')); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(v => { window.__setTime(v.t);
      const H = document.querySelectorAll('#bg .halo');
      const cold = v.bg === 'froid';
      /* froid = fond EXACT de la couverture validée du n°28 (cov.css + halos de C.html) */
      document.body.style.background = cold ? 'radial-gradient(900px 700px at 50% 62%,#E9ECFF 0%,rgba(233,236,255,0) 70%),linear-gradient(180deg,#9AA6E6 0%,#B9B6EE 38%,#C9C0F0 66%,#B2BEEC 100%)' : '';
      const C = cold ? [['160px','1240px','760px','460px','#fff',.9],['-160px','820px','520px','520px','#7C86E0',.5],['720px','800px','520px','520px','#8FB5F0',.5]] : null;
      if (C) H.forEach((h, i) => Object.assign(h.style, { left: C[i][0], top: C[i][1], width: C[i][2], height: C[i][3], background: C[i][4], opacity: C[i][5] }));
      document.getElementById('hud').innerHTML = `<div class="ttl" style="top:300px;${v.fs ? 'font-size:' + v.fs + 'px' : ''}">${v.ttl}</div><div class="kick" style="top:562px">${v.kick}</div>`;
    }, v); await p.waitForTimeout(80);
    await p.screenshot({ path: path.join(out, `couv-${v.id}.png`) }); }
  await b.close(); })();
