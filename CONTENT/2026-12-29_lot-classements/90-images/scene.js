// Lot « classements » v3 (retours de Hari du 29/12/2026 : « aéré, simple, peu de couleurs, une vraie continuité » puis
// « pas assez d'espace entre le classement et la fiche : pourquoi elle ne vient pas au-dessus ? déplacements dynamiques, fluides, premium »).
// Un seul plan continu : chaque logo est UN objet qui voyage, en courbe. Vrac (accroche) → colonne à droite → fiche par-dessus
// le graphique (qui recule dans un voile flou) → sa place dans le graphique → récapitulatif.
// Couleurs : encre, gris, blanc, une seule couleur d'accent. Les logos gardent les leurs.
import {son,cl,mix,seg,out,io} from '/libre/libre.js';
import {OUTILS,logo} from './rank.js';
export const INK='#0F1020',GRIS='#8A8AA0',CLAIR='#ECEAF3',ACC='#D97757',PECHE='#F6CDBB',FIL='#EEEDF3';
const cub=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const fen=(t,a,b,r=.4)=>seg(t,a,a+r)*(1-seg(t,b-r,b));
// état d'un objet à t : K = [{t,d,x,y,s,o,r,l,z,arc}, …] ; chaque clé part de la valeur atteinte avant elle.
// Un déplacement long suit une courbe : il monte (arc), grossit un peu (zoom) et penche dans le sens du vol. arc:0 = glissé droit.
export const etat=(t,K)=>{const v={x:0,y:0,s:1,o:1,r:0,l:1,z:1,...K[0]};let ay=0,as=0,ar=0;
 for(const k of K.slice(1)){if(t<k.t)break;const p=seg(t,k.t,k.t+(k.d??.8)),u=cub(p);
  if(p<1&&k.x!=null&&k.arc!==0){const dx=k.x-v.x,dy=(k.y??v.y)-v.y,D=Math.hypot(dx,dy);if(D>120){const b=Math.sin(Math.PI*p);ay=-(k.arc??Math.min(190,D*.26))*b;as=.16*b;ar=Math.max(-11,Math.min(11,dx/50))*b}}
  for(const c of['x','y','s','o','r','l','z'])if(k[c]!=null)v[c]=mix(v[c],k[c],u)}
 v.y+=ay;v.s*=1+as;v.r+=ar;return v};
const B=124;   // taille d'un logo à l'échelle 1
const CX0=60,CW=960,PAD=44,LG=136;   // fiche : bord gauche, largeur, marge, taille du logo dans la fiche
// scene(P,{outils,vrac,rail:{t,x,y0,pas,s}}) → objet de mise en scène
export function scene(P,{outils,vrac,rail}){
 const K={},R={},F=[],n=outils.length,{t:rt,x:RX=955,y0=400,pas=Math.min(100,760/n),s:RS=.5}=rail;
 const railY=i=>y0+i*pas;
 // le voile : quand une fiche s'ouvre, le graphique recule dans un flou clair
 const voile=P.add(`<div style="height:100%;background:rgba(250,248,253,.6);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);-webkit-mask-image:linear-gradient(transparent,#000 36px,#000 calc(100% - 30px),transparent);mask-image:linear-gradient(transparent,#000 36px,#000 calc(100% - 30px),transparent)"></div>`,{x:0,y:300,w:1080,ht:960,a:-1,de:'o',z:45});
 voile.ex=t=>{const o=Math.max(0,...F.map(([a,b])=>fen(t,a,b)));voile.style.visibility=o<.002?'hidden':'visible';return{o}};
 outils.forEach((k,i)=>{
  const [vx,vy,vr=0,vs=1.15]=vrac[i];K[k]=[{t:-1,x:vx,y:vy,s:vs,r:vr,l:1}];
  const e=P.add(`<div style="width:${B}px;display:flex;flex-direction:column;align-items:center">${logo(k,B)}<b class="lab" style="margin-top:10px;font:800 44px Inter;letter-spacing:-.03em;white-space:nowrap;color:${INK}">${OUTILS[k][0]}</b></div>`,{x:0,y:0,w:B,a:-1,de:'o',z:40});
  e.style.transformOrigin=`${B/2}px ${B/2}px`;const lab=e.querySelector('.lab');lab.style.transformOrigin='50% 0';R[k]=e;
  e.ex=t=>{const v=etat(t,K[k]),f=t<rt?7:1.4;lab.style.opacity=v.l.toFixed(3);lab.style.transform=`scale(${v.z.toFixed(3)})`;
   e.style.zIndex=F.some(([a,b,kk])=>kk===k&&t>a-.2&&t<b+.9)?60:40;
   return{x:v.x-B/2+f*Math.sin(t*1.6+i*2.1),y:v.y-B/2+f*Math.cos(t*1.3+i*1.3),s:v.s,o:v.o,r:v.r+(t<rt?3*Math.sin(t*1.1+i):0)}}});
 // tout le monde se range dans la colonne de droite, l'un après l'autre
 outils.forEach((k,i)=>K[k].push({t:rt+i*.08,d:.9,x:RX,y:railY(i),s:RS,r:0,l:0}));
 son(rt,'souffle',.45);outils.forEach((k,i)=>son(rt+.8+i*.08,'tac',.18));
 const M={K,R,F,railY,RX,RS,
  go(k,t,p,b=.22){K[k].push({t,...p});if(b)son(t,'souffle',b)},
  // place d'arrivée dans le graphique : logo et nom visibles
  pose(k,t,x,y,s=.7,z=1){M.go(k,t,{x,y,s,z,r:0,l:1,d:.85});son(t+.75,'boum',.22)},
  // un moment de focus sans fiche (grande note, carte de groupe) : le graphique recule aussi
  voile(a,b){F.push([a,b,null])},
  // fiche d'un outil, PAR-DESSUS le graphique : le logo s'envole de la colonne jusqu'à la fiche,
  // les critères se remplissent, la force (+) et la faiblesse (−) s'écrivent, puis le logo repart vers sa place.
  fiche(k,{a,b,note,crit,vals,fort,faible,plus,moins,y=380,cache,place,dl=0}){
   const A=a+dl;F.push([A+.3,b-.12,k]);son(A+.5,'pop',.32);
   const rows=crit.map((l,j)=>{const Fo=j===fort,W=j===faible,c=Fo?ACC:W?GRIS:INK;
    return`<div style="display:flex;align-items:center;height:62px"><b style="width:300px;font:800 40px Inter;letter-spacing:-.03em;color:${c}">${l}</b><div style="flex:1;display:flex;gap:10px">${[1,2,3,4,5].map(m=>`<i class="pt" data-on="${m<=vals[j]?1:0}" data-c="${Fo?ACC:W?'#B4B2C4':INK}" style="flex:1;height:16px;border-radius:8px;background:${CLAIR}"></i>`).join('')}</div><b style="width:64px;text-align:right;font:900 40px Inter;color:${c}">${Fo?'+':W?'−':''}</b></div>`}).join('');
   const ligne=(sig,txt,plein)=>`<div style="display:flex;gap:22px;align-items:center;margin-top:16px"><b style="flex:none;width:60px;height:60px;border-radius:50%;${plein?`background:${ACC};color:#fff;`:`border:4px solid ${INK};color:${INK};`}display:grid;place-items:center;font:900 42px/1 Inter">${sig}</b><span style="font:800 44px/1.14 Inter;letter-spacing:-.035em;color:${INK}">${txt}</span></div>`;
   const e=P.add(`<div class="c" style="padding:${PAD}px ${PAD}px ${PAD+4}px;border-radius:54px">
    <div style="display:flex;align-items:center;height:${LG}px;padding-left:${LG+30}px"><b style="font:900 76px Inter;letter-spacing:-.05em;flex:1;color:${INK}">${OUTILS[k][0]}</b>${note!=null?`<span class="sc" style="font:900 112px Inter;letter-spacing:-.05em;color:${INK}">${cache?'?':'0'}</span><span style="font:800 44px Inter;color:${GRIS};margin:34px 0 0 6px">/20</span>`:''}</div>
    <div style="height:2px;background:${FIL};margin:26px 0 12px"></div>${rows}<div style="height:2px;background:${FIL};margin:14px 0 4px"></div>${plus?ligne('+',plus,1):''}${moins?ligne('−',moins,0):''}</div>`,{x:CX0,y,w:CW,a:A+.45,b:b-.22,de:'o',z:50});
   e.style.transformOrigin='50% 30%';
   const pts=[...e.querySelectorAll('.pt')],sc=e.querySelector('.sc');
   e.ex=t=>{pts.forEach((p,j)=>{p.style.background=p.dataset.on=='1'&&t>A+.85+j*.035?p.dataset.c:CLAIR});if(sc&&!cache)sc.textContent=Math.round(note*out(seg(t,A+.9,A+1.7)));const u=out(seg(t,A+.45,A+1));return{s:.94+.06*u-.03*seg(t,b-.6,b-.22),y:36*(1-u)}};
   M.go(k,A+.22,{x:CX0+PAD+LG/2,y:y+PAD+LG/2,s:LG/B,r:0,l:0,d:.8});
   if(place)M.pose(k,b-.52,...place);else if(place!==false)M.go(k,b-.52,{x:RX,y:railY(outils.indexOf(k)),s:RS,l:0});
   return e},
  // récapitulatif : lignes « cas → outil » (instant facultatif par ligne), le logo quitte le graphique pour sa ligne
  recap(L,{a,b=99,y=390,pas=150,fort=0}){return L.map(([k,txt,tt],i)=>{const t0=tt??a+i*.26,yy=y+i*pas,h=pas-26;son(t0+.25,'tac',.4);
   M.go(k,t0,{x:124,y:yy+h/2,s:.66,r:0,l:0,d:.85},0);
   return P.add(`<div class="c" style="height:${h}px;display:flex;align-items:center;padding:0 36px 0 156px;border-radius:34px;${i===fort?`box-shadow:0 0 0 4px ${ACC},0 30px 60px -24px rgba(50,40,110,.3);`:''}"><span style="font:800 46px Inter;letter-spacing:-.04em;flex:1;color:${INK}">${txt}</span><b style="font:900 46px Inter;letter-spacing:-.04em;color:${i===fort?ACC:INK}">${OUTILS[k][0]}</b></div>`,{x:50,y:yy,w:880,a:t0+.15,b,de:'g',z:10})})}};
 return M}
// grande note posée par-dessus le graphique (égalité, total)
export const grande=(P,M,{a,b,txt,sous,y=470})=>{M.voile(a-.15,b+.1);son(a,'boum',.5);
 return P.add(`<div class="c" style="padding:56px 40px 60px;text-align:center;border-radius:56px"><div class="n" style="font-size:210px;color:${ACC}">${txt}</div><p style="font:800 54px Inter;letter-spacing:-.04em;color:${INK};margin-top:6px">${sous}</p></div>`,{x:140,y,w:800,a,b,de:'z',z:50})};
// critères en grand, un par mot dit : criteres(P,[[mot,détail,instant]…],{b,y})
export const criteres=(P,L,{b,y=400,pas=175})=>L.map(([m,d,t],i)=>{son(t,'tac',.4);return P.add(`<div class="c" style="height:${pas-30}px;display:flex;align-items:center;gap:30px;padding:0 40px;border-radius:36px"><b style="font:900 40px Inter;color:${ACC};width:34px">${i+1}</b><b style="font:900 70px Inter;letter-spacing:-.05em;color:${INK}">${m}</b><span style="font:600 36px Inter;color:${GRIS};letter-spacing:-.02em;flex:1;text-align:right">${d}</span></div>`,{x:50,y:y+i*pas,w:860,a:t,b,de:'y'})});
export const source=(P,a,b,y,t)=>P.add(`<div style="font:600 30px Inter;color:${GRIS};letter-spacing:-.01em">${t}</div>`,{x:60,y,w:860,a,b,de:'o'});
