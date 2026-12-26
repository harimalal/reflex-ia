const {chromium}=require('playwright');const path=require('path'),fs=require('fs');const [,,out,...ts]=process.argv;fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+path.resolve(__dirname,'story.html'));await p.evaluate(()=>window.__ready);
console.log(JSON.stringify(await p.evaluate(()=>window.REEL)));
for(const t of ts){const t0=Date.now();await p.evaluate(t=>window.__setTime(t),+t);await p.screenshot({path:`${out}/${(+t).toFixed(2).padStart(5,'0')}.png`});}await b.close()})();
