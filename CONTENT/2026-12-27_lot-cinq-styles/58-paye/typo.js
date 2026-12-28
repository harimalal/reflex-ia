// Lettres en contours : mesurer, composer, déformer, dessiner. Unités : em, y vers le bas.
export let G={};let mc;const LS=-.042,ESP=.2;export let X;
export const setCtx=c=>{X=c};
export async function charger(){G=await(await fetch('/lettres.json')).json();mc=document.createElement('canvas').getContext('2d');mc.font='900 1000px S';
  for(const k in G){const g=G[k];g.p=new Path2D(g.c.map(c=>c.d).join(''));let x0=9,x1=-9,y0=9,y1=-9;for(const c of g.c)for(const[x,y]of c.p){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}g.b=g.c.length?[x0,y0,x1,y1]:[0,0,0,0];
    // contre-forme (le trou du 0, du o…) : le contour le plus petit
    if(g.c.length>1){const s=g.c.map(c=>{let a=0;c.p.forEach((p,i)=>{const q=c.p[(i+1)%c.p.length];a+=p[0]*q[1]-q[0]*p[1]});return Math.abs(a)});g.trou=g.c[s.indexOf(Math.min(...s))]}}}
const KC={},kern=(a,b)=>KC[a+b]??=(mc.measureText(a+b).width-mc.measureText(a).width-mc.measureText(b).width)/1000,MC={};
export function mes(s,ls=LS){const id=s+'|'+ls;if(MC[id])return MC[id];const g=[];let x=0,x0=9e9,x1=-9e9,y0=9,y1=-9,prev=null;for(const c of s){if(c==' '||c=='\u00a0'){x+=ESP;prev=null;continue}const l=G[c];if(!l)throw Error('lettre '+c+' dans '+s);if(prev)x+=kern(prev,c)+ls;g.push({c,x});x0=Math.min(x0,x+l.b[0]);x1=Math.max(x1,x+l.b[2]);y0=Math.min(y0,l.b[1]);y1=Math.max(y1,l.b[3]);x+=l.a;prev=c}
  for(const l of g)l.x-=x0;return MC[id]={g,w:x1-x0,y0,y1}}
export const fit=(s,W)=>W/mes(s).w;
export const forme=(c)=>X.fill(G[c].p);
// texte posé à (x, y de la ligne de base) ; f(i,n,l) → décalage par lettre {x,y,r,sx,sy,k,c,h}
export function txt(s,x,y,t,o={}){const m=mes(s,o.ls),n=m.g.length;X.save();X.translate(x,y);if(o.r)X.rotate(o.r);if(o.k)X.transform(1,0,-o.k,1,0,0);X.scale(t*(o.sx??1),t*(o.sy??1));if(o.a=='c')X.translate(-m.w/2,0);if(o.a=='d')X.translate(-m.w,0);if(o.oy)X.translate(0,o.oy);X.fillStyle=o.c||'#111014';
  m.g.forEach((l,i)=>{const e=o.f?.(i,n,l);if(e?.h)return;X.save();if(e){const b=G[l.c].b,cx=(b[0]+b[2])/2,px=e.px??cx,py=e.py??0;X.translate(l.x+px+(e.x||0)/t,py+(e.y||0)/t);if(e.r)X.rotate(e.r);if(e.k)X.transform(1,0,-e.k,1,0,0);X.scale(e.sx??e.s??1,e.sy??e.s??1);X.translate(-px,-py);if(e.c)X.fillStyle=e.c}else X.translate(l.x,0);X.fill(G[l.c].p);X.restore()});X.restore();return m}
// pile de lignes justifiées : [{s,x,y,t}] ; haut d'encre à y0
export function pile(L,x,W,y0,ga,o={}){let y=y0;return L.map((s,i)=>{const t=Math.min(o.max||9e9,fit(s,W)),m=mes(s),sy=o.sy?.[i]||1;const b=y-m.y0*t*sy;y=b+Math.max(0,m.y1*(o.desc??.55))*t*sy+ga;return{s,x,y:b,t,sy,h:-m.y0*t*sy}})}
// composition au fil : mots → positions. gros = [{a,b,L:[[i,j,W]…]}] lignes justifiées géantes
export function flux(M,{x=60,W=900,y=235,t=54,lead=1.08,para=.35,gros=[],gt=null}){const P=[];let cx=x,cy=null,neuve=true;const nl=(k=1)=>{cx=x;neuve=true;cy+=t*lead*k};cy=y+.72*t;let i=0,sale=false;
  while(i<M.length){const g=gros.find(g=>g.a==i);if(g){if(sale)nl();cy-=.72*t;for(const[a,b,w=W,s=1,ecart=.09]of g.L){const str=M.slice(a,b+1).map(m=>m.w).join(' '),mm=mes(str),q=w/mm.w;const by=cy-mm.y0*q*s;let ox=x;for(let k=a;k<=b;k++){P[k]={x:ox,y:by,s:q,sy:s,g:1};ox+=(mes(M[k].w).w+ESP-LS*0)*q}cy=by+Math.max(0,mm.y1)*q*s*.75+q*ecart*.6}i=g.b+1;cy+=.8*t;cx=x;sale=false;neuve=true;continue}
    const m=M[i],w=mes(m.w).w*t;if(!neuve&&cx+w>x+W)nl();P[i]={x:cx,y:cy,s:t,sy:1};cx+=w+ESP*1.05*t;neuve=false;sale=true;if(m.br){nl(1+para);sale=false}i++}
  P.bas=cy;return P}
