// Usage : node shot.cjs <mode> <dossier> t1 t2 ...   (captures 1080×1920)
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const mode=process.argv[2], out=process.argv[3], ts=process.argv.slice(4).map(Number);fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('console',m=>{ if(m.type()==='warning'||m.type()==='error') console.log('page:',m.text()); }); p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'story.html')+'?m='+mode);await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
for(const t of ts){await p.evaluate(t=>window.__setTime(t),t);await p.waitForTimeout(40);await p.screenshot({path:`${out}/${t.toFixed(2).padStart(6,'0')}.png`});}
await b.close();})();
