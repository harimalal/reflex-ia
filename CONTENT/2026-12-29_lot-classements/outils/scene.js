// Lot « classements » v2 (retour de Hari, 29/12/2026 : « plus aéré, simple, peu de couleurs, une vraie continuité »).
// Un seul plan continu : chaque logo est UN objet qui voyage. Vrac (accroche) → colonne à droite → fiche (force, faiblesse) → sa place dans le graphique → récapitulatif.
// Couleurs : encre, gris, une seule couleur d'accent (pêche). Les logos gardent les leurs.
import {son,cl,mix,seg,out,io} from '/libre/libre.js';
import {OUTILS,logo} from './rank.js';
export const INK='#0F1020',GRIS='#8A8AA0',CLAIR='#ECEAF3',ACC='#D97757',PECHE='#F6CDBB';
const doux=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
// état d'un objet à t : K = [{t,d,x,y,s,o,r,l}, …] ; chaque clé part de la valeur atteinte avant elle
export const etat=(t,K)=>{const v={x:0,y:0,s:1,o:1,r:0,l:1,z:1,...K[0]};for(const k of K.slice(1)){if(t<k.t)break;const u=doux(seg(t,k.t,k.t+(k.d??.8)));for(const c of['x','y','s','o','r','l','z'])if(k[c]!=null)v[c]=mix(v[c],k[c],u)}return v};
const B=124;   // taille d'un logo à l'échelle 1
// scene(P,{outils,vrac,rail:{t,x,y0,pas,s}}) → objet de mise en scène
export function scene(P,{outils,vrac,rail}){
 const K={},R={},n=outils.length,{t:rt,x:RX=1000,y0=380,pas=Math.min(96,780/n),s:RS=.56}=rail;
 const railY=i=>y0+i*pas;
 outils.forEach((k,i)=>{
  const [vx,vy,vr=0,vs=1.15]=vrac[i];K[k]=[{t:-1,x:vx,y:vy,s:vs,r:vr,l:1}];
  const e=P.add(`<div style="width:${B}px;display:flex;flex-direction:column;align-items:center">${logo(k,B)}<b class="lab" style="margin-top:10px;font:800 44px Inter;letter-spacing:-.03em;white-space:nowrap;color:${INK}">${OUTILS[k][0]}</b></div>`,{x:0,y:0,w:B,a:-1,de:'o',z:40});
  e.style.transformOrigin=`${B/2}px ${B/2}px`;const lab=e.querySelector('.lab');lab.style.transformOrigin='50% 0';R[k]=e;
  e.ex=t=>{const v=etat(t,K[k]),f=t<rt?7:1.6;lab.style.opacity=v.l.toFixed(3);lab.style.transform=`scale(${v.z.toFixed(3)})`;
   return{x:v.x-B/2+f*Math.sin(t*1.6+i*2.1),y:v.y-B/2+f*Math.cos(t*1.3+i*1.3),s:v.s,o:v.o,r:v.r+(t<rt?3*Math.sin(t*1.1+i):0)}}});
 // tout le monde se range dans la colonne de droite, l'un après l'autre
 outils.forEach((k,i)=>K[k].push({t:rt+i*.09,d:.85,x:RX,y:railY(i),s:RS,r:0,l:0}));
 son(rt,'souffle',.45);outils.forEach((k,i)=>son(rt+.75+i*.09,'tac',.18));
 const M={K,R,railY,RX,RS,
  go(k,t,p,b=.22){K[k].push({t,...p});if(b)son(t,'souffle',b)},
  // place d'arrivée dans le graphique : logo et nom visibles
  pose(k,t,x,y,s=.7,z=1){M.go(k,t,{x,y,s,z,r:0,l:1,d:.8});son(t+.7,'boum',.22)},
  // fiche d'un outil, en bas : le logo vient s'y poser, les points se remplissent, puis il repart vers sa place
  fiche(k,{a,b,note,crit,vals,fort,faible,plus,moins,y=850,cache,place}){
   son(a+.5,'pop',.32);
   const col=crit.map((l,j)=>{const F=j===fort,W=j===faible;return`<div style="flex:1;position:relative;padding:10px 12px 12px;border-radius:18px;${W?`outline:3px dashed ${GRIS};outline-offset:-3px;`:''}${F?`background:#FDF1EB;`:''}"><div style="font:800 30px Inter;letter-spacing:-.02em;color:${F?ACC:INK}">${l}</div><div style="display:flex;gap:6px;margin-top:10px">${[1,2,3,4,5].map(m=>`<i class="pt" data-on="${m<=vals[j]?1:0}" data-f="${F?1:0}" style="flex:1;height:14px;border-radius:7px;background:${CLAIR}"></i>`).join('')}</div></div>`}).join('');
   const ligne=(sig,txt,plein)=>`<div style="display:flex;gap:18px;align-items:center;margin-top:12px"><b style="flex:none;width:50px;height:50px;border-radius:50%;${plein?`background:${ACC};color:#fff;`:`border:4px solid ${INK};color:${INK};`}display:grid;place-items:center;font:900 36px/1 Inter">${sig}</b><span style="font:700 38px/1.18 Inter;letter-spacing:-.03em;color:${INK}">${txt}</span></div>`;
   const e=P.add(`<div class="c" style="padding:22px 30px 24px;border-radius:40px">
    <div style="display:flex;align-items:center;height:92px;padding-left:136px"><b style="font:900 60px Inter;letter-spacing:-.05em;flex:1;color:${INK}">${OUTILS[k][0]}</b>${note!=null?`<span class="sc" style="font:900 66px Inter;letter-spacing:-.04em;color:${INK}">${cache?'?':'0'}</span><span style="font:800 36px Inter;color:${GRIS}">/20</span>`:''}</div>
    <div style="display:flex;gap:12px;margin:12px 0 6px">${col}</div>${plus?ligne('+',plus,1):''}${moins?ligne('−',moins,0):''}</div>`,{x:40,y,w:870,a:a+.2,b,de:'y',z:20});
   const pts=[...e.querySelectorAll('.pt')],sc=e.querySelector('.sc');
   e.ex=t=>{pts.forEach((p,j)=>{const on=p.dataset.on=='1'&&t>a+.55+j*.03;p.style.background=on?(p.dataset.f=='1'?ACC:INK):CLAIR});if(sc&&!cache)sc.textContent=Math.round(note*out(seg(t,a+.6,a+1.4)));return{}};
   M.go(k,a,{x:118,y:y+68,s:.84,r:0,l:0,d:.75});if(place)M.pose(k,b-.5,...place);else if(place!==false)M.go(k,b-.5,{x:RX,y:railY(outils.indexOf(k)),s:RS,l:0});
   return e},
  // récapitulatif : lignes « cas → outil », le logo quitte le graphique pour sa ligne
  recap(L,{a,b=99,y=400,pas=128,fort=0}){return L.map(([k,txt],i)=>{const t0=a+i*.28,yy=y+i*pas;son(t0+.2,'tac',.4);
   M.go(k,t0,{x:122,y:yy+(pas-24)/2,s:.62,r:0,l:0,d:.8},0);
   return P.add(`<div class="c" style="height:${pas-24}px;display:flex;align-items:center;padding:0 34px 0 150px;border-radius:30px;${i===fort?`border:4px solid ${ACC};`:''}"><span style="font:800 42px Inter;letter-spacing:-.04em;flex:1;color:${INK}">${txt}</span><b style="font:900 42px Inter;letter-spacing:-.04em;color:${i===fort?ACC:INK}">${OUTILS[k][0]}</b></div>`,{x:50,y:yy,w:870,a:t0+.15,b,de:'g',z:10})})}};
 return M}
// critères en grand, un par mot dit : criteres(P,[[mot,détail,instant]…],{b,y})
export const criteres=(P,L,{b,y=400,pas=150})=>L.map(([m,d,t],i)=>{son(t,'tac',.4);return P.add(`<div class="c" style="height:${pas-26}px;display:flex;align-items:center;gap:28px;padding:0 36px;border-radius:32px"><b style="font:900 40px Inter;color:${ACC};width:34px">${i+1}</b><b style="font:900 64px Inter;letter-spacing:-.05em;color:${INK}">${m}</b><span style="font:600 34px Inter;color:${GRIS};letter-spacing:-.02em;flex:1;text-align:right">${d}</span></div>`,{x:50,y:y+i*pas,w:860,a:t,b,de:'y'})});
export const source=(P,a,b,y,t)=>P.add(`<div style="font:600 30px Inter;color:${GRIS};letter-spacing:-.01em">${t}</div>`,{x:60,y,w:860,a,b,de:'o'});
