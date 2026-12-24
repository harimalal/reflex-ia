const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:820,height:1400},deviceScaleFactor:2});const p=await ctx.newPage();
await p.goto('http://localhost:8735/playbooks/entreprise-autonome/#accueil');await p.evaluate(()=>document.documentElement.dataset.theme='light');await p.addStyleTag({content:'.hero-th,.th{visibility:hidden!important}'});await p.waitForTimeout(600);
const d=await p.$('#accueil .lede .def');await d.scrollIntoViewIfNeeded();const db=await d.boundingBox();await p.mouse.move(5,5);await p.waitForTimeout(300);
const y0=Math.max(0,db.y-260);await p.screenshot({path:'img/def0.png',clip:{x:0,y:y0,width:820,height:520}});await b.close();})();
