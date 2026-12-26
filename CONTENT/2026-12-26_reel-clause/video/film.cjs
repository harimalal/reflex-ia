// node film.cjs <sortie.mp4> <ips> <largeur> <dossier images> [a] [b]
const m=require('./images.cjs'),fs=require('fs'),{spawnSync}=require('child_process');const[o,F,W,d,a,b]=process.argv.slice(2),fps=+F;const NP=+(process.env.NP||2);
(async()=>{require('./images.cjs').w=+W;fs.mkdirSync(d,{recursive:true});const s=await m.serveur(),t0=Date.now();let N,n=0;const A=+(a||0);
await Promise.all([...Array(NP).keys()].map(async w=>{const br=await m.lance(),p=await m.page(br,s);const fin=await p.evaluate(()=>window.TOTAL);N=Math.round((Math.min(fin,+(b||fin))-A)*fps);
 // blocs contigus : un plan n'est construit qu'une fois par processus
 const B=fps*2|0;for(let i=0;i<N;i++){if(Math.floor(i/B)%NP!==w)continue;const f=`${d}/${String(i).padStart(5,'0')}.jpg`;if(fs.existsSync(f))continue;await p.evaluate(t=>window.__setTime(t),A+i/fps+1e-4);await p.screenshot({path:f,type:'jpeg',quality:+W<1080?82:97});if(++n%150===0)console.log(n,'/',N,Math.round((Date.now()-t0)/1000)+'s')}await br.close()}));s.close();
const vf=(+W<1080?`scale=${W}:-2:in_range=pc:out_range=pc,`:'')+'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p';
const r=spawnSync('ffmpeg',['-y','-loglevel','error','-framerate',F,'-i',d+'/%05d.jpg','-vf',vf,'-c:v','libx264','-preset',+W<1080?'veryfast':'slow','-crf',+W<1080?'25':'18','-r',F,'-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-movflags','+faststart',o],{stdio:'inherit'});console.log('fini',r.status,N,Math.round((Date.now()-t0)/1000)+'s')})();
