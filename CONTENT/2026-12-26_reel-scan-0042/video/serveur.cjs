// Sert le dépôt et ouvre Chromium avec le rendu logiciel.
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');const ROOT=path.resolve(__dirname,'../../..');
const T={'.html':'text/html','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
module.exports=async(o={})=>{const s=http.createServer((q,r)=>fs.readFile(path.join(ROOT,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(q.url.split('?')[0])]||'text/plain'});r.end(d)}));await new Promise(k=>s.listen(0,k));
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920},...o});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>['error','log'].includes(m.type())&&console.log(m.text().slice(0,300)));
return{p,b,url:f=>`http://localhost:${s.address().port}/CONTENT/2026-12-26_reel-scan-0042/video/${f}`,fin:async()=>{await b.close();s.close()}}};
