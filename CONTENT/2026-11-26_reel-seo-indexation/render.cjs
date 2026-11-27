/**
 * Rendu image par image du reel (déterministe) puis encodage H.264 avec ffmpeg.
 *
 * Usage :
 *   NODE_PATH=$(npm root -g) node render.cjs --hook A --out out/reel-A-perte.mp4 --frames /chemin/frames-A
 *   NODE_PATH=$(npm root -g) node render.cjs --hook B --out out/reel-B-benefice.mp4 --frames /chemin/frames-B --reuse /chemin/frames-A
 *
 * Options : --workers 4 · --fps 30 · --limit N (ne rend que les N premières images, pour un essai)
 *           --reuse DIR : les images identiques à la version DIR (t >= 4,25 s : seul le hook diffère avant) sont liées, pas re-rendues.
 * Aucune génération d'image ni de vidéo : tout est du HTML/CSS/JS rendu par Chromium, assemblé par ffmpeg.
 */
const { chromium } = require('playwright');
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > -1 ? process.argv[i + 1] : d; };
const HOOK = (arg('hook', 'A')).toUpperCase();
const FPS = parseInt(arg('fps', '30'), 10);
const WORKERS = parseInt(arg('workers', '4'), 10);
const OUT = path.resolve(arg('out', `out/reel-${HOOK}.mp4`));
const FRAMES = path.resolve(arg('frames', `/tmp/reel-frames-${HOOK}`));
const REUSE = arg('reuse', null) && path.resolve(arg('reuse'));
const LIMIT = arg('limit', null) && parseInt(arg('limit'), 10);
const FILE = 'file://' + path.resolve(__dirname, 'reel.html');
const TOTAL = 42;
const REUSE_FROM = Math.ceil(4.25 * FPS); // dès 4,25 s, la scène 1 (seule différente entre A et B) est masquée
const pad = n => String(n).padStart(5, '0');

(async () => {
  fs.mkdirSync(FRAMES, { recursive: true });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const N = LIMIT ? Math.min(LIMIT, TOTAL * FPS) : TOTAL * FPS;
  const todo = [];
  for (let i = 0; i < N; i++) {
    const dst = path.join(FRAMES, pad(i) + '.png');
    if (REUSE && i >= REUSE_FROM) {
      const src = path.join(REUSE, pad(i) + '.png');
      if (!fs.existsSync(src)) throw new Error('image à réutiliser introuvable : ' + src);
      try { fs.unlinkSync(dst); } catch (e) {}
      try { fs.linkSync(src, dst); } catch (e) { fs.copyFileSync(src, dst); }
    } else todo.push(i);
  }
  console.log(`hook ${HOOK} : ${N} images, ${todo.length} à rendre, ${N - todo.length} réutilisées`);

  const t0 = Date.now();
  const browser = await chromium.launch();
  const pages = [];
  for (let w = 0; w < WORKERS; w++) {
    const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await pg.goto(`${FILE}?hook=${HOOK}`); await pg.evaluate(() => document.fonts.ready);
    pages.push(pg);
  }
  let done = 0;
  await Promise.all(pages.map(async (pg, w) => {
    for (let k = w; k < todo.length; k += WORKERS) {
      const i = todo[k];
      await pg.evaluate(t => window.__setTime(t), i / FPS);
      await pg.screenshot({ path: path.join(FRAMES, pad(i) + '.png'), type: 'png' });
      if (++done % 150 === 0) console.log(`  ${done}/${todo.length} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
    }
  }));

  // affiche (miniature) : A à 1,2 s, B à 1,8 s (le texte du hook est alors complet)
  const poster = pages[0];
  const pt = HOOK === 'A' ? 1.2 : 1.8;
  await poster.evaluate(t => window.__setTime(t), pt);
  await poster.screenshot({ path: path.join(path.dirname(OUT), `poster-${HOOK}.png`), type: 'png' });
  await browser.close();
  console.log(`rendu des images : ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // encodage : H.264 high, yuv420p, BT.709, faststart ; piste audio silencieuse (compatibilité des lecteurs)
  const args = ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(FRAMES, '%05d.png'),
    '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000', '-t', String(N / FPS),
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high', '-level', '4.2', '-r', String(FPS),
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', OUT];
  const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
  if (r.status !== 0) { console.error('ffmpeg a échoué'); process.exit(1); }
  console.log(`vidéo : ${OUT} (${(fs.statSync(OUT).size / 1048576).toFixed(1)} Mo) en ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})();
