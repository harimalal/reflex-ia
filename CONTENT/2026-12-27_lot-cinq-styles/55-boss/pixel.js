// Petit moteur 16 bits : un tableau de pixels 270 × 480, des formes nettes, des contours, des lettres. Aucun lissage.
import PO from './police.js';
export const W=270,H=480;
export const C=h=>{const n=parseInt(h.slice(1),16);return((255<<24)|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0};
const BA=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
export const bay=(x,y)=>(BA[(x&3)+((y&3)<<2)]+.5)/16;
// choisit une couleur dans une rampe pour v de 0 à 1, avec trame
export const ramp=(R,v,x,y,force=1)=>{const f=Math.min(.999,Math.max(0,v))*(R.length-1),i=f|0;return R[i+((f-i-.5)*force+.5>bay(x,y)?1:0)]};
export const mel=(a,b,k)=>{const m=(s)=>{const p=(a>>>s)&255,q=(b>>>s)&255;return(p+(q-p)*k)&255};return((255<<24)|(m(16)<<16)|(m(8)<<8)|m(0))>>>0};
export class Buf{
  constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h);this.m=[1,0,0,1,0,0];this.p=[]}
  vide(c=0){this.d.fill(c);this.m=[1,0,0,1,0,0];this.p=[];return this}
  push(){this.p.push(this.m.slice());return this} pop(){this.m=this.p.pop();return this}
  mul(a,b,c,d,e,f){const m=this.m;this.m=[m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*e+m[2]*f+m[4],m[1]*e+m[3]*f+m[5]];return this}
  tr(x,y){return this.mul(1,0,0,1,x,y)} sc(x,y=x){return this.mul(x,0,0,y,0,0)} rot(a){const c=Math.cos(a),s=Math.sin(a);return this.mul(c,s,-s,c,0,0)}
  pt(x,y){const m=this.m;return[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]}
  px(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c}
  get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
  // zone quelconque : fn(x,y local, x,y écran) renvoie une couleur ou 0 ; at = seulement sur du déjà peint
  zone(x0,y0,x1,y1,fn,at){const m=this.m,P=[[x0,y0],[x1,y0],[x0,y1],[x1,y1]].map(q=>this.pt(q[0],q[1])),X=P.map(q=>q[0]),Y=P.map(q=>q[1]);
    const a=Math.max(0,Math.floor(Math.min(...X))),b=Math.min(this.w,Math.ceil(Math.max(...X))),c=Math.max(0,Math.floor(Math.min(...Y))),d=Math.min(this.h,Math.ceil(Math.max(...Y)));
    const D=m[0]*m[3]-m[1]*m[2];if(!D)return this;const i0=m[3]/D,i1=-m[1]/D,i2=-m[2]/D,i3=m[0]/D;
    for(let y=c;y<d;y++)for(let x=a;x<b;x++){const o=y*this.w+x;if(at&&!this.d[o])continue;const u=x+.5-m[4],v=y+.5-m[5];const k=fn(i0*u+i2*v,i1*u+i3*v,x,y);if(k)this.d[o]=k}return this}
  ell(cx,cy,rx,ry,col,at){const f=typeof col=='function';return this.zone(cx-rx,cy-ry,cx+rx,cy+ry,(x,y,X,Y)=>{const u=(x-cx)/rx,v=(y-cy)/ry;return u*u+v*v<=1?(f?col(u,v,X,Y):col):0},at)}
  caps(x1,y1,x2,y2,r1,r2,col,at){const r=Math.max(r1,r2),dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy||1e-9,f=typeof col=='function';return this.zone(Math.min(x1,x2)-r,Math.min(y1,y2)-r,Math.max(x1,x2)+r,Math.max(y1,y2)+r,(x,y,X,Y)=>{const k=Math.min(1,Math.max(0,((x-x1)*dx+(y-y1)*dy)/l)),u=x-x1-k*dx,v=y-y1-k*dy,R=r1+(r2-r1)*k;return u*u+v*v<=R*R?(f?col(u/R,v/R,X,Y,k):col):0},at)}
  poly(P,col,at){const Q=P.map(q=>this.pt(q[0],q[1])),f=typeof col=='function';let a=1e9,b=-1e9;for(const q of Q){a=Math.min(a,q[1]);b=Math.max(b,q[1])}
    for(let y=Math.max(0,Math.floor(a));y<Math.min(this.h,Math.ceil(b));y++){const Y=y+.5,I=[];for(let i=0;i<Q.length;i++){const p=Q[i],q=Q[(i+1)%Q.length];if((p[1]<=Y)!=(q[1]<=Y))I.push(p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]))}
      I.sort((p,q)=>p-q);for(let i=0;i+1<I.length;i+=2)for(let x=Math.max(0,Math.ceil(I[i]-.5));x<Math.min(this.w,I[i+1]-.5);x++){const o=y*this.w+x;if(at&&!this.d[o])continue;this.d[o]=f?col(x,y):col}}return this}
  rect(x,y,w,h,col,at){const p=this.pt(x,y),q=this.pt(x+w,y+h),f=typeof col=='function';for(let Y=Math.max(0,Math.round(p[1]));Y<Math.min(this.h,Math.round(q[1]));Y++)for(let X=Math.max(0,Math.round(p[0]));X<Math.min(this.w,Math.round(q[0]));X++){const o=Y*this.w+X;if(at&&!this.d[o])continue;const c=f?col(X,Y):col;if(c)this.d[o]=c}return this}
  contour(c,diag){const{w,h,d}=this,A=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const o=y*w+x;if(d[o])continue;if((x&&d[o-1])||(x<w-1&&d[o+1])||(y&&d[o-w])||(y<h-1&&d[o+w])||(diag&&((x&&y&&d[o-w-1])||(x<w-1&&y&&d[o-w+1])||(x&&y<h-1&&d[o+w-1])||(x<w-1&&y<h-1&&d[o+w+1]))))A.push(o)}for(const o of A)d[o]=c;return this}
  // colle un sprite : fx miroir, k agrandissement entier, eclair couleur unique, al opacité en trame, teinte [couleur, force]
  colle(s,x,y,o={}){x=Math.round(x);y=Math.round(y);const k=o.k||1,{w,h,d}=s,al=o.al??1,T=o.teinte;const ya=Math.max(0,Math.ceil(-y/k)),yb=Math.min(h,Math.ceil((Math.min(this.h,o.bas??this.h)-y)/k));
    for(let j=ya;j<yb;j++)for(let i=0;i<w;i++){let c=d[j*w+(o.fx?w-1-i:i)];if(!c)continue;if(o.eclair)c=o.eclair;else if(T)c=mel(c,T[0],T[1]);for(let b=0;b<k;b++)for(let a=0;a<k;a++){const X=x+i*k+a,Y=y+j*k+b;if(X<0||Y<0||X>=this.w||Y>=this.h)continue;if(al<1&&bay(X,Y)>al)continue;this.d[Y*this.w+X]=c}}return this}
}
// carte de caractères → sprite
export const carte=(L,P,ct)=>{const w=Math.max(...L.map(l=>l.length)),b=new Buf(w+2,L.length+2);L.forEach((l,y)=>[...l].forEach((c,x)=>{if(P[c])b.px(x+1,y+1,P[c])}));if(ct)b.contour(ct);return b};
// ---------- lettres ----------
export const larg=(f,s,esp=0)=>{let w=0;for(const c of s)w+=(PO[f].g[c]||PO[f].g['?'])[0]+esp;return w-esp};
const cache=new Map();
// texte en sprite : f police, k échelle, c couleur ou liste de bandes, o contour, oe épaisseur, e extrusion (px), ec couleur d'extrusion
export function mot(f,s,o={}){const key=f+s+JSON.stringify(o);let r=cache.get(key);if(r)return r;const G=PO[f],k=o.k||1,oe=o.o?(o.oe??1):0,e=o.e||0,haut=Math.ceil(G.cap*.4),bas=Math.ceil(G.cap*.4);
  const lw=larg(f,s,o.esp||0)*k,w=lw+2*oe+2,h=(haut+G.cap+bas)*k+2*oe+e;r=new Buf(w,h);const M=new Uint8Array(w*h);let x=oe+1;
  for(const c of s){const g=G.g[c]||G.g['?'];g[3].forEach((l,j)=>{for(let i=0;i<l.length;i++)if(l[i]=='#')for(let b=0;b<k;b++)for(let a=0;a<k;a++){const X=x+(g[1]+i)*k+a,Y=oe+(haut+g[2]+j)*k+b;if(X>=0&&X<w&&Y>=0&&Y<h)M[Y*w+X]=1}});x+=(g[0]+(o.esp||0))*k}
  if(oe)for(let y=0;y<h;y++)for(let X=0;X<w;X++)if(M[y*w+X])for(let b=-oe;b<=oe+e;b++)for(let a=-oe;a<=oe;a++){if(Math.abs(a)==oe&&oe>1&&(b==-oe||b==oe+e))continue;r.px(X+a,y+b,b>oe?(o.ec||o.o):0||o.o)}
  if(e&&o.ec)for(let y=0;y<h;y++)for(let X=0;X<w;X++)if(M[y*w+X])for(let b=1;b<=e;b++)r.px(X,y+b,o.ec);
  const L=Array.isArray(o.c)?o.c:[o.c],T=oe+haut*k,B=T+G.cap*k;for(let y=0;y<h;y++)for(let X=0;X<w;X++)if(M[y*w+X]){let v=(y-T)/(B-T);r.d[y*w+X]=L.length==1?L[0]:L[Math.min(L.length-1,Math.max(0,Math.floor(v*L.length+(bay(X,y)-.5)*.25)))]}
  r.ox=-oe-1;r.oy=-(haut*k+oe);r.lw=lw;r.cap=G.cap*k;cache.set(key,r);return r}
// écrit : y = haut des capitales ; al 'c' centré sur x, 'd' droite
export function ecrit(b,f,s,x,y,o={},p={}){const m=mot(f,s,o);const X=p.al=='c'?x-m.lw/2:p.al=='d'?x-m.lw:x;b.colle(m,Math.round(X)+m.ox,Math.round(y)+m.oy,p);return m}
// lettre par lettre : fl(i,n) → {dx,dy,cache,ec}
export function lettres(b,f,s,x,y,o,fl,al='c'){const k=o.k||1,L=larg(f,s,o.esp||0)*k;let X=al=='c'?Math.round(x-L/2):x;const P=[];[...s].forEach((c,i)=>{P.push([c,X,i]);X+=(PO[f].g[c][0]+(o.esp||0))*k});for(const[c,q,i]of P){if(c==' ')continue;const r=fl(i,s.length)||{};if(r.cache)continue;const m=mot(f,c,o);b.colle(m,q+(r.dx||0)+m.ox,Math.round(y+(r.dy||0))+m.oy,{eclair:r.ec})}}
export const coupe=(f,s,l)=>{const R=[];let c='';for(const m of s.split(' ')){const t=c?c+' '+m:m;if(larg(f,t)>l){R.push(c);c=m}else c=t}R.push(c);return R};
