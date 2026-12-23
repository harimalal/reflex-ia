const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const ts=process.argv.slice(3).map(Number), out=process.argv[2];fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on("pageerror",e=>console.log("ERR",e.message));await p.goto('file://'+path.resolve(__dirname,'story.html'));await p.evaluate(()=>document.fonts.ready);
for(const t of ts){await p.evaluate(t=>window.__setTime(t),t);await p.waitForTimeout(30);await p.screenshot({path:`${out}/${t.toFixed(2).padStart(6,'0')}.png`});}
await b.close();})();
