/**
 * Bruitages (sfx) et nappe musicale (bed) du reel, SYNTHÉTISÉS ici en JavaScript (aucun service externe, aucun échantillon).
 * Déterministe : même entrée, mêmes fichiers. Les temps sont ceux des animations de reel.html (commentaires « lt » = temps local de scène).
 * Usage : node synth.cjs <dossier_de_sortie>    -> sfx.wav et bed.wav (stéréo, 48 kHz, 16 bits)
 */
const fs = require('fs');
const path = require('path');

const SR = 48000, DUR = 42, N = SR * DUR;
const OUT = path.resolve(process.argv[2] || '/tmp/reel-audio');
fs.mkdirSync(OUT, { recursive: true });

let seed = 20261126;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const noise = () => rnd() * 2 - 1;
const mkStem = () => [new Float32Array(N), new Float32Array(N)];
const sfx = mkStem(), bed = mkStem();

/* ---------- briques ---------- */
function put(stem, t0, arr, gain = 1, p0 = 0, p1 = p0) {
  const i0 = Math.round(t0 * SR);
  for (let i = 0; i < arr.length; i++) {
    const j = i0 + i; if (j < 0 || j >= N) continue;
    const p = p0 + (p1 - p0) * (i / Math.max(1, arr.length - 1)); // -1 gauche … +1 droite
    const a = (p + 1) * Math.PI / 4;                                 // pan à puissance constante
    stem[0][j] += arr[i] * gain * Math.cos(a);
    stem[1][j] += arr[i] * gain * Math.sin(a);
  }
}
const gen = (dur, fn) => { const n = Math.floor(dur * SR), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = fn(i / SR, i); return a; };
const dec = (t, k) => Math.exp(-t * k);

function svf(fc, q, type) { // filtre à variables d'état (Chamberlin) ; fc peut varier par échantillon
  let low = 0, band = 0;
  return (x, fcNow) => {
    const f = 2 * Math.sin(Math.PI * Math.min(fcNow ?? fc, SR * 0.45) / SR);
    low += f * band; const high = x - low - q * band; band += f * high;
    return type === 'low' ? low : type === 'high' ? high : band;
  };
}
const lerpLog = (a, b, k) => a * Math.pow(b / a, k);

function thump(dur = .5, f0 = 110, f1 = 42) {
  let ph = 0;
  return gen(dur, (t) => { const f = f1 + (f0 - f1) * dec(t, 22); ph += 2 * Math.PI * f / SR; return Math.sin(ph) * dec(t, 7) * 0.95 + (t < .008 ? noise() * .3 : 0); });
}
function whoosh(dur, f0, f1, q = .9) {
  const flt = svf(1000, 1 / q, 'band');
  return gen(dur, (t) => { const k = t / dur; const env = Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.15)), 2) * (k < .88 ? 1 : (1 - k) / .12);
    return flt(noise(), lerpLog(f0, f1, k)) * env * 2.2; });
}
function riser(dur, f0 = 900, f1 = 8000) {
  const flt = svf(1000, 1.1, 'high');
  return gen(dur, (t) => { const k = t / dur; return flt(noise(), lerpLog(f0, f1, k)) * Math.pow(k, 2.2) * .9; });
}
const tick = (f = 2400, dur = .035) => gen(dur, (t) => Math.sin(2 * Math.PI * f * t) * dec(t, 140));
function pop(f0 = 420, f1 = 900, dur = .11) { let ph = 0; return gen(dur, (t) => { const f = f0 + (f1 - f0) * Math.min(1, t / .05); ph += 2 * Math.PI * f / SR; return Math.sin(ph) * dec(t, 38); }); }
function thunk(dur = .16) {
  const flt = svf(320, 1.2, 'low'); let ph = 0;
  return gen(dur, (t) => { ph += 2 * Math.PI * (150 - 80 * Math.min(1, t / .1)) / SR; return (flt(noise()) * .9 + Math.sin(ph)) * dec(t, 24) + (t < .004 ? noise() * .4 : 0); });
}
function ding(f, dur = .8) {
  return gen(dur, (t) => (Math.sin(2 * Math.PI * f * t) + .4 * Math.sin(2 * Math.PI * f * 2.01 * t) + .18 * Math.sin(2 * Math.PI * f * 3.02 * t)) * Math.min(1, t / .004) * dec(t, 5.5) * .55);
}
function flap(dur = .16) { const flt = svf(1500, 1.2, 'band'); return gen(dur, (t) => flt(noise(), 1500 - 700 * (t / dur)) * dec(t, 24) * 2.2); }
function beep(f, dur = .09) { return gen(dur, (t) => (Math.sin(2 * Math.PI * f * t) + .3 * Math.sin(2 * Math.PI * f * 3 * t)) * Math.min(1, t / .004) * (1 - t / dur) * .7); }
function hat(dur = .03) { const flt = svf(7000, 1, 'high'); return gen(dur, (t) => flt(noise()) * dec(t, 120)); }
function swipe(dur = .25) { return whoosh(dur, 2500, 7000, 1.4); }

/* ---------- cues (SFX) calées sur reel.html ---------- */
const STARTS = [0, 4.0, 9.5, 14.5, 20.0, 27.0, 31.5, 35.5, 39.5];

// S1 hook : compteur (lt 0–0.9), rebond (0.8), carte (2.4)
put(sfx, 0.00, thump(.55, 120, 40), .95);
put(sfx, 0.00, riser(.85), .55, -.3, .3);
put(sfx, 0.80, thump(.45, 95, 38), .7);
put(sfx, 0.82, pop(500, 1000), .5);
put(sfx, 0.55, whoosh(.3, 500, 2500), .25, -.5, .1);       // libellé qui entre
put(sfx, 1.00, swipe(.28), .3, -.4, .4);                    // surligneur
put(sfx, 2.35, whoosh(.5, 300, 3200), .5, 0, 0);           // carte « mais » qui monte
put(sfx, 2.85, thump(.35, 90, 45), .5);                     // elle se pose
put(sfx, 3.00, swipe(.3), .3, -.4, .4);                     // surligneur « Pas pourquoi »

// transitions entre scènes (S2…S9) : balayage bref juste avant chaque coupe
STARTS.slice(1).forEach((t, i) => put(sfx, t - .08, whoosh(.34, 600, 4200), .42, i % 2 ? .5 : -.5, i % 2 ? -.5 : .5));

// S2 hypothèses (début 4.0) : titre, cartes en cascade, tampons ✕×4 puis ✓, pastille finale
put(sfx, 4.40, swipe(.3), .3);
for (let i = 0; i < 5; i++) put(sfx, 4.55 + .28 * i, pop(380 + 40 * i, 700 + 40 * i, .09), .3, -.3 + .15 * i);
for (let i = 0; i < 4; i++) put(sfx, 5.90 + .38 * i, thunk(), .85, -.2 + .1 * i);
put(sfx, 7.42, ding(1046.5), .7); put(sfx, 7.45, ding(1318.5), .45);
put(sfx, 7.90, pop(300, 600, .14), .6); put(sfx, 7.92, thump(.35, 85, 45), .5);

// S3 règle (début 9.5) : cartes, tic-tac de calcul, validations
put(sfx, 10.00, swipe(.3), .3);
[10.10, 10.32, 10.54].forEach((t, i) => put(sfx, t, pop(420, 780, .09), .3, -.2 + .2 * i));
for (let t = 10.6; t < 13.8; t += .09 + rnd() * .08) put(sfx, t, tick(1800 + rnd() * 1400, .02), .09 + .04 * rnd(), rnd() * 1.2 - .6);
put(sfx, 12.62, ding(880), .55); put(sfx, 12.92, ding(987.8), .55); put(sfx, 13.72, ding(1174.7), .7);

// S4 filtres (début 14.5) : capture, surbrillance, saisie de l'URL, 23 → 0
put(sfx, 15.00, swipe(.3), .3); put(sfx, 14.90, whoosh(.4, 400, 2800), .3);
put(sfx, 15.50, swipe(.35), .35);
put(sfx, 15.90, pop(380, 700, .1), .35); put(sfx, 16.40, pop(420, 780, .1), .35);
for (let i = 0; i < 24; i++) put(sfx, 16.70 + i * (.8 / 24), tick(2000 + rnd() * 900, .02), .18, rnd() * .6 - .3);
put(sfx, 17.50, thunk(), .85); put(sfx, 17.85, tick(1500, .05), .4);
put(sfx, 18.20, ding(1318.5), .75); put(sfx, 18.22, pop(500, 1100, .12), .4);

// S5 avant/après (début 20.0) : cartes, curseur qui balaie (21.7→23.7), cinq pulsations avec coches
for (let i = 0; i < 4; i++) put(sfx, 20.30 + .2 * i, pop(360 + 30 * i, 640 + 30 * i, .09), .3, -.3 + .2 * i);
put(sfx, 21.40, beep(1400, .05), .25);
put(sfx, 21.70, whoosh(2.0, 250, 6500, .7), .75, .8, -.8);
put(sfx, 21.70, riser(2.0, 500, 5000), .3, .8, -.8);
[523.3, 659.3, 784, 1046.5].forEach((f, i) => { put(sfx, 23.90 + .28 * i, ding(f, .6), .6, -.3 + .2 * i); put(sfx, 24.00 + .28 * i, tick(2600, .04), .35); });
put(sfx, 23.95, thump(.4, 90, 45), .6);

// S6 compteur suspect (début 27.0) : alerte du 0, second comptage 0→27, pastille
put(sfx, 27.50, pop(380, 720, .1), .4);
put(sfx, 28.30, beep(880, .09), .6); put(sfx, 28.43, beep(660, .12), .6);
put(sfx, 29.00, whoosh(.4, 400, 2500), .3);
for (let i = 0; i < 18; i++) put(sfx, 29.30 + i * (.8 / 18), tick(1400 + i * 90, .025), .22);
put(sfx, 30.15, ding(1174.7), .75); put(sfx, 30.20, ding(1568), .4);
put(sfx, 30.20, pop(300, 620, .14), .5);

// S7 étapes (début 31.5) : cinq cartes + coches, minuteur
for (let i = 0; i < 5; i++) { put(sfx, 32.00 + .38 * i, pop(380 + 25 * i, 700 + 25 * i, .09), .32); put(sfx, 32.20 + .38 * i, tick(2200 + 220 * i, .05), .5); }
put(sfx, 33.80, whoosh(.4, 400, 2800), .35);
for (let i = 0; i < 16; i++) put(sfx, 34.00 + i * (.9 / 16), tick(1300 + i * 70, .025), .2);
put(sfx, 34.95, ding(1046.5, 1), .7); put(sfx, 34.97, ding(1318.5, 1), .5); put(sfx, 35.00, ding(1568, 1), .4);

// S8 limite (début 35.5) : page de calendrier qui se retourne (0.2→0.8), « 8 », surligneur
put(sfx, 35.65, flap(.2), .7, -.2, .2); put(sfx, 36.10, thunk(.18), .75);
put(sfx, 36.50, pop(420, 800, .1), .4); put(sfx, 36.50, whoosh(.35, 400, 2600), .3);
put(sfx, 37.00, swipe(.3), .3); put(sfx, 37.50, tick(1800, .05), .35);

// S9 CTA (début 39.5) : carte, surligneur, sortie, retour du « 285 » (impact grave puis queue)
put(sfx, 39.50, whoosh(.4, 400, 3000), .4); put(sfx, 39.55, thump(.35, 90, 45), .45);
put(sfx, 40.00, swipe(.3), .35);
put(sfx, 41.20, whoosh(.35, 3000, 500), .4);
put(sfx, 41.45, thump(.9, 80, 32), 1.0); put(sfx, 41.47, pop(250, 520, .16), .4);

/* ---------- nappe musicale (120 bpm : un temps = 0,5 s, accords de 4 s : Am – F – C – G) ---------- */
const CH = [[220, 261.6, 329.6, 440, 55], [174.6, 220, 261.6, 349.2, 43.65], [261.6, 329.6, 392, 523.3, 65.4], [196, 246.9, 293.7, 392, 49]];
for (let s = 0; s < 11; s++) {
  const t0 = s * 4 - .2, ch = CH[s % 4];
  const len = 4.8, arr = gen(len, (t) => {
    const e = Math.min(1, t / .6) * Math.min(1, (len - t) / .6);
    let v = 0; for (let k = 0; k < 4; k++) { const f = ch[k]; v += Math.sin(2 * Math.PI * f * t) + .6 * Math.sin(2 * Math.PI * f * 1.0035 * t + k); }
    return v * e * .028 * (1 + .12 * Math.sin(2 * Math.PI * .25 * t));
  });
  put(bed, t0, arr, 1, -.15, .15);
}
for (let b = 0; b < DUR * 2; b++) {                      // chaque demi-seconde
  const t = b * .5, ch = CH[Math.floor(t / 4) % 4];
  if (b % 2 === 0) { // temps forts toutes les secondes : grosse caisse douce + basse
    put(bed, t, gen(.22, (u) => Math.sin(2 * Math.PI * (44 + 40 * dec(u, 35)) * u) * dec(u, 16)), .22);
    put(bed, t, gen(.45, (u) => Math.sin(2 * Math.PI * ch[4] * u) * Math.min(1, u / .01) * dec(u, 6)), .13);
  } else {           // contretemps : charleston léger
    put(bed, t, hat(), .06 + .02 * (Math.floor(b / 2) % 2), .3 * ((Math.floor(b / 2) % 2) ? 1 : -1));
  }
}
// montée finale puis fondu pour reboucler proprement sur l'impact du début
const fade = (stem) => { for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) { const t = i / SR; const g = Math.min(1, t / .05) * Math.min(1, (DUR - t) / .25); stem[c][i] *= g; } };
fade(bed); fade(sfx);

/* ---------- écriture WAV 16 bits ---------- */
function wav(stem, file) {
  const peak = Math.max(...stem.map(ch => ch.reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
  const buf = Buffer.alloc(44 + N * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
  const norm = peak > .98 ? .98 / peak : 1; // jamais d'écrêtage à l'écriture
  for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, stem[c][i] * norm)) * 32767), 44 + i * 4 + c * 2);
  fs.writeFileSync(path.join(OUT, file), buf);
  console.log(`${file} : crête avant normalisation ${peak.toFixed(2)}${norm < 1 ? ' (réduite)' : ''}`);
}
wav(sfx, 'sfx.wav'); wav(bed, 'bed.wav');
