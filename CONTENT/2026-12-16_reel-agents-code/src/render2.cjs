(async()=>{
const { chromium } = require('playwright');const path=require('path');const fs=require('fs');
const dir=path.resolve('.');fs.mkdirSync('frames2',{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const A=['cover','hook','intro'];for(const k of ['devin','copilot','jules','openhands','codex'])for(const s of ['a','b','c'])A.push(k+'-'+s);
A.push('prem','claude-a','claude-b','claude-c','profils','cta');
const B=[['cover',''],['hook',''],['empty','']];for(let n=0;n<5;n++){B.push(['board',`&n=${n}&fly=1`]);B.push(['board',`&n=${n+1}`]);}
B.push(['board','&n=5&q=1'],['board','&n=6'],['zoom',''],['profils',''],['cta','']);
const jobs=A.map((s,i)=>['A',s,'',i+1]).concat(B.map((x,i)=>['B',x[0],x[1],i+1]));
for(const [v,s,e,i] of jobs){await p.goto(`file://${dir}/scene2.html?v=${v}&s=${s}${e}`);await p.waitForTimeout(250);await p.screenshot({path:`frames2/${v}${i}.png`});}
await b.close();console.log(jobs.length);
})();
