const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const W=760; const ctx=await b.newContext({viewport:{width:W,height:Math.round(1271/(1000/W))},deviceScaleFactor:1000/W}); const p=await ctx.newPage();
 await p.goto('http://localhost:8735/playbooks/entreprise-autonome/#methode'); await p.addStyleTag({content:'.hero-th,.th{display:none!important}'}); await p.waitForTimeout(700);
 await p.evaluate(()=>{ const t=document.querySelector('section.page:not([hidden]) table')||document.querySelector('#methode table'); t.scrollIntoView({block:'start'}); window.scrollBy(0,-130); });
 await p.waitForTimeout(300); await p.screenshot({path:'img/c_table4.png'}); await b.close(); })();
