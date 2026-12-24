// Usage : node shot.cjs <dossier> t1 t2 ...   (captures 1080×1920 de story.html)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const out=process.argv[2], ts=process.argv.slice(3).map(Number);fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'story.html'));await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
for(const t of ts){await p.evaluate(async t=>{window.__setTime(t);if(window.__wait)await window.__wait();},t);await p.waitForTimeout(40);await p.screenshot({path:`${out}/${t.toFixed(2).padStart(6,'0')}.png`});}
await b.close();})();
