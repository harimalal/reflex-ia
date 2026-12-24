// Planche d'images clés : node planche.cjs out.png t1,t2,...
const { chromium } = require('playwright'); const path=require('path'); const {spawnSync}=require('child_process'); const fs=require('fs');
const OUT=process.argv[2], TS=process.argv[3].split(',').map(Number), TMP=path.join(path.dirname(path.resolve(OUT)),'.pl'); fs.mkdirSync(TMP,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+path.resolve(__dirname,'story.html'));await p.evaluate(()=>window.__ready);
for(let i=0;i<TS.length;i++){await p.evaluate(async t=>{window.__setTime(t);await window.__wait()},TS[i]);await p.waitForTimeout(60);await p.screenshot({path:path.join(TMP,`f${String(i).padStart(2,'0')}.png`)});}
await b.close();
const fl=TS.map((t,i)=>['-i',path.join(TMP,`f${String(i).padStart(2,'0')}.png`)]).flat();
const per=Math.min(10,TS.length), rows=Math.ceil(TS.length/per);
let fc=TS.map((t,i)=>`[${i}:v]scale=270:480,drawtext=text='${t.toFixed(1)} s':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.7[v${i}]`).join(';');
const pad=per*rows-TS.length; for(let k=0;k<pad;k++){fc+=`;color=c=white:s=270x480:d=1[p${k}]`;}
const lbl=[...TS.map((t,i)=>`[v${i}]`),...[...Array(pad)].map((_,k)=>`[p${k}]`)];
const rr=[];for(let r=0;r<rows;r++){fc+=`;${lbl.slice(r*per,(r+1)*per).join('')}hstack=${per}[r${r}]`;rr.push(`[r${r}]`);}
fc+=rows>1?`;${rr.join('')}vstack=${rows}[o]`:`;[r0]copy[o]`;
const r=spawnSync('ffmpeg',['-y','-loglevel','error',...fl,'-filter_complex',fc,'-map','[o]','-frames:v','1',OUT],{stdio:'inherit'});
fs.rmSync(TMP,{recursive:true,force:true});console.log(OUT, r.status);})();
