// Vraies captures des playbooks publiés (dépôt harimalal/worthit, app/playbooks), servis en local (python http.server :8735).
// Seule retouche : les miniatures YouTube des créateurs (visages, images tierces) sont masquées par un aplat neutre.
const { chromium } = require('playwright'); const fs=require('fs');
const BASE='http://localhost:8735/playbooks/';
const HIDE=`.hero-th,.th{display:none!important}`;
(async()=>{
 const b=await chromium.launch();
 async function page(theme){ const ctx=await b.newContext({viewport:{width:500,height:1270},deviceScaleFactor:2});
   await ctx.addInitScript(t=>{try{localStorage.setItem('pb-theme',t)}catch(e){}},theme); return ctx.newPage(); }
 async function go(p,url){ await p.goto(url); await p.addStyleTag({content:HIDE}); await p.waitForTimeout(700); }
 const L=await page('light'), D=await page('dark');
 const out=[];
 const snap=async(p,name,full)=>{ await p.screenshot({path:'img/'+name+'.png',fullPage:!!full}); out.push(name); };
 // bibliothèque
 await go(L,BASE); await snap(L,'lib_top'); await snap(L,'lib_tall',true);
 // entreprise autonome
 const EA=BASE+'entreprise-autonome/';
 await go(D,EA); await snap(D,'ea_dark_top');
 await go(L,EA); await snap(L,'ea_top'); await snap(L,'ea_tall',true);
 // carte interactive
 await L.evaluate(()=>{const m=document.querySelector('.map'); m&&m.scrollIntoView({block:'start'}); window.scrollBy(0,-40);}); await L.waitForTimeout(300); await snap(L,'ea_map');
 // sommaire ouvert
 await go(L,EA); await L.evaluate(()=>{const d=document.querySelector('details'); if(d) d.open=true;}); await L.waitForTimeout(300); await snap(L,'ea_toc');
 // pages thématiques
 for(const id of ['methode','acquisition','production','pepites']){ await go(L,EA+'#'+id); await L.waitForTimeout(500); await snap(L,'ea_'+id); await snap(L,'ea_'+id+'_tall',true); }
 // infobulle du lexique
 await go(L,EA); const box=await L.evaluate(()=>{const e=[...document.querySelectorAll('.def')].find(x=>x.dataset.term==='Agent'); e.scrollIntoView({block:'center'}); const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};});
 await L.mouse.move(box.x,box.y); await L.waitForTimeout(500); await snap(L,'ea_def');
 // autres playbooks : accueils
 for(const s of ['saas-rentable','seo-geo','premiers-clients','communaute-apify']){ await go(L,BASE+s+'/'); await snap(L,'acc_'+s); }
 // outil interactif du playbook SaaS
 await go(L,BASE+'saas-rentable/'); const ids=await L.evaluate(()=>[...document.querySelectorAll('section.page')].filter(s=>s.querySelector('input')).map(s=>s.id)); console.log('pages avec outil', ids);
 if(ids[0]){ await go(L,BASE+'saas-rentable/#'+ids[0]); await L.evaluate(()=>{const i=document.querySelector('section.page:not([hidden]) input')||document.querySelector('input'); i&&i.scrollIntoView({block:'center'});}); await L.waitForTimeout(400); await snap(L,'saas_outil'); }
 fs.writeFileSync('img/captures.json',JSON.stringify(out,null,1)); console.log(out.join(' ')); await b.close(); })();
