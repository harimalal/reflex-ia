const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:820,height:1400}});
await p.goto('http://localhost:8735/playbooks/entreprise-autonome/#accueil');await p.evaluate(()=>document.documentElement.dataset.theme='light');await p.waitForTimeout(500);
console.log(await p.evaluate(()=>[...document.querySelectorAll('#nav, #navm, #nav *')].slice(0,12).map(e=>e.tagName+'.'+e.className+' '+(e.innerText||'').slice(0,30).replace(/\n/g,' ')).join('\n')));
const d=await p.$('#accueil .lede .def');const db=await d.boundingBox();await p.mouse.move(db.x+5,db.y+5);await p.waitForTimeout(500);
console.log(await p.evaluate(()=>{const o=[];for(const e of document.body.querySelectorAll('*')){const s=getComputedStyle(e);if((s.position==='fixed'||s.position==='absolute')&&e.offsetHeight>20&&/Software|Service/.test(e.innerText||'')){const r=e.getBoundingClientRect();o.push(e.tagName+'.'+e.className+' '+[r.x,r.y,r.width,r.height].map(Math.round))}}return o.join('\n')}));
await p.goto('http://localhost:8735/playbooks/');await p.waitForTimeout(400);console.log(await p.evaluate(()=>[...document.querySelectorAll('img')].map(i=>i.src.slice(-40)).join('\n')));
await b.close();})();
