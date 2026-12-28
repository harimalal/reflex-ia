// Les acteurs : le héros (ton idée), le boss (Claude déguisé), les abonnés, les papiers, les objets.
import {Buf,C,ramp,bay,carte,mel} from './pixel.js';
export const K={encre:C('#2c1f45'),nuit:C('#3b2c63'),creme:C('#fff6dc'),blanc:C('#ffffff'),gris:C('#b9b4cf'),gris2:C('#8781a8'),or:C('#ffd23f'),or2:C('#e0a01c'),or3:C('#a86a1a'),ivoire:C('#fdf3cf'),
 claude:C('#d97757'),clair:C('#f0a283'),clair2:C('#ffd0b5'),brun:C('#b2523f'),brun2:C('#7f3040'),
 turq:C('#2fb5b5'),corail:C('#ff8f8a'),jaune:C('#ffe27a'),rose:C('#ec3f73'),rose2:C('#b02461'),rose3:C('#ff7d9d'),
 indigo:C('#4657b8'),indigo2:C('#2f3a88'),indigo3:C('#7288e6'),prune:C('#7a3590'),prune2:C('#552169'),prune3:C('#a354b5'),vert:C('#3fae6a'),vert2:C('#23795a'),vert3:C('#8fdc7c'),rouge:C('#e23b4e'),bois:C('#a4623a'),bois2:C('#6f3b2f'),bois3:C('#cf9152')};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// ---- soleil de Claude : champ de distance du logo, pour le déformer et l'éclairer pixel par pixel
const N=300;let SD=null;
export async function prepareSoleil(){const s=await(await fetch('/papier/logo-claude.svg')).text(),d=s.match(/ d="([^"]+)"/)[1];const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});const q=N/25;g.setTransform(q,0,0,q,.5*q,.5*q);g.fill(new Path2D(d));const a=g.getImageData(0,0,N,N).data;
  const I=new Uint8Array(N*N);for(let i=0;i<N*N;i++){const x=(i%N)/N*2-1,y=((i/N)|0)/N*2-1;I[i]=a[i*4+3]>127||x*x+y*y<.43*.43?1:0}
  const dt=v=>{const D=new Float32Array(N*N).fill(1e6);for(let i=0;i<N*N;i++)if(I[i]==v)D[i]=0;const A=1,B=1.414;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=y*N+x;let m=D[o];if(x)m=Math.min(m,D[o-1]+A);if(y){m=Math.min(m,D[o-N]+A);if(x)m=Math.min(m,D[o-N-1]+B);if(x<N-1)m=Math.min(m,D[o-N+1]+B)}D[o]=m}for(let y=N-1;y>=0;y--)for(let x=N-1;x>=0;x--){const o=y*N+x;let m=D[o];if(x<N-1)m=Math.min(m,D[o+1]+A);if(y<N-1){m=Math.min(m,D[o+N]+A);if(x)m=Math.min(m,D[o+N-1]+B);if(x<N-1)m=Math.min(m,D[o+N+1]+B)}D[o]=m}return D};
  const o=dt(0),n=dt(1);SD=new Float32Array(N*N);for(let i=0;i<N*N;i++)SD[i]=(o[i]>0?o[i]:-n[i])/(N/2)}
const sd=(u,v)=>{const x=((u+1)/2*N)|0,y=((v+1)/2*N)|0;return x<0||y<0||x>=N||y>=N?-1:SD[y*N+x]};
export const RC=[K.brun2,K.brun,K.claude,K.claude,K.clair,K.clair2].map(x=>x),RG=['#4d4a75','#6f6b99','#9a97bf','#b4b2d2','#d3d2e8','#f0effa'].map(C),RP=['#2b1440','#42205f','#5c2f80','#6f3b95','#8d55b3','#b27fd0'].map(C);
// corps : allume = part des rayons allumés (0..1, dans l'ordre des aiguilles)
export function soleil(b,cx,cy,R,o={}){const sx=o.sx||1,sy=o.sy||1,rot=o.rot||0,t=o.t||0,pu=o.pouls??.05,tw=o.vrille||0,al=o.allume??1,M=R*1.22;
  for(let y=Math.max(0,Math.floor(cy-M*sy));y<Math.min(b.h,cy+M*sy);y++)for(let x=Math.max(0,Math.floor(cx-M*sx));x<Math.min(b.w,cx+M*sx);x++){
    let u=(x+.5-cx)/(R*sx),v=(y+.5-cy)/(R*sy);const r=Math.hypot(u,v);if(r>1.2)continue;const a=Math.atan2(v,u),q=r>.4?(r-.4):0,r2=r/(1+q*pu*2.2*Math.sin(a*3+t*5)+q*pu*Math.sin(a*7-t*8)),a2=a-rot-tw*q-q*pu*.9*Math.sin(t*4+a*2);
    const U=Math.cos(a2)*r2,V=Math.sin(a2)*r2,s=sd(U,V);if(s<=0)continue;
    const e=.02,gx=sd(U+e,V)-sd(U-e,V),gy=sd(U,V+e)-sd(U,V-e),bord=cl(1-s/.075);let w=.60-.16*v-.06*u-bord*(gx*(-.5)+gy*(-.86))/(2*e)*-.34;if(r<.43)w+=.1*(1-r/.43)-.02;
    const ang=((Math.atan2(V,U)/(2*Math.PI)+1.25)%1);const on=ang<al||al>=1;b.d[y*b.w+x]=ramp(o.pal||(on?RC:RG),w,x,y,.7)}}
const arc=(b,x,y,rx,ry,a0,a1,ep,c)=>{let p=null;for(let i=0;i<=10;i++){const a=a0+(a1-a0)*i/10,q=[x+Math.cos(a)*rx,y+Math.sin(a)*ry];if(p)b.caps(p[0],p[1],q[0],q[1],ep,ep,c);p=q}};
// ---- visage du boss, en unités de rayon
function visage(b,o,R){const oe=o.oeil||'colere',bo=o.bouche||'dents',[gx,gy]=o.regard||[0,0],I=K.encre,ep=Math.max(.022,.6/R),pi=Math.PI;
  for(const s of[-1,1]){b.push().tr(s*.185,-.07);
    if(oe=='ko'){b.caps(-.08,-.08,.08,.08,ep*1.5,ep*1.5,I);b.caps(-.08,.08,.08,-.08,ep*1.5,ep*1.5,I)}
    else if(oe=='dodo')arc(b,0,-.01,.1,.06,.1*pi,.9*pi,ep*1.4,I);
    else if(oe=='joie')arc(b,0,.05,.1,.11,1.1*pi,1.9*pi,ep*1.6,I);
    else{const h=oe=='surpris'?.17:oe=='ruse'?.09:.135;b.ell(0,0,.125,h+.02,I);b.ell(0,0,.105,h,K.blanc);const pr=oe=='surpris'?.045:.06;b.ell(gx*.045-(oe=='colere'?s*.02:0),gy*.05+(oe=='colere'?.02:0),pr,Math.min(h*.85,pr*1.35),I);b.ell(gx*.045-.02,gy*.05-.03,.02,.02,K.blanc);
      if(oe=='colere'||oe=='ruse')b.poly([[s*.17,-.21],[-s*.16,-.06],[-s*.13,-.02+.01],[s*.17,-.11]],I)
      else b.poly([[-s*.1,-.26],[s*.13,-.22],[s*.13,-.18],[-s*.1,-.215]],I)}b.pop()}
  b.push().tr(0,.19);
  if(bo=='dents'||bo=='crie'){const w=bo=='crie'?.23:.27,h=bo=='crie'?.2:.095;b.ell(0,h*.35,w+.025,h+.03,I);b.ell(0,h*.35,w,h,C('#8e1f3d'));if(bo=='crie')b.ell(0,h*.95,w*.6,h*.45,K.rose3,1);
    const n=5;for(let i=0;i<n;i++){const x=-w+.03+(i+.5)*(2*w-.06)/n,q=(w-.03)/n,k=Math.sqrt(Math.max(0,1-(x/w)**2));b.poly([[x-q,h*.35-h*k*.98],[x+q,h*.35-h*k*.98],[x,h*.35-h*k*.98+(bo=='crie'?.12:.1)]],K.blanc);if(bo=='dents')b.poly([[x-q*.2,h*.35+h*k*.98],[x+q*1.8,h*.35+h*k*.9],[x+q*.8,h*.35+h*k-.08]],K.blanc)}}
  else if(bo=='souffle'){b.ell(0,.02,.105,.1,I);b.ell(0,.02,.07,.065,C('#8e1f3d'));for(const s of[-1,1])b.ell(s*.27,0,.07,.06,K.clair2)}
  else if(bo=='sourire'){arc(b,.03,-.06,.2,.13,.12*pi,.92*pi,ep*1.5,I);b.caps(.21,-.04,.25,-.07,ep*1.2,ep,I)}
  else if(bo=='ko'){let p=null;for(let i=0;i<=8;i++){const q=[-.18+i*.045,Math.sin(i*1.6)*.035+.03];if(p)b.caps(...p,...q,ep*1.4,ep*1.4,I);p=q}b.ell(.12,.09,.05,.07,K.rose3)}
  else if(bo=='rond'){b.ell(0,.02,.06,.075,I)}
  else arc(b,0,.09,.09,.06,1.15*pi,1.85*pi,ep*1.3,I);
  b.pop()}
function cornes(b){for(const s of[-1,1]){let p=[s*.36,-.42],r=.115;const P=[[.52,-.56],[.64,-.72],[.68,-.9],[.62,-1.08]];P.forEach(([x,y],i)=>{const q=[s*x,y],r2=.115-.026*(i+1);b.caps(...p,...q,r,r2,(u,v)=>u*s*.4+v>.15?C('#cba36e'):v<-.35?K.blanc:K.ivoire);p=q;r=r2});
   b.ell(s*.35,-.4,.135,.1,(u,v)=>v<-.2?K.jaune:v>.35?K.or3:K.or)}
  for(let i=0;i<=8;i++){const a=-Math.PI/2+(i/8-.5)*1.25;b.ell(Math.cos(a)*.46,Math.sin(a)*.46+.04,.075,.07,(u,v)=>v<-.3?K.jaune:v>.4?K.or3:K.or)}b.ell(0,-.43,.1,.1,K.or3);b.ell(0,-.44,.08,.08,(u,v)=>u+v<-.5?K.blanc:u+v<.4?K.rose:K.rose2)}
// ---- gant : poses poing, ouvert, pince, pointe, bravo
export function gant(R,pose='poing',rot=0,fx=1,pal){const n=Math.ceil(R*1.5)|1,b=new Buf(n*2,n*2);b.tr(n,n).rot(rot).sc(R*fx,R);const A=K.indigo3,M=K.indigo,D=K.indigo2,om=(u,v)=>v<-.45?A:v>.4?D:M;
  const doigt=(x1,y1,x2,y2,r=.17)=>{b.caps(x1,y1,x2,y2,r+.035,r*.92+.035,K.encre);b.caps(x1,y1,x2,y2,r,r*.92,om)};
  // manchette
  b.poly([[-.42,.5],[.42,.5],[.56,1.02],[-.56,1.02]],K.or);b.poly([[-.42,.5],[.42,.5],[.45,.62],[-.45,.62]],K.jaune);b.poly([[-.54,.92],[.54,.92],[.56,1.02],[-.56,1.02]],K.or3);for(const x of[-.3,0,.3])b.ell(x,.77,.07,.07,K.rose);
  if(pose=='poing'){b.ell(0,.05,.62,.58,om);for(let i=0;i<4;i++)doigt(-.44+i*.295,-.3,-.44+i*.295,-.08,.155);doigt(-.42,.3,.1,.27,.15)}
  else if(pose=='ouvert'){b.ell(0,.12,.48,.46,om);[[-.36,-.12,-.55,-.62],[-.13,-.25,-.18,-.85],[.12,-.25,.2,-.85],[.35,-.12,.55,-.6]].forEach(q=>doigt(...q,.135));doigt(-.38,.28,-.78,.02,.14);b.ell(0,.15,.4,.36,M)}
  else if(pose=='pointe'){b.ell(0,.1,.52,.48,om);doigt(-.28,-.2,-.3,-.98,.15);for(let i=1;i<4;i++)doigt(-.3+i*.27,-.22,-.3+i*.27,.02,.14);doigt(-.42,.3,.05,.2,.14)}
  else if(pose=='pince'){b.ell(.05,.12,.5,.46,om);doigt(-.25,-.12,-.66,-.36,.15);doigt(-.38,.2,-.74,-.1,.14);for(let i=1;i<4;i++)doigt(-.2+i*.24,-.22,-.12+i*.26,-.66+i*.06,.13)}
  b.m=[1,0,0,1,0,0];b.contour(K.encre);b.n=n;return b}
const gants=new Map();const gantC=(R,p,r,fx)=>{r=Math.round(r*8)/8;const k=[R,p,r,fx].join();if(!gants.has(k)){if(gants.size>400)gants.clear();gants.set(k,gant(R,p,r,fx))}return gants.get(k)};
// ---- boss entier. x,y = centre du corps. mains en unités de rayon.
const TB=new Map();const tamp=(k,w,h)=>{const q=k+w+'x'+h;if(!TB.has(q))TB.set(q,new Buf(w,h));return TB.get(q).vide()};
export function boss(F,o){const R=o.R,t=o.t||0,sx=o.sx||1,sy=o.sy||1,rot=o.rot||0,n=Math.ceil(R*1.55)+3,x=Math.round(o.x),y=Math.round(o.y),op={al:o.al,eclair:o.eclair,teinte:o.teinte};
  if(o.cape!==false){const b=tamp('cape',n*2,n*2);b.tr(n,n).sc(R*sx,R*sy).rot(rot*.5);const w=(i)=>Math.sin(t*5+i*1.3)*.05,G=o.vent||0,P=[[-.45,-.62],[-.8,-.72],[-.86,-.2]],bas=[];for(let i=0;i<=8;i++){const u=-1.12+i*.28;bas.push([u+w(i)+G*.3,(i%2?1.02:1.2)+w(i+3)*.8])}
    b.poly([...P,...bas,[.86,-.2],[.8,-.72],[.45,-.62]],K.prune);for(let i=1;i<8;i+=2){const q=bas[i];b.poly([[q[0]*.5,-.3],[q[0]*.62,-.3],[bas[i+1][0],bas[i+1][1]],[q[0],q[1]]],i%4==1?K.prune2:K.prune3,1)}
    b.poly([[-.45,-.62],[-.8,-.72],[-.82,-.6],[-.45,-.5]],K.or,1);b.poly([[.45,-.62],[.8,-.72],[.82,-.6],[.45,-.5]],K.or,1);b.m=[1,0,0,1,0,0];b.contour(K.encre);F.colle(b,x-n,y-n,op)}
  const pieds=o.pieds;if(pieds){for(const s of[-1,1]){const b=tamp('pied',Math.ceil(R*.9)+4,Math.ceil(R*.6)+4);b.tr(b.w/2,b.h-2).sc(R*(s<0?-1:1),R);b.poly([[-.17,-.42],[.15,-.42],[.17,-.2],[-.17,-.2]],K.or);b.ell(.07,-.13,.29,.16,(u,v)=>v<-.4?K.indigo3:v>.35?K.indigo2:K.indigo);b.rect(-.5,-.045,1,.05,K.encre,1);b.m=[1,0,0,1,0,0];b.contour(K.encre);const[dx,dy]=pieds[s<0?0:1]||[0,0];F.colle(b,x+s*R*.36+dx*R-b.w/2,(o.sol??y+R)-b.h+1+dy*R,op)}}
  const b=tamp('corps',n*2,n*2);soleil(b,n,n,R,{sx,sy,rot,t,pouls:o.pouls,vrille:o.vrille,allume:o.allume,pal:o.pal});b.contour(o.ct||K.brun2);b.contour(K.encre);
  if(o.visage!==false){b.tr(n,n).sc(R*sx,R*sy).rot(rot+(o.tete||0));if(o.cornes!==false){const h=tamp('cornes',n*2,n*2);h.m=b.m.slice();cornes(h);h.m=[1,0,0,1,0,0];h.contour(K.encre);b.colle(h,0,0)}visage(b,o,R)}b.m=[1,0,0,1,0,0];
  const m=o.mains||[],mm=avant=>m.forEach(h=>{if(!h||!!h.derriere==avant)return;const g=gantC(Math.round(R*(h.g||.42)),h.pose||'poing',h.rot||0,h.fx??(h.x<0?1:-1));F.colle(g,x+h.x*R-g.n,y+h.y*R-g.n,op)});
  mm(false);F.colle(b,x-n,y-n,op);mm(true)}
// ---- le héros : une ampoule à cape. x = milieu, y = semelles, s = hauteur
export function heros(F,o){const s=o.s||36,t=o.t||0,n=Math.ceil(s*1.6)+6,L=o.lum??1,op={al:o.al,eclair:o.eclair,teinte:o.teinte,fx:o.fx,bas:o.bas},x=Math.round(o.x),y=Math.round(o.y),sx=o.sx||1,sy=o.sy||1,q=o.pas||0,mar=o.marche?1:0,I=K.encre;
  const b=tamp('heros',n*2,n+14);const base=()=>b.tr(n,n).sc(s*sx,s*sy).rot(o.rot||0);const g=o.vent??.35;
  const lg=(p)=>mar?Math.sin(q*Math.PI*2+p)*.13:0,lv=(p)=>mar?Math.max(0,Math.cos(q*Math.PI*2+p))*.07:0,ec=o.ecart||0;
  // cape derrière
  base();const w=i=>Math.sin(t*9-i*1.4)*.035*(1+Math.abs(g));const c0=[-.13,-.43],c1=[.13,-.43];const cp=[];for(let i=0;i<=5;i++){const k=i/5;cp.push([-.13-.30*k*(.6+g)-g*k*k*.35+w(i*1.1),-.43+.36*k-Math.abs(g)*k*k*.12+w(i+2)*.8])}
  const bas=[[cp[5][0]+.12,cp[5][1]+.05+w(3)],[cp[5][0]+.23,cp[5][1]+.015+w(4)],[.05-g*.1,-.05+w(2)*.4]];
  b.poly([c0,...cp,...bas,c1],K.rose);b.poly([cp[2],cp[3],cp[4],cp[5],bas[0],[-.08-g*.12,-.2]],K.rose2,1);b.poly([cp[0],cp[1],cp[2],[cp[2][0]+.06,cp[2][1]+.02],[cp[1][0]+.06,cp[1][1]]],K.rose3,1);
  // jambes
  for(const e of[1,-1]){const fx=e*(.085+ec)+lg(e>0?0:Math.PI),fy=-.045-lv(e>0?0:Math.PI);b.caps(e*.075,-.18,fx,fy-.03,.047,.045,I);b.ell(fx+.03,fy,.085,.05,e>0?K.indigo:K.indigo2)}
  const bras=(e,h,av)=>{if(!h)return;const a=[e*.17,-.37];b.caps(a[0],a[1],h[0],h[1],.045,.045,K.indigo2);b.caps(a[0],a[1]-.012,h[0],h[1]-.012,.025,.025,K.indigo)},main=h=>{if(h){b.ell(h[0],h[1],.082,.08,I);b.ell(h[0],h[1],.062,.06,K.blanc)}};
  const mg=o.mg||[-.27,-.24],md=o.md||[.27,-.24];bras(-1,mg);
  // culot
  const met=(X,Y)=>{const p=b.inv(X,Y);const k=(p[0]+.15)/.3;return k<.25?K.blanc:k<.6?C('#cdd3ea'):C('#8f97c4')};b.inv=(X,Y)=>{const m=b.m,D=m[0]*m[3]-m[1]*m[2],u=X+.5-m[4],v=Y+.5-m[5];return[(m[3]*u-m[2]*v)/D,(-m[1]*u+m[0]*v)/D]};
  b.poly([[-.15,-.42],[.15,-.42],[.145,-.2],[.08,-.13],[-.08,-.13],[-.145,-.2]],met);for(const h of[-.335,-.265,-.2])b.caps(-.17,h+.012,.17,h-.012,s>60?.012:.35/s,s>60?.012:.35/s,C('#6a6fa3'),1);
  // verre
  const V=L>.5?[C('#e39a1e'),C('#f7bd2f'),K.or,C('#ffe35c'),C('#fff19a'),C('#fffbd9')]:[C('#5d5788'),C('#7b76a6'),C('#9a96c0'),C('#b5b2d4'),C('#cfcde6'),C('#efeefa')];
  b.poly([[-.24,-.53],[.24,-.53],[.155,-.4],[-.155,-.4]],V[2]);b.ell(0,-.68,.305,.3,(u,v,X,Y)=>ramp(V,.62-.32*v-.26*u-.32*Math.max(0,u*u+v*v-.45),X,Y,.8));
  b.poly([[.24,-.53],[.155,-.4],[.05,-.4],[.12,-.5]],V[1]);
  // écharpe
  b.caps(-.15,-.415,.15,-.405,.045,.045,K.rose);b.caps(-.14,-.43,.05,-.425,.018,.018,K.rose3);b.ell(.02,-.39,.055,.05,K.rose2);
  // reflet
  b.caps(-.2,-.79,-.13,-.88,.028,.03,K.blanc);b.ell(-.225,-.71,.022,.03,K.blanc);
  // visage
  const oe=o.oeil||'ok',[rx,ry]=o.regard||[.03,0],ty=-.655;for(const e of[-1,1]){const X=e*.115+rx,Y=ty+ry;
    if(oe=='joie'){arc(b,X,Y+.03,.055,.07,1.05*Math.PI,1.95*Math.PI,Math.max(.017,.6/s),I)}else if(oe=='ko'){const r=Math.max(.018,.6/s);b.caps(X-.045,Y-.05,X+.045,Y+.05,r,r,I);b.caps(X-.045,Y+.05,X+.045,Y-.05,r,r,I)}else if(oe=='ferme'){b.caps(X-.05,Y+.02,X+.05,Y+.02,Math.max(.016,.6/s),Math.max(.016,.6/s),I)}
    else{const h=oe=='peur'?.1:.085;if(oe=='peur'){b.ell(X,Y,.085,h+.02,I);b.ell(X,Y,.068,h,K.blanc);b.ell(X+.015,Y,.028,.035,I)}else{b.ell(X,Y,.052,h,I);b.ell(X-.012,Y-.035,.02,.026,K.blanc)}
      if(oe=='dur')b.poly([[X-e*.075,Y-.045],[X+e*.085,Y-.135],[X+e*.085,Y-.095],[X-e*.07,Y+.0]],I)}
    if(L>.5)b.ell(e*.195+rx*.7,ty+.105+ry,.042,.026,K.corail)}
  const bo=o.bouche||'sourire',mx=rx*1.1,my=ty+.115+ry,r=Math.max(.014,.5/s);
  if(bo=='sourire')arc(b,mx,my-.02,.055,.045,.1*Math.PI,.9*Math.PI,r,I);else if(bo=='grand'){b.poly([[mx-.08,my-.02],[mx+.08,my-.02],[mx+.05,my+.06],[mx-.05,my+.06]],I);b.ell(mx,my+.035,.035,.022,K.rose3)}else if(bo=='o')b.ell(mx,my+.01,.035,.045,I);else if(bo=='triste')arc(b,mx,my+.045,.055,.045,1.15*Math.PI,1.85*Math.PI,r,I);else if(bo=='serre'){b.rect(mx-.065,my-.01,.13,.055,I);b.rect(mx-.045,my+.004,.09,.026,K.blanc)}
  // bouclier derrière la main, crayon-épée
  if(o.crayon!=null&&md){b.push().tr(md[0],md[1]).rot(o.crayon);const cy=o.dore?K.or:K.turq,cy2=o.dore?K.or2:C('#1d8794'),cy3=o.dore?K.creme:C('#8fe3da');b.rect2=0;b.poly([[-.05,.17],[.05,.17],[.05,-.5],[-.05,-.5]],cy);b.poly([[.018,.17],[.05,.17],[.05,-.5],[.018,-.5]],cy2);b.poly([[-.05,.17],[-.022,.17],[-.022,-.5],[-.05,-.5]],cy3);b.poly([[-.055,.17],[.055,.17],[.055,.25],[-.055,.25]],K.rose3);b.poly([[-.055,.14],[.055,.14],[.055,.18],[-.055,.18]],K.gris);b.poly([[-.05,-.5],[.05,-.5],[0,-.66]],C('#ffe0b0'));b.poly([[-.018,-.605],[.018,-.605],[0,-.66]],I);b.pop()}
  bras(1,md);main(mg);main(md);
  if(o.casque){b.poly([[-.2,-.9],[.2,-.9],[.24,-1.0],[.12,-.95],[0,-1.06],[-.12,-.95],[-.24,-1.0]],K.or);b.poly([[-.2,-.9],[.2,-.9],[.205,-.925],[-.205,-.925]],K.or3);b.ell(0,-.95,.03,.03,K.rose)}
  if(o.bouclier!=null){const[bx,by]=o.bp||[.36,-.33],e=o.bouclier;b.push().tr(bx,by).sc(e,e);const f=(k)=>[[-.2*k,-.25*k],[0,-.3*k],[.2*k,-.25*k],[.2*k,.04*k],[.12*k,.2*k],[0,.3*k],[-.12*k,.2*k],[-.2*k,.04*k]];b.poly(f(1.14),I);b.poly(f(1),K.blanc);b.poly(f(.8),K.turq);b.poly([[0,-.24],[.16,-.2],[.16,.03],[.096,.16],[0,.24]],C('#1d8794'));b.poly([[-.03,-.14],[.03,-.14],[.03,.14],[-.03,.14]],K.creme);b.poly([[-.1,-.05],[.1,-.05],[.1,.01],[-.1,.01]],K.creme);b.pop()}
  b.m=[1,0,0,1,0,0];b.contour(I);if(o.lisere)b.contour(o.lisere);
  if(o.fx)F.colle(b,x-(b.w-n),y-n,op);else F.colle(b,x-n,y-n,op)}
// ---- abonnés : petits bonshommes 9 × 13
const TETE=['..hhhhh..','.hhhhhhh.','.hssssshh','.hskssks.','..ssssss.','...sss...'],JAMBE=[['..ppppp..','..pp.pp..','..bb.bb..'],['..ppppp..','.pp...pp.','.bb...bb.'],['..ppppp..','...ppp...','...bbb...']],TORSE=['.ccccccc.','scccccccs','s.ccccc.s','..ccccc..'],LEVE=['sccccccc s'.replace(' ',''),'.ccccccc.','..ccccc..','..ccccc..'];
const PEAU=['#ffd9b0','#f0b27e','#b97750','#7d4a3c'].map(C),CHEV=['#3d2646','#7b4024','#f2c14e','#2c1f45','#a83c5c','#e8e2f0'].map(C),HAB=['#2fb5b5','#ec3f73','#4657b8','#3fae6a','#ffd23f','#a354b5','#ff8f8a','#ffffff'].map(C);
export const AB=[];
export function prepareAbonnes(){for(let v=0;v<24;v++){const P={h:CHEV[(v*5+1)%6],s:PEAU[(v*3)%4],k:K.encre,c:HAB[v%8],p:[K.nuit,K.indigo2,K.brun2][v%3],b:K.encre},L=[];for(let j=0;j<3;j++)L.push(carte([...TETE,...TORSE,...JAMBE[j]],P,K.encre));const T2=[...TETE];T2[3]='s'+T2[3].slice(1,8)+'s';T2[4]='s.ssssss.'.slice(0,8)+'s';for(let j=0;j<2;j++)L.push(carte([...T2,...LEVE,...JAMBE[j]],P,K.encre));AB.push(L)}}
// f : 0 debout, 1-2 marche, 3-4 bras levés ; x milieu, y semelles
export const abonne=(F,v,f,x,y,o={})=>{const s=AB[((v%24)+24)%24][f];F.colle(s,x-5,y-s.h+1,o)};
// ---- papiers
export const PAP=[];
export function preparePapiers(){for(let v=0;v<4;v++){const L=[];for(let r=0;r<16;r++){const b=new Buf(23,23);b.tr(11.5,11.5).rot(r/16*Math.PI*2);b.poly([[-5.5,-7],[5.5,-7],[5.5,7],[-5.5,7]],K.blanc);b.poly([[-5.5,5.4],[5.5,5.4],[5.5,7],[-5.5,7]],C('#d6d0ea'));b.poly([[-3.8,-5.4],[-.6,-5.4],[-.6,-2.2],[-3.8,-2.2]],[K.turq,K.rose,K.indigo3,K.vert][v]);const li=(y,a,z)=>b.poly([[a,y],[z,y],[z,y+1],[a,y+1]],K.gris2);li(-5,.8,4);li(-3,.8,3);li(-.6,-3.8,4);li(1.4,-3.8,4);li(3.4,-3.8,1.5);b.m=[1,0,0,1,0,0];b.contour(K.encre);L.push(b)}PAP.push(L)}}
export const papier=(F,v,rot,x,y,o={})=>{const r=((Math.round(rot/(Math.PI*2)*16)%16)+16)%16;F.colle(PAP[v&3][r],x-11,y-11,o)};
// ---- objets
export function piece(R,fl=1){const n=R+3,b=new Buf(n*2,n*2);b.tr(n,n);const w=Math.max(.14,Math.abs(fl));b.ell(0,0,R*w,R,K.or3);b.ell(-.8*w,0,R*w-1.2,R-1.2,(u,v)=>u*.7+v<-.75?K.creme:u*.7+v>.8?K.or2:K.or);if(w>.4){b.ell(0,0,(R-4)*w,R-4,K.or2);b.ell(.8,.8,(R-5)*w,R-5,K.jaune)}b.m=[1,0,0,1,0,0];b.contour(K.encre);b.n=n;return b}
export function coffre(L,ouv){const h=Math.round(L*.92),b=new Buf(L+16,h+34);const x0=8,y0=34,w=L,hb=Math.round(L*.42),yb=y0+h-hb-2;const bois=(X,Y)=>{const q=(Y-yb)%9;return q==8?K.bois2:q==0?K.bois3:((X*7+Y*3)%23==0?K.bois2:K.bois)};
  if(ouv>0){const hh=Math.round(L*.44*ouv);b.rect(x0+3,yb-hh,w-6,hh+4,K.bois2);b.rect(x0+7,yb-hh+4,w-14,Math.max(0,hh-2),K.encre);b.rect(x0+7,yb-hh+4,w-14,Math.max(0,hh-2),(X,Y)=>(Y-yb)%8==0?K.nuit:0);for(const u of[.18,.82])b.rect(x0+w*u-3,yb-hh,7,hh+2,K.or2);b.rect(x0+3,yb-hh,w-6,3,K.or);b.rect(x0+4,yb-4,w-8,8,K.encre)}
  else{b.ell(x0+w/2,yb+1,w/2,L*.3,(u,v,X,Y)=>v>.05?0:v<-.75?K.bois3:bois(X,Y));for(const u of[.2,.8])b.rect(x0+w*u-3,yb-L*.24,7,L*.26,K.or);}
  b.rect(x0,yb,w,hb,bois);b.rect(x0,yb,w,4,K.or);b.rect(x0,yb+4,w,1,K.or3);b.rect(x0,yb+hb-4,w,4,K.or2);for(const u of[.18,.82])b.rect(x0+w*u-3,yb,7,hb,(X)=>(X-x0-w*u)|0>1?K.or2:K.or);b.rect(x0,yb,3,hb,K.or);b.rect(x0+w-3,yb,3,hb,K.or2);
  b.rect(x0+w/2-7,yb-(ouv>0?0:3),14,16,K.or2);b.rect(x0+w/2-6,yb-(ouv>0?0:3),12,14,K.or);b.rect(x0+w/2-2,yb+4,4,6,K.encre);b.contour(K.encre);b.n=(L+16)/2;return b}
