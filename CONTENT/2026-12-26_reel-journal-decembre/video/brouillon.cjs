// film brouillon : node brouillon.cjs <sortie.mp4> [ips=12] [largeur=540] [a] [b]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const arg=process.argv,OUT=arg[2],FPS=+(arg[3]||12),W=+(arg[4]||540),NP=+(process.env.NP||2);
const T={'.html':'text/html','.js':'text/javascript','.png':'image/png','.json':'application/json','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(__dirname,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const dir=arg[5]||'/tmp/n39-frames';fs.mkdirSync(dir,{recursive:true});let total=0,N=0,done=0;const t0=Date.now();
 const run=async w=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});await p.goto(`http://localhost:${srv.address().port}/story.html?w=${W}`);await p.waitForFunction('window.READY===true',{timeout:240000});total=await p.evaluate(()=>window.REEL.total);N=Math.round(total*FPS);
  for(let i=w;i<N;i+=NP){const f=path.join(dir,String(i).padStart(5,'0')+'.jpg');if(fs.existsSync(f))continue;await p.evaluate(t=>window.__setTime(t),i/FPS);await p.screenshot({path:f,type:'jpeg',quality:W<1080?80:97});if(++done%200===0)console.log(done,'/',N,Math.round((Date.now()-t0)/1000)+'s')}await b.close()};
 await Promise.all([...Array(NP).keys()].map(run));srv.close();
 const vf=W<1080?`scale=${W}:-2:in_range=pc:out_range=pc`:'null'; // une seule conversion de plage, ci-dessous
 const a=['-y','-loglevel','error','-framerate',FPS,'-i',dir+'/%05d.jpg','-vf',vf+',scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset',W<1080?'veryfast':'medium','-crf',W<1080?'26':'20','-r',FPS,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart',OUT];
 spawn('ffmpeg',a.map(String),{stdio:'inherit'}).on('close',c=>console.log('fini',c,N,Math.round((Date.now()-t0)/1000)+'s'))});
