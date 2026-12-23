const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const d of process.argv.slice(2)){for(let v=1;v<=4;v++){await p.goto('file://'+path.resolve(d,'src/option-'+v+'.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:path.join(d,'option-'+v+'.png')});}}
await b.close();})();
