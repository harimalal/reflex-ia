// Physique (rapier 3D) : corps rigides, calculée une fois, enregistrée à 30 i/s (positions + rotations) + chocs pour le son.
// Usage : NODE_PATH ignoré ; RAPIER=<chemin du paquet> node sim.mjs <scene|all> <dossier de sortie>
import fs from 'fs'; import path from 'path'; import { pathToFileURL, fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const pk = process.env.RAPIER; const RAPIER = (await import(pathToFileURL(fs.existsSync(pk+'/rapier.mjs')?pk+'/rapier.mjs':pk+'/dist/rapier.mjs'))).default; await RAPIER.init();
const P = JSON.parse(fs.readFileSync(HERE + '/profil.json')); const R = P.r, G = P.g, FPS = 30, SUB = 12;
const OUT = process.argv[3]; fs.mkdirSync(OUT, { recursive: true });
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function lathe(prof, n) { const v = [], idx = [], m = prof.length; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; for (const [r, z] of prof) v.push(r * Math.cos(a), r * Math.sin(a), z); }
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = ((i + 1) % n) * m + j; idx.push(a, b, b + 1, a, b + 1, a + 1); } return [new Float32Array(v), new Uint32Array(idx)]; }
function monde() { seed = 7; const w = new RAPIER.World({ x: 0, y: 0, z: -G }); w.timestep = 1 / (FPS * SUB); return w; }
const mat = (c, e = .42, f = .25) => c.setRestitution(e).setFriction(f).setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Average);
function sol(w, z = 0) { return w.createCollider(mat(RAPIER.ColliderDesc.cuboid(40, 40, 1).setTranslation(0, 0, z - 1), .35, .35)); }
function boite(w, hx, hy, hz, x, y, z, e = .35, f=.3) { return w.createCollider(mat(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z), e, f)); }
function bocal(w, x = 0, y = 0, z = 0) { const [v, i] = lathe(P.profil, 56); return w.createCollider(mat(RAPIER.ColliderDesc.trimesh(v, i).setTranslation(x, y, z), .4, .15)); }
function bille(w, x, y, z, vx = 0, vy = 0, vz = 0, r = R) { const q = [rnd() - .5, rnd() - .5, rnd() - .5, rnd() - .5], n = Math.hypot(...q);
  const b = w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(x, y, z).setLinvel(vx, vy, vz).setAngvel({ x: (rnd() - .5) * 14, y: (rnd() - .5) * 14, z: (rnd() - .5) * 14 }).setRotation({ x: q[0] / n, y: q[1] / n, z: q[2] / n, w: q[3] / n }).setCcdEnabled(true).setAngularDamping(.6).setLinearDamping(.05));
  w.createCollider(mat(RAPIER.ColliderDesc.ball(r), .42, .22).setDensity(1), b); return b; }
// lachers : [{t, x,y,z,vx,vy,vz}] triés ; evt(w,frame) crochet
function joue(nom, w, lachers, duree, crochet, initial = []) {
  const N = Math.round(duree * FPS), corps = [...initial], frames = [], chocs = []; let k = 0; const total = initial.length + lachers.length;
  const buf = new Float32Array(N * total * 7).fill(NaN); let vprec = corps.map(b => b.linvel());
  for (let f = 0; f < N; f++) {
    corps.forEach((b, i) => { const p = b.translation(), q = b.rotation(); buf.set([p.x, p.y, p.z, q.w, q.x, q.y, q.z], (f * total + i) * 7); });
    if (crochet) crochet(w, f, corps);
    for (let s = 0; s < SUB; s++) { const t = (f + s / SUB) / FPS; while (k < lachers.length && lachers[k].t <= t) { const L = lachers[k++]; corps.push(bille(w, L.x, L.y, L.z, L.vx || 0, L.vy || 0, L.vz || 0)); vprec.push(corps.at(-1).linvel()); }
      w.step(); corps.forEach((b, i) => { const v = b.linvel(), u = vprec[i], d = Math.hypot(v.x - u.x, v.y - u.y, v.z - u.z); if (d > 1.6) { const p = b.translation(); chocs.push([+t.toFixed(4), i, +d.toFixed(2), +p.x.toFixed(2), +p.z.toFixed(2)]); } vprec[i] = v; }); }
  }
  fs.writeFileSync(`${OUT}/${nom}.bin`, Buffer.from(buf.buffer)); fs.writeFileSync(`${OUT}/${nom}.json`, JSON.stringify({ nom, r: R, fps: FPS, frames: N, billes: total, chocs }));
  console.log(nom, 'billes', total, 'images', N, 'chocs', chocs.length); return corps; }
const jet = (n, t0, dt, z, ray = .42, vz = -6, x = 0, y = 0) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, r = ray * Math.sqrt(((i * 0.618) % 1)); return { t: t0 + i * dt, x: x + r * Math.cos(a), y: y + r * Math.sin(a), z: z + rnd() * .3, vz, vx: (rnd() - .5) * .8, vy: (rnd() - .5) * .8 }; });
const dedans = c => c.filter(b => { const p = b.translation(); return Math.hypot(p.x, p.y) < 1.1 && p.z > 0 && p.z < 3.3; }).length;
const S = {
  zapier() { const w = monde(); sol(w); bocal(w); const c = joue('zapier', w, jet(12, 0, .14, 6.7, .3, -5), 4); console.log('  dans le bocal', dedans(c)); },
  n8n() { const w = monde(); sol(w); bocal(w); const c = joue('n8n', w, jet(116, 0, .0165, 8.7, .45, -3), 4); console.log('  dans le bocal', dedans(c)); },
  make() { const w = monde(); sol(w); bocal(w); const c = joue('make', w, jet(208, 0, .0112, 6.8, .5, -6), 4.5); console.log('  dans le bocal', dedans(c), 'haut', Math.max(...c.map(b => b.translation().z))); },
  deborde() { const w = monde(); sol(w); bocal(w); boite(w, 2.05, .18, .23, 0, -2.1, .23); // les lettres « n8n CHEZ TOI »
    for (let i = 0; i < 9; i++) { const an = (i + .5) / 9 * Math.PI / 2, q = Math.sin(an / 2), c = Math.cos(an / 2); w.createCollider(mat(RAPIER.ColliderDesc.cuboid(30, .34, .3).setTranslation(0, 2.5 + 3.8 * Math.sin(an), 3.5 - 3.8 * Math.cos(an)).setRotation({ x: q, y: 0, z: 0, w: c }), .3, .3)); } // l'arrondi du fond
    const c = joue('deborde', w, jet(1200, .75, .0024, 7.4, .72, -8), 7); console.log('  dans le bocal', dedans(c)); },
  // vitre : boîte mince devant l'objectif ; on la remplit (boucle de fin), puis le fond s'ouvre (image 0)
  vitre() { const w = monde(); const L = 2.05, e = .36, H = 9; const fond = boite(w, L + 1, 2, .5, 0, 0, -.5); boite(w, .5, 2, 20, -L - .5, 0, 10); boite(w, .5, 2, 20, L + .5, 0, 10); boite(w, L + 1, .5, 20, 0, -e - .5, 10, .2, .05); boite(w, L + 1, .5, 20, 0, e + .5, 10, .2, .05);
    const n = 860, L1 = Array.from({ length: n }, (_, i) => ({ t: i * .0021, x: (rnd() - .5) * 2 * (L - .25), y: (rnd() - .5) * 2 * (e - .18), z: 11 + rnd() * 1.6, vz: -12 }));
    const c = joue('vitre_remplit', w, L1, 3.6); console.log('  hauteur', Math.max(...c.map(b => b.translation().z)));
    w.removeCollider(fond, true); joue('vitre_vide', w, [], 2.4, null, c); },
  // une seule bille : trajectoire balistique exacte (g = 26) dont les rebonds tombent sur les mots de la voix (calculée, pas simulée)
  escalier() { const g = 26, I = [[.22, -4.25, 0], [.84, -3.45, 0], [1.49, -2.6, 0], [2.24, -.95, -2], [2.94, .65, -4], [3.96, 2.25, -6], [4.95, 3.9, -12]]; const N = 150, buf = new Float32Array(N * 7), rr = R * 2.3; let q = { w: 1, y: 0 }, a = 0, px = null; const chocs = [];
    for (let f = 0; f < N; f++) { const t = f / FPS; let k = 0; while (k < I.length - 2 && I[k + 1][0] <= t) k++; let [t0, x0, z0] = I[k], [t1, x1, z1] = I[k + 1]; if (t < I[0][0]) { [t0, x0, z0] = [-.45, -5.05, 0]; [t1, x1, z1] = I[0]; }
      const T = t1 - t0, u = t - t0, v = (z1 - z0 + g * T * T / 2) / T, x = x0 + (x1 - x0) * u / T, z = z0 + v * u - g * u * u / 2 + rr; if (px !== null) a += (x - px) / rr * 1.3; px = x; buf.set([x, -.5, z, Math.cos(a / 2), .15 * Math.sin(a / 2), .98 * Math.sin(a / 2), .1 * Math.sin(a / 2)], f * 7); }
    I.slice(0, 6).forEach((p, i) => chocs.push([p[0], 0, i < 2 ? 9 : 16, p[1], p[2]])); fs.writeFileSync(`${OUT}/escalier.bin`, Buffer.from(buf.buffer)); fs.writeFileSync(`${OUT}/escalier.json`, JSON.stringify({ nom: 'escalier', r: R, fps: FPS, frames: N, billes: 1, chocs })); console.log('escalier', I.length, 'rebonds'); },
  // la mer de billes du plan « c'est toi qui ramasses » ; une pelle (corps cinématique) avance et en ramasse une poignée
  mer() { const w = monde(); sol(w); boite(w, .5, 20, 20, -5.5, 0, 0); boite(w, .5, 20, 20, 5.5, 0, 0); boite(w, 20, .5, 20, 0, 9, 0); boite(w, 20, .5, 20, 0, -7.5, 0);
    const pb = w.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(0, -2.4, 0)); const col = (hx, hy, hz, x, y, z) => w.createCollider(mat(RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(x, y, z), .2, .4), pb);
    col(1.05, .95, .04, 0, 0, .06); col(.05, .95, .4, -1.05, 0, .4); col(.05, .95, .4, 1.05, 0, .4); col(1.05, .05, .5, 0, -.95, .5); col(.2, 1.4, .4, 0, -2.3, .5);
    const L1 = Array.from({ length: 1650 }, (_, i) => { let x, y; do { x = (rnd() - .5) * 9.6; y = -6.8 + rnd() * 15.4; } while (Math.abs(x) < 1.6 && y > -6.8 && y < -1.1); return { t: i * .001, x, y, z: 1 + rnd() * 3, vz: -4 }; });
    const traj = []; joue('mer', w, L1, 6, (w2, f) => { const t = f / FPS - 3.25, k = Math.max(0, Math.min(1, t / 1.45)), e = k * k * (3 - 2 * k); const y = -2.4 + 3.3 * e; traj.push(+y.toFixed(4)); pb.setNextKinematicTranslation({ x: 0, y, z: 0 }); });
    fs.writeFileSync(`${OUT}/pelle.json`, JSON.stringify(traj)); },
};
const q = process.argv[2]; for (const k of (q === 'all' ? Object.keys(S) : q.split(','))) S[k]();
