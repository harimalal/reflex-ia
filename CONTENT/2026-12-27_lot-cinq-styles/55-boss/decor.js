// Les lieux : ciels tramés, nuages, montagnes, gradins, dalles, île, temple. Tout est peint une fois puis défilé.
import {Buf,C,W,H,ramp,bay,mel} from './pixel.js';
import {K,abonne} from './perso.js';
const rnd=s=>()=>((s=(s*16807)%2147483647)-1)/2147483646;
export const degrade=(L,y0=0,y1=H)=>{const P=L.map(C),b=new Buf(W,H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)b.d[y*W+x]=ramp(P,(y-y0)/(y1-y0),x,y,.55);return b};
export const boucle=(F,s,x,y,o)=>{const w=s.w;let X=Math.round(x)%w;if(X>0)X-=w;for(;X<W;X+=w)F.colle(s,X,y,o)};
export function nuage(w,h,seed,P){const r=rnd(seed),b=new Buf(w,h),L=[];const n=Math.round(w/11);for(let i=0;i<n;i++){const k=(i+.5)/n,e=Math.sin(Math.PI*k)**.7,R=(h*.2+r()*h*.16)*(.55+e*.6);L.push([R*.8+k*(w-R*1.6),h-R*.5-e*(h*.42)*r()-R*.35,R])}for(let i=0;i<n*.8;i++){const k=r(),R=h*(.14+r()*.12);L.push([w*.12+k*w*.76,h-R*.8,R])}
  L.sort((a,c)=>a[1]-c[1]);for(const[x,y,R]of L)b.ell(x,y,R,R*.95,(u,v,X,Y)=>ramp(P,.62-.5*v-.28*u-(Y/h)*.25+.05,X,Y,.6));for(let X=0;X<w;X++)for(let y=h-3;y<h;y++)if(b.get(X,y)&&((X+y*3)%7<2||y==h-1))b.d[y*w+X]=y==h-1&&X%5?0:P[0];return b}
export const PN=['#b98fc4','#e3a9c6','#ffcfc4','#fff0d6','#ffffff'].map(C),PN2=['#5bb7c4','#8fd6d3','#c3ede0','#eefaf0','#ffffff'].map(C);
export function monts(P,base,amp,seed,neige){const r=rnd(seed),w=540,b=new Buf(w,base);const L=[];for(let x=-20;x<w;x+=36+r()*30)L.push([x,amp*(.5+r()*.5)]);L.sort((a,c)=>c[1]-a[1]);for(const[x0,h]of L)for(const d of[0,w,-w]){const x=x0+d,q=h*.95,z=Array.from({length:6},(_,i)=>(i%2?-1:1)*h*.045);const cr=[[x,base-h],...z.map((k,i)=>[x+k+h*.04*i,base-h+h*(i+1)/6])];b.poly([[x,base-h],[x+q*.72,base],[x-q*.72,base]],P[1]);b.poly([...cr,[x-q*.72,base]],P[2]);if(neige){b.poly([[x,base-h],[x+q*.72*.3,base-h*.7],[x+h*.12,base-h*.76],[x+h*.04,base-h*.66],[x-h*.04,base-h*.75],[x-h*.12,base-h*.64],[x-q*.72*.3,base-h*.7]],P[3]);b.poly([[x,base-h],[x+q*.72*.3,base-h*.7],[x+h*.12,base-h*.76],[x+h*.05,base-h*.72]],P[4])}}
  return b}
export function collines(P,h,seed,arbres){const r=rnd(seed),w=540,b=new Buf(w,h),f=x=>h*.32+Math.sin(x/w*Math.PI*2*2+seed)*h*.13+Math.sin(x/w*Math.PI*2*5+seed*2)*h*.07;for(let x=0;x<w;x++){const t=f(x)|0;for(let y=t;y<h;y++)b.d[y*w+x]=y-t<2?P[3]:ramp([P[2],P[1],P[0]],(y-t)/(h-t)*.9+.1*Math.sin(x*.11+y*.3),x,y,.5)}
  for(let i=0;i<arbres;i++){const x=r()*w,R=5+r()*6,y=f(x)-R*.5+4+r()*8;b.ell(x,y,R,R,(u,v,X,Y)=>ramp([P[0],P[1],P[2],P[3]],.5-.45*v-.4*u,X,Y,.7))}return b}
// dalles de pierre : dessus clair puis briques
export function sol(P,y0,ep=15){const b=new Buf(W+64,H-y0);const w=b.w;for(let y=0;y<b.h;y++)for(let x=0;x<w;x++){let c;if(y<ep){const pe=(x-w/2)*(1+y*.03)+w,q=((pe%40)+40)%40;c=y==0?P[5]:y<2?P[4]:q<1?P[2]:(y==ep-1?P[2]:ramp([P[3],P[4]],.75-y/ep*.7,x,y,.6))}
   else{const Y=y-ep,l=(Y/18)|0,q=Y%18,X=(x+(l%2)*16)%32;const s=(l*7+((x+(l%2)*16)/32|0)*13)%5;c=q==0||X==0?P[0]:q==1||X==1?P[3]:q==17||X==31?P[1]:s==0?mel(P[2],P[3],.35):s==3?mel(P[2],P[1],.4):P[2];if(Y<4)c=mel(c,P[0],.55-(Y*.12));if((x*31+y*17)%97==0)c=P[1]}b.d[y*w+x]=c}return b}
export const PS=['#5d2a66','#8a3b7a','#b2558c','#d9789d','#ffd98f','#fff3c4'].map(C),PSV=['#1d6a63','#2b8a70','#43ab73','#6cc873','#a9e37e','#e4f7a6'].map(C);
export const ombre=(F,x,y,rx,ry=3)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx|0;i<=rx;i++)if((i/rx)**2+(j/ry)**2<=1){const X=(x+i)|0,Y=(y+j)|0;if(X>=0&&X<W&&Y>=0&&Y<H)F.d[Y*W+X]=mel(F.d[Y*W+X],K.prune2,.45)}};
let L;
export function prepareDecor(){L={ciel:degrade(['#178f9f','#22a9ae','#4cc6b8','#93dfc0','#d8efb0','#ffe795','#ffcb86','#ff9f8c'],20,300),haut:degrade(['#128a9c','#1ba3ad','#3dc0bb','#86dcc6','#cdf0d0','#ffeeb0'],0,460),soir:degrade(['#2aa7ae','#5cc7b6','#b5e3b0','#ffe68c','#ffc27e','#ff948c','#e06a93'],0,330),pre:degrade(['#24aab0','#54c8bb','#a4e2c1','#e3f2bd','#ffe9a4'],30,270),go:degrade(['#5a2a7d','#7d3590','#a94598','#d65f93','#f58a8b'],40,420),
  m1:monts([0,'#8d8fcb','#b7b0de','#ffd9cf','#d9b6d8'].map(x=>x&&C(x)),120,105,77,1),m2:monts([0,'#7b7fc0','#a59dd2','#ffd2c4','#cfa9d0'].map(x=>x&&C(x)),150,140,31,1),
  c1:collines(['#1f7f7a','#2f9f86','#4dbb8b','#8adf9a'].map(C),70,3,16),c2:collines(['#2a8a62','#3fae6a','#62c86f','#b5ec85'].map(C),90,5,10),
  n:[nuage(110,44,5,PN),nuage(76,32,9,PN),nuage(140,58,21,PN),nuage(54,22,13,PN)],b:[nuage(110,44,5,PN2),nuage(76,32,9,PN2),nuage(150,62,21,PN2),nuage(60,24,13,PN2)],mer:nuage(360,70,44,PN),sol:sol(PS,318),solv:sol(PSV,318)};
  const g=new Buf(W+40,70);for(let l=0;l<3;l++){const y=8+l*21;g.rect(0,y+8,g.w,24,(X,Y)=>Y-(y+8)<2?C('#ffe0c9'):Y-(y+8)==2?C('#8d4f97'):(X+l*20)%40==0?C('#a865a6'):C('#c583b8'))}L.grad=g;return L}
export const lieux=()=>L;
const fan=(F,x,y,c,t)=>{F.rect(x,y,1,26,K.encre);F.rect(x+1,y,1,26,K.gris);for(let i=0;i<18;i++){const d=Math.round(Math.sin(t*7-i*.5)*1.6*i/18),h=9-(i>12?Math.abs((i-12)):0)*.0;for(let j=0;j<h;j++)F.px(x+2+i,y+1+j+d,i>13&&Math.abs(j-4)<(i-13)?0||F.get(x+2+i,y+1+j+d):j==0||j==h-1?mel(c,K.encre,.35):c)}};
// l'arène : ciel, nuages, monts, gradins et foule qui sautille. joie 0..1 = hauteur des sauts
export function arene(F,t,o={}){const px=o.cam||0,j=o.joie??.4;F.d.set((o.ciel||L.ciel).d);boucle2(F,L.n[2],t*3-px*.15,96,260);boucle2(F,L.n[1],t*5+120-px*.2,64,330);boucle2(F,L.n[3],t*7+40-px*.2,150,300);
  boucle(F,L.m1,-60-px*.3,150);boucle(F,L.n[0],t*4-px*.4,214,{al:1});F.colle(L.grad,-20-px*.6,248);
  for(let l=0;l<3;l++)for(let i=0;i<22;i++){const x=i*13.2+(l%2)*6-8-px*.6+((i*37+l*11)%5),ph=((i*7919+l*104729)%100)/100,s=Math.abs(Math.sin((t*(1.6+ph*.8)+ph)*Math.PI)),v=i*5+l*7;if((i*3+l*5)%11==0)continue;const h=j*s*7;abonne(F,v,s*j>.25?3+((t*6+ph*9|0)%2):0,x,256+l*21+11-h+2,{teinte:[C('#c98fc4'),.34-l*.09]})}
  for(let l=0;l<3;l++)F.rect(0,256+l*21+8,W,l==2?6:4,(X,Y)=>Y==256+l*21+8?C('#ffe9d6'):C(['#b877b0','#ab66a6','#9a5599'][l]));
  [22,96,176,246].forEach((x,i)=>fan(F,x-px*.6,232,[K.rose,K.turq,K.jaune,K.indigo3][i],t+i));F.colle(o.solv?L.solv:L.sol,-32-px,o.ysol||318)}
const boucle2=(F,s,x,y,p,o)=>{let X=((x%p)+p)%p-p;for(;X<W;X+=p)F.colle(s,X,y,o)};
export {boucle2};
export const rayons=(F,cx,cy,n,rot,c1,c2,t=0)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(Math.atan2(y-cy,x-cx)/(Math.PI*2)+1+rot)*n,d=Math.hypot(x-cx,y-cy)/330;const k=(a%1)<.5?c1:c2;F.d[y*W+x]=ramp(k,d,x,y,.5)}};
export const damier=(F,t,a,b,T=24)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const X=x+t*14,Y=y+t*14,q=((X/T|0)+(Y/T|0))%2,u=(X%T)-T/2,v=(Y%T)-T/2;F.d[y*W+x]=q?a:(Math.abs(u)+Math.abs(v)<4?a:b)}};
// île volante
export function ile(w,P){const b=new Buf(w+8,104),n=b.w/2;for(let y=0;y<104;y++)for(let x=0;x<b.w;x++){const u=(x-n)/(w/2),e=Math.sqrt(Math.max(0,1-u*u));if(Math.abs(u)>=1)continue;const top=16-e*3,h=16+e*(56+10*Math.sin(x*.21)+7*Math.sin(x*.53));if(y<top-e*5||y>h)continue;const g=16+e*4+2*Math.sin(x*.7)+3*((x*7)%5==0);if(y<g)b.d[y*b.w+x]=y<top-e*5+2?P[5]:ramp([P[4],P[3]],(y-top+6)/14,x,y,.7);else if(y<g+2)b.d[y*b.w+x]=P[1];else b.d[y*b.w+x]=ramp(['#f0a8b0','#cf7a9d','#a4558c','#6f3777'].map(C),(y-g)/(62)*.8+.22*Math.sin(x*.18+y*.13)+.12*u+.05,x,y,.6)}b.contour(K.encre);return b}
// temple : mur de grès, colonnes, rideaux
export function temple(){const b=new Buf(W,H),P=['#c98a4f','#e8b566','#f7d083','#ffe5a3','#fff5cf'].map(C);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const l=(y/20)|0,X=(x+(l%2)*19)%38,q=y%20;const d=Math.hypot(x-135,y-118)/210;let c=ramp([P[4],P[3],P[2],P[1]],d,x,y,.6);if(q==0||X==0)c=mel(c,P[0],.45);else if(q==1||X==1)c=mel(c,P[4],.5);b.d[y*W+x]=c}
  // niche ronde
  b.ell(135,120,74,74,P[0]);b.ell(135,120,70,70,P[4]);b.ell(135,120,66,66,(u,v,x,y)=>ramp(['#12808f','#1f9fa8','#45bdb6','#8fdcc6'].map(C),.55+.45*v-.1*u,x,y,.6));
  for(const s of[0,1]){const x0=s?W-34:0;b.rect(x0,0,34,H,(x,y)=>{const k=(x-x0)/34;const r=(x-x0)%8;return ramp(['#d9789d','#ff9f9a','#ffc3ae','#ff9f9a','#c4608f'].map(C),k*.9+(r<2?.12:0),x,y,.6)});b.rect(s?x0-3:x0+34,0,3,H,K.encre);b.rect(x0-(s?6:0),44,40,10,P[2]);b.rect(x0-(s?6:0),44,40,2,P[4]);b.rect(x0-(s?6:0),52,40,2,P[0])}
  return b}
