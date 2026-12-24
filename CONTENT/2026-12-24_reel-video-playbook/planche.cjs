// Planche d'images clés depuis story.html : node planche.cjs out.png t1,t2,...
const { chromium } = require('playwright'); const path=require('path'); const { execFileSync }=require('child_process'); const fs=require('fs');
const OUT=process.argv[2], TS=process.argv[3].split(',').map(Number), D='/tmp/pl35'; fs.mkdirSync(D,{recursive:true});
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.goto('file://'+path.resolve(__dirname,'story.html')); await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
 const files=[]; for(const [i,t] of TS.entries()){ await p.evaluate(async t=>{window.__setTime(t); await window.__wait();},t); const f=`${D}/f${String(i).padStart(2,'0')}.png`; await p.screenshot({path:f}); files.push([f,t]); }
 await b.close();
 const py=`from PIL import Image,ImageDraw\nimport json\nF=json.loads('''${JSON.stringify(files)}''')\nW,H=270,480;n=len(F);c=min(n,10);r=(n+c-1)//c\nS=Image.new('RGB',(W*c,H*r),'white')\nfor i,(f,t) in enumerate(F):\n  im=Image.open(f).resize((W,H));d=ImageDraw.Draw(im);d.rectangle((0,0,64,22),fill='black');d.text((4,5),'%.1f s'%t,fill='white');S.paste(im,((i%c)*W,(i//c)*H))\nS.save('${OUT}')`;
 execFileSync('python3',['-c',py]); console.log(OUT); })();
