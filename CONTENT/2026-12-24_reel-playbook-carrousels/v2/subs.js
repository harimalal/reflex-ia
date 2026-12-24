/* ---------- sous-titres karaoké ---------- */
const subIn2=document.querySelector('#sub .in'), subBox2=document.getElementById('sub');
const GRP=(()=>{
  const Wd=[]; TL.scenes.forEach(sc=>{ if(!sc.caption) return; sc.sent.forEach(s=>s.words.forEach(w=>{ if(w.w===':') return; Wd.push({w:w.w,t0:w.t0,t1:w.t1,se:s.id}); })); });
  const cv=document.createElement('canvas').getContext('2d'); cv.font='900 54px Inter';
  const width=ws=>cv.measureText(ws.map(x=>x.w).join(' ')).width+ws.length*14;
  const G=[]; let cur=[];
  const GLUE=new Set(['le','la','les','un','une','des','du','de','à','au','en','il','je','tu','ton','tes','ta','ce','et','que','qui','t\'envoie','me','pas','pour','l\'a','d\'une']);
  const flush=()=>{ while(cur.length){ let n=cur.length; while(n>1&&(n>5||width(cur.slice(0,n))>900)) n--;
      while(n>1&&n<cur.length&&GLUE.has(cur[n-1].w.toLowerCase())) n--; G.push(cur.slice(0,n)); cur=cur.slice(n); } };
  Wd.filter(x=>x.w.trim()).forEach(x=>{ const pv=cur[cur.length-1]; if(pv&&(pv.se!==x.se||x.t0-pv.t1>.45)) flush(); cur.push(x); if(/[.,:;!?…]$/.test(x.w)) flush(); });
  flush();
  return G.map((ws,i)=>{ const nx=G[i+1]; const last=ws[ws.length-1]; return {ws,t0:ws[0].t0-.06,end:nx?Math.min(nx[0].t0-.06,last.t1+.6):last.t1+.8}; });
})();
let shown=-2, spans=[];
function subs(t){
  const k=GRP.findIndex(g=>t>=g.t0&&t<g.end);
  if(k!==shown){ shown=k; subIn2.innerHTML=''; spans=k<0?[]:GRP[k].ws.map(x=>{ const s=document.createElement('span'); s.textContent=x.w.replace(/([^\s])([?:!])$/,'$1\u202F$2'); subIn2.appendChild(s); return s; }); }
  if(k<0){ subBox2.style.display='none'; return; }
  subBox2.style.display='flex'; const g=GRP[k], p=P(t,g.t0,.14); subBox2.style.opacity=cl(p*2.5); subBox2.style.transform=`translateY(${(1-eo(p))*22}px)`;
  g.ws.forEach((x,i)=>{ const nx=g.ws[i+1]; const on=t>=x.t0-.03&&(nx?t<nx.t0-.03:t<g.end); spans[i].className=on?'on':''; });
}
