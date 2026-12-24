const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:500,height:1270},deviceScaleFactor:2});
 await p.goto('http://localhost:8735/playbooks/entreprise-autonome/'); await p.waitForTimeout(800);
 const info=await p.evaluate(()=>({theme:document.documentElement.dataset.theme, tg:!!document.getElementById('tg'), terms:[...document.querySelectorAll('[data-def],[data-tip],abbr,.gl,.term,dfn,[title]')].slice(0,5).map(e=>e.outerHTML.slice(0,160)), cls:[...new Set([...document.querySelectorAll('#accueil *')].map(e=>e.className).filter(c=>typeof c==='string'&&c))].slice(0,60)}));
 console.log(JSON.stringify(info,null,1)); await p.screenshot({path:'img/_probe.png'}); await b.close(); })();
