// Version 1 : réponse à « Fais-moi une page où mes clients réservent un appel. »  node page-v1.mjs [port]
import http from 'http';
const CRENEAUX=['Lun 10 h','Mar 14 h','Jeu 9 h'],RESA=[];
export const PAGE=(libres)=>`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Réserve ton appel</title><style>
*{box-sizing:border-box}body{margin:0;background:#fbf8f3;color:#1f2330;font:700 30px 'Work Sans',sans-serif;padding:34px}h1{font:800 54px 'Bricolage Grotesque',sans-serif;margin:0 0 6px;letter-spacing:-1px}p{margin:0 0 24px;color:#6d6a63}
.c{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}button{font:inherit;padding:26px 8px;border-radius:18px;border:3px solid #ddd5c8;background:#fff;color:inherit;cursor:pointer}button.on{background:#1f2330;color:#fff;border-color:#1f2330}button:disabled{background:#eee9e0;color:#a9a297;text-decoration:line-through;cursor:default}
input{font:inherit;width:100%;padding:22px;border-radius:18px;border:3px solid #ddd5c8;margin:18px 0}#ok{width:100%;background:#1e5e63;color:#fff;border-color:#1e5e63}#m{margin-top:20px;font-size:32px;min-height:44px}</style>
<h1>Réserve ton appel</h1><p>30 minutes, en visio</p><div class="c">${['Lun 10 h','Mar 14 h','Jeu 9 h'].map(c=>`<button data-c="${c}" ${libres.includes(c)?'':'disabled'}>${c}</button>`).join('')}</div>
<input id="nom" placeholder="Ton prénom"><button id="ok">Confirmer</button><div id="m" role="status"></div>
<script>let c;document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{c=b.dataset.c;document.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x==b))});
ok.onclick=async()=>{const r=await(await fetch('/reserver',{method:'POST',body:JSON.stringify({creneau:c,nom:nom.value})})).json();m.textContent=r.message}</script></html>`;
export function serveur(verifie){const resa=[];return http.createServer((q,s)=>{if(q.method=='POST'){let d='';q.on('data',x=>d+=x).on('end',()=>{const r=JSON.parse(d);const pris=resa.some(x=>x.creneau==r.creneau);
  s.setHeader('content-type','application/json');if(!r.creneau||!r.nom)return s.end(JSON.stringify({message:'Choisis un créneau et écris ton prénom.'}));if(verifie&&pris)return s.end(JSON.stringify({message:'Ce créneau vient d’être pris.'}));resa.push(r);s.end(JSON.stringify({message:`C’est réservé, ${r.nom} : ${r.creneau}`}))});return}
  if(q.url=='/liste')return s.end(JSON.stringify(resa));s.setHeader('content-type','text/html');s.end(PAGE(verifie?CRENEAUX.filter(c=>!resa.some(x=>x.creneau==c)):CRENEAUX))})}
if(process.argv[1]?.endsWith('page-v1.mjs'))serveur(false).listen(+(process.argv[2]||8080));
