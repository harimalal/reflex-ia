const { chromium } = require('playwright'); const path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+path.resolve(__dirname,'scene-nc.html'));
fs.writeFileSync(path.join(__dirname,'frames-nc/caps.json'),JSON.stringify(await p.evaluate(()=>FR.map(f=>({row:f.row,t:f.t,cap:f.cap})))));await b.close()})();
