// node couvertures-grille/shot.cjs : couverture n°33 v4 = grille des 12 visuels flat (aucune image IA)
const {chromium}=require('playwright');const path=require('path');
const OPTS=[
 {f:'option-1.png',ttl:'12 façons de faire<br><span class="hl">dessiner Claude</span>',lay:'grid'},
 {f:'option-2.png',ttl:'Ton pavé ?<br>Claude le <span class="hl">dessine</span>',lay:'grid'},
 {f:'option-3.png',ttl:'Claude te répond<br><span class="hl">en visuel</span>',lay:'hero'},
];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.resolve(__dirname,'../story.html')+'?m=svg');await p.evaluate(()=>Promise.all([document.fonts.ready,window.__ready||0]));
for(const o of OPTS){
 await p.evaluate(({ttl,lay})=>{
  document.getElementById('sub').style.display='none';
  const st=document.getElementById('stage');
  const NM=it=>it.n.replace('Matrice de décision','Matrice de décision');
  const card=(it,x,y,w,h,big)=>{
   const lh=big?62:48, tw=w-20, th=h-20-lh, s=Math.min(tw/580,th/748), vw=580*s, vh=748*s;
   const fs=big?30:(it.n.length>15?19:21);
   return `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:#fff;border:1px solid #E6E3EC;border-radius:${big?22:16}px;box-shadow:0 1px 2px rgba(25,23,40,.05),0 10px 22px -14px rgba(25,23,40,.20);overflow:hidden">
    <div style="position:absolute;left:10px;top:10px;width:${tw}px;height:${th}px;border-radius:${big?14:10}px;background:#FCFBF8;overflow:hidden">
     <div style="position:absolute;left:${(tw-vw)/2}px;top:${(th-vh)/2}px;width:580px;height:716px;transform:scale(${s});transform-origin:0 0">${V[it.k](1,2)}</div></div>
    <div style="position:absolute;left:10px;right:10px;bottom:10px;height:${lh-16}px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:10px;background:${SOFT[it.c]};font:800 ${fs}px Inter;letter-spacing:-.3px;white-space:nowrap;color:#1F1E26">${NM(it)}</div></div>`; };
  let h=`<div style="position:absolute;left:50%;top:300px;transform:translateX(-50%);background:#fff;border-radius:999px;padding:10px 22px;font:800 26px Inter;letter-spacing:1px;box-shadow:0 2px 8px rgba(40,40,90,.08);white-space:nowrap;z-index:40">REFLEX IA · N°33</div>`;
  h+=`<div class="ttl" style="top:368px;font-size:92px">${ttl}</div>`;
  if(lay==='grid'){ const W=228,H=300,G=16,X0=60,Y0=622;
   IT.forEach((it,i)=>{ const c=i%4,r=Math.floor(i/4); h+=card(it,X0+c*(W+G),Y0+r*(H+18),W,H,false); }); }
  else { const W=228,H=226,G=16,GY=14,X0=60,Y0=616; let n=1; // case (1..2, 0..1) = feuille de route en grand
   for(let r=0;r<4;r++) for(let c=0;c<4;c++){ if((c===1||c===2)&&(r===1||r===2)) continue; if(n>=IT.length) break;
     h+=card(IT[n++],X0+c*(W+G),Y0+r*(H+GY),W,H,false); }
   h+=card(IT[0],X0+(W+G),Y0+(H+GY),2*W+G,2*H+GY,true);
   h+=`<div style="position:absolute;left:${X0+3*(W+G)}px;top:${Y0+3*(H+GY)}px;width:${W}px;height:${H}px;border-radius:16px;background:#1F1E26;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center"><div style="font:900 64px Inter;letter-spacing:-2px;line-height:1">+1 mot</div><div style="font:700 22px/1.25 Inter;color:#D8D6E0">à ta demande<br>dans Claude</div></div>`; }
  h+=`<div style="position:absolute;left:0;right:0;top:${lay==='grid'?1572:1580}px;text-align:center;font:600 22px Inter;color:#8E8B99">exemples fictifs · Atelier Lumen</div>`;
  st.innerHTML=h;
 },o);
 await p.waitForTimeout(120);await p.screenshot({path:path.resolve(__dirname,o.f)});
}
await b.close();})();
