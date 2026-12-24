const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:820,height:1200}});
await p.goto('http://localhost:8735/playbooks/entreprise-autonome/#accueil');await p.evaluate(()=>document.documentElement.dataset.theme='light');await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const o=[];const s=document.querySelector('#accueil');for(const c of s.querySelectorAll(':scope > *, :scope > * > *')){const b=c.getBoundingClientRect();o.push([c.tagName,c.className,Math.round(b.y),Math.round(b.height),(c.innerText||'').slice(0,40).replace(/\n/g,' ')])}return o});
console.log(r.slice(0,40).map(x=>x.join(' | ')).join('\n'));
for (const id of ['methode','pepites']){await p.goto('http://localhost:8735/playbooks/entreprise-autonome/#'+id);await p.evaluate(()=>document.documentElement.dataset.theme='light');await p.waitForTimeout(500);
const q=await p.evaluate((id)=>{const s=document.getElementById(id);const o=[];for(const c of s.querySelectorAll('table, figure, .card, [class*=pep], [class*=card]')){const b=c.getBoundingClientRect();o.push([c.tagName,c.className,Math.round(b.y),Math.round(b.height),(c.innerText||'').slice(0,30).replace(/\n/g,' ')])}return o.slice(0,14)},id);console.log('--',id);console.log(q.map(x=>x.join(' | ')).join('\n'));}
await p.goto('http://localhost:8735/playbooks/seo-geo/#accueil');await p.waitForTimeout(400);
const t=await p.evaluate(()=>[...document.querySelectorAll('table')].map(t=>[t.closest('section').id,(t.innerText||'').slice(0,60).replace(/\n/g,' ')]));console.log('--seo tables');console.log(t.map(x=>x.join(' | ')).join('\n'));
const d=await p.evaluate(()=>[...document.querySelectorAll('[data-def]')].slice(0,5).map(e=>[e.closest('section').id,e.textContent,e.className]));console.log(JSON.stringify(d));
await b.close();})();
