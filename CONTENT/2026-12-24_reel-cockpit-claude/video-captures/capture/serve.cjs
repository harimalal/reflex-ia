// Mini-serveur local : sert le VRAI index.html du cockpit et répond à /api/state avec les données filtrées.
// Lecture seule : aucune écriture, aucun jeton réel (le navigateur reçoit un faux jeton local).
const http = require('http'), fs = require('fs'), path = require('path');
const HERE = __dirname;
const PAGE = '/home/user/appmee./cockpit/index.html';
const state = fs.readFileSync(path.join(HERE, 'state.json'));
const fontsCss = fs.readFileSync(path.join(HERE, 'fonts-local.css'), 'utf8');
let html = fs.readFileSync(PAGE, 'utf8')
  .replace(/<link rel="preconnect"[^>]*>\s*/g, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="/fonts.css">');
const PORT = +process.argv[2] || 8765;
http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/' || u === '/cockpit/' || u === '/index.html') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return res.end(html); }
  if (u === '/fonts.css') { res.writeHead(200, { 'content-type': 'text/css' }); return res.end(fontsCss); }
  if (u.startsWith('/fonts/')) { const f = path.join(HERE, 'fonts', path.basename(u)); if (fs.existsSync(f)) { res.writeHead(200, { 'content-type': 'font/woff2' }); return fs.createReadStream(f).pipe(res); } }
  if (u === '/api/state' && req.method === 'GET') { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); return res.end(state); }
  if (u.startsWith('/api/')) { res.writeHead(405, { 'content-type': 'application/json' }); return res.end('{"error":"lecture seule"}'); }
  res.writeHead(404); res.end();
}).listen(PORT, '127.0.0.1', () => console.log('cockpit local sur', PORT));
