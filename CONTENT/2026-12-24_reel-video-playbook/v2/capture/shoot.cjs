// Vraies captures (thème clair) des playbooks publiés, servis en local depuis worthit/app (http://localhost:8735).
const { chromium } = require('playwright'); const fs=require('fs');
const U='http://localhost:8735/playbooks/'; const meta={};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:820,height:1400},deviceScaleFactor:2});const p=await ctx.newPage();
const go=async(pb,h)=>{await p.goto(U+pb+'/#'+h);await p.evaluate(()=>{document.documentElement.dataset.theme='light';});await p.addStyleTag({content:'.hero-th,.th,img[src*="ytimg"],img[src*="youtube"]{visibility:hidden!important}'});await p.waitForTimeout(700);};
const el=async(sel,file,extra)=>{const h=await p.$(sel);await h.scrollIntoViewIfNeeded();await p.waitForTimeout(150);await h.screenshot({path:'img/'+file});const r=await h.boundingBox();meta[file]={w:r.width,h:r.height,...(extra?await p.evaluate(extra,sel):{})};};
// 1. accueil + carte
await go('entreprise-autonome','accueil');
await p.screenshot({path:'img/ea_hero.png',clip:{x:0,y:0,width:820,height:620}});
await el('#accueil .map','ea_map.png');
// 2. tableau des métiers + colonnes
await go('entreprise-autonome','methode');
await el('#methode table.tr4','ea_table.png',(s)=>{const t=document.querySelector(s).getBoundingClientRect();const th=[...document.querySelector(s).querySelectorAll('thead th, tr:first-child th, tr:first-child td')].slice(0,5).map(c=>{const r=c.getBoundingClientRect();return [r.x-t.x,r.width,c.innerText.trim()]});return {cols:th}});
await el('#methode figure','fig_boucle.png');
for(const [pg,f] of [['acquisition','fig_acq.png'],['production','fig_prod.png'],['stack','fig_stack.png'],['lancer','fig_lancer.png'],['plan','fig_plan.png']]){try{await go('entreprise-autonome',pg);await el('#'+pg+' figure',f);}catch(e){console.log('pas de figure',pg)}}
// 3. pépites
await go('entreprise-autonome','pepites');
const cards=await p.$$('#pepites .card');for(let i=0;i<4&&i<cards.length;i++){await cards[i].screenshot({path:`img/pep${i}.png`});}
// 4. définition au survol
await go('entreprise-autonome','accueil');
const d=await p.$('#accueil .lede .def');await d.scrollIntoViewIfNeeded();const db=await d.boundingBox();
await p.mouse.move(db.x+db.width/2,db.y+db.height/2);await p.waitForTimeout(600);
await p.screenshot({path:'img/def.png',clip:{x:0,y:Math.max(0,db.y-260),width:820,height:520}});
meta['def.png']={term:{x:db.x,y:db.y-Math.max(0,db.y-260),w:db.width,h:db.height},word:await d.innerText()};
// 5. outils SEO/GEO (prix)
await go('seo-geo','cas');
await el('#cas table','seo_outils.png',(s)=>{const t=document.querySelector(s).getBoundingClientRect();return {rows:[...document.querySelector(s).querySelectorAll('tbody tr')].slice(0,8).map(r=>{const b=r.getBoundingClientRect();return [b.y-t.y,b.height]})}});
// 6. couvertures de la bibliothèque
for(const pb of ['entreprise-autonome','premiers-clients','saas-rentable','seo-geo','communaute-apify']){await go(pb,'accueil');await p.screenshot({path:`img/cov_${pb}.png`,clip:{x:0,y:0,width:820,height:620}});}
await p.goto(U);await p.evaluate(()=>{document.documentElement.dataset.theme='light';});await p.waitForTimeout(600);await p.screenshot({path:'img/lib.png',clip:{x:0,y:0,width:820,height:1400}});
fs.writeFileSync('img/meta.json',JSON.stringify(meta,null,1));await b.close();})();
