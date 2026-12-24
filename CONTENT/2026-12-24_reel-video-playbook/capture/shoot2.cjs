const { chromium } = require('playwright');
const BASE='http://localhost:8735/playbooks/'; const HIDE=`.hero-th,.th{display:none!important}`;
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:500,height:1270},deviceScaleFactor:2}); const p=await ctx.newPage();
 const go=async u=>{ await p.goto(u); await p.addStyleTag({content:HIDE}); await p.waitForTimeout(600); };
 await go(BASE+'entreprise-autonome/#stack'); await p.screenshot({path:'img/ea_stack.png'}); await p.screenshot({path:'img/ea_stack_tall.png',fullPage:true});
 for(const s of ['saas-rentable','seo-geo','entreprise-autonome']){ await go(BASE+s+'/');
   const r=await p.evaluate(()=>{ const box=[...document.querySelectorAll('.box.leg')]; if(!box.length) return null; const e=box[0]; const sec=e.closest('section.page'); return {sec:sec&&sec.id, n:box.length}; });
   console.log(s, JSON.stringify(r));
   if(r){ await go(BASE+s+'/#'+r.sec); await p.evaluate(()=>{ const e=document.querySelector('section.page:not([hidden]) .box.leg')||document.querySelector('.box.leg'); e.scrollIntoView({block:'center'}); }); await p.waitForTimeout(300); await p.screenshot({path:'img/hack_'+s+'.png'}); }
 }
 await b.close(); })();
