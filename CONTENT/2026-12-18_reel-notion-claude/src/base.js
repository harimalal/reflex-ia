const PIX=['X...........','XX..........','XOX.........','XOOX........','XOOOX.......','XOOOOX......','XOOOOOX.....','XOOOOOOX....','XOOOOOOOX...','XOOOOOOOOX..','XOOOOOXXXXX.','XOOXOOX.....','XOX.XOOX....','XX..XOOX....','X....XOOX...','.....XOOX...','......XX....'];
const cursor=(x,y)=>{let r='';PIX.forEach((row,j)=>[...row].forEach((c,i)=>{if(c!=='.')r+=`<rect x="${i*6}" y="${j*6}" width="6.4" height="6.4" fill="${c==='X'?'#1B1A18':'#FFD84D'}"/>`}));
 return `<svg class="abs" style="left:${x}px;top:${y}px;z-index:50;filter:drop-shadow(0 8px 8px rgba(0,0,0,.25))" width="72" height="104" viewBox="0 0 72 104" shape-rendering="crispEdges">${r}</svg>`};
const setSub=(w,on)=>{if(!w){sub.style.display='none';return}sub.style.display='flex';const a=w.split(' ');const s=Math.max(0,Math.min(on-1,a.length-4));
 subIn.innerHTML=a.slice(s,s+4).map((x,i)=>`<span class="${i+s===on?'on':''}">${x}</span>`).join('')};
const T=(h,top,c='')=>`<div class="t ${c}" style="top:${top}px">${h}</div>`;
const BLK=(n,t)=>`<div class="blk"><b>${n}</b>${t}</div>`;
const ST=(txt,x,y,c='st-g',r=-8)=>`<div class="stamp ${c}" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)">${txt}</div>`;
const WIN=(x,y,w,h,title,inner,dark=true,extra='')=>`<div class="win ${dark?'dark':''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}"><div class="tb"><i class="tl r"></i><i class="tl y"></i><i class="tl g"></i><div class="ti">${title}</div></div>${inner}</div>`;
const MAC=(x,y,w,a=0,screen='')=>{const h=Math.round(w*.64);const closed=a<=-89;
 return `<div class="mac" style="left:${x}px;top:${y}px;width:${w+90}px;height:${h+60}px">
 ${closed?`<div class="lidback" style="left:45px;top:${h-22}px;width:${w}px;height:26px"></div>`:
 `<div class="lid" style="left:45px;width:${w}px;height:${h}px;transform:rotateX(${a}deg)"><i class="cam"></i><div class="scr">${screen}</div></div>`}
 <div class="base" style="left:0;top:${h}px;width:${w+90}px"></div></div>`};
const PHONE=(x,y,w,inner,rot=0,extra='')=>`<div class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${Math.round(w*2.06)}px;transform:rotate(${rot}deg);${extra}"><div class="scr"><div class="isl"></div><div class="sb"><span>9:41</span><span>●●●</span></div>${inner}</div></div>`;
const BROWSER=(x,y,w,h,url,inner,extra='')=>`<div class="win" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}"><div class="bar"><i class="tl r"></i><i class="tl y"></i><i class="tl g"></i><div class="url"><svg width="16" height="20" viewBox="0 0 16 20"><rect x="1" y="8" width="14" height="11" rx="3" fill="#7A8194"/><path d="M4 8V6a4 4 0 0 1 8 0v2" stroke="#7A8194" stroke-width="2.4" fill="none"/></svg> ${url}</div></div>${inner}</div>`;
