// node shot.cjs <dossier> t1 t2 ... : images clés avec le moteur final
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html','.js':'text/javascript','.png':'image/png','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const [out,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});p.on('pageerror',e=>console.log('PAGEERR',e.message));
let a=Date.now();await p.goto(`http://localhost:${srv.address().port}/story.html${process.env.NU?'?nu':''}`);await p.waitForFunction('window.READY===true',{timeout:180000});console.log('chargement',Date.now()-a);
for(const t of ts){if(t[0]==='c'){await p.evaluate(n=>window.__couv(n),+t[1]);await p.screenshot({path:path.join(out,'option-'+t[1]+'.png')});continue}a=Date.now();await p.evaluate(t=>window.__setTime(t),+t);await p.screenshot({path:path.join(out,`t${(+t).toFixed(2).padStart(5,'0')}.png`)});console.log(t,Date.now()-a,'ms')}
await b.close();srv.close()});
