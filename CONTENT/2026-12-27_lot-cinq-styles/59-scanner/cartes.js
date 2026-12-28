// Cartes d'absorption : chaque canevas décrit la matière traversée (rouge = organique, vert = papier, bleu = métal). 1.0 = 2 unités d'épaisseur.
import * as THREE from 'three';
export const U=260; // pixels par unité
const v=x=>Math.round(Math.min(1,Math.max(0,x))*255);
export const M=(o,p=0,m=0)=>`rgb(${v(o)},${v(p)},${v(m)})`;
export const police=(px,f='Affiche')=>`700 ${px}px ${f}`;
export function toile(w,h,des,u=U){const c=document.createElement('canvas');c.width=Math.round(w*u);c.height=Math.round(h*u);const g=c.getContext('2d');g.scale(u/100,u/100);des(g,w*100,h*100,c);return c}
export function tex(c,srgb=false){const t=new THREE.CanvasTexture(c);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t}
export const carte=(w,h,des)=>{const c=toile(w,h,(g,W,H)=>{g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';g.lineCap='round';g.lineJoin='round';des(g,W,H)});return{t:tex(c),w,h}};
export const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const plein=(g,c)=>{g.fillStyle=c;g.fill()},trait=(g,c,l)=>{g.strokeStyle=c;g.lineWidth=l;g.stroke()};
const rond=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7)};
const anneau=(g,x,y,r,l,c)=>{rond(g,x,y,r);trait(g,c,l)};
let s=7;const al=()=>((s=(s*16807)%2147483647)-1)/2147483646;
export function engrenage(g,x,y,r,n,c,rot=0,rayons=5,trou=.2){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=Math.PI/n;const h=r*1.14;g.lineTo(Math.cos(a-d*.95)*r,Math.sin(a-d*.95)*r);g.lineTo(Math.cos(a-d*.45)*h,Math.sin(a-d*.45)*h);g.lineTo(Math.cos(a+d*.2)*h,Math.sin(a+d*.2)*h);g.lineTo(Math.cos(a+d*.6)*r,Math.sin(a+d*.6)*r)}g.closePath();
  for(let i=0;i<rayons;i++){const a0=(i+.14)/rayons*Math.PI*2,a1=(i+.86)/rayons*Math.PI*2;g.moveTo(Math.cos(a0)*r*.78,Math.sin(a0)*r*.78);g.arc(0,0,r*.78,a0,a1);g.arc(0,0,r*.34,a1,a0,true);g.closePath()}
  g.moveTo(r*trou*.5,0);g.arc(0,0,r*trou*.5,0,7);g.fillStyle=c;g.fill('evenodd');g.restore()}
const vis=(g,x,y,r)=>{rond(g,x,y,r);plein(g,M(0,0,.45));g.save();g.translate(x,y);g.rotate(al()*3);g.strokeStyle=M(0,0,.35);g.lineWidth=r*.4;g.beginPath();g.moveTo(-r*.7,0);g.lineTo(r*.7,0);g.moveTo(0,-r*.7);g.lineTo(0,r*.7);g.stroke();g.restore()};

export const telephone=()=>carte(2.2,1.14,(g,W,H)=>{
  rr(g,5,5,W-10,H-10,17);plein(g,M(.05,.10,0));rr(g,7,7,W-14,H-14,15);trait(g,M(0,0,.55),4.5);rr(g,13,13,W-26,H-26,10);trait(g,M(0,.12,.12),1);
  // batterie
  rr(g,52,18,128,H-36,5);plein(g,M(.13,.03,.05));rr(g,52,18,128,H-36,5);trait(g,M(.1,0,.18),1.4);for(const x of[60,172]){g.beginPath();g.moveTo(x,20);g.lineTo(x,H-20);trait(g,M(.05,0,.1),1.2)}
  // bobine de charge
  for(let i=0;i<9;i++)anneau(g,116,H/2,15+i*3.1,1.1,M(0,0,.10));
  // carte mère
  g.beginPath();g.moveTo(16,16);g.lineTo(49,16);g.lineTo(49,H-16);g.lineTo(16,H-16);g.closePath();plein(g,M(.05,.05,.10));
  for(let i=0;i<30;i++){const w=2+al()*8,h=2+al()*8;g.fillStyle=M(0,.05*al(),.12+al()*.3);g.fillRect(18+al()*(29-w),62+al()*(H-82-h),w,h)}
  for(let i=0;i<16;i++){const y=60+i*2.1;g.beginPath();g.moveTo(17,y);g.lineTo(26+al()*10,y);g.lineTo(30+al()*17,y+3);trait(g,M(0,0,.14),.55)}
  // appareil photo
  for(const[x,y,r]of[[27,28,10],[42,46,8.5]]){rond(g,x,y,r);plein(g,M(0,.05,.25));anneau(g,x,y,r,2,M(0,0,.5));anneau(g,x,y,r*.66,1.1,M(0,0,.35));anneau(g,x,y,r*.36,1.6,M(0,0,.4))}
  // vibreur, haut-parleur, prise
  rr(g,185,20,17,26,4);plein(g,M(0,0,.32));for(let i=0;i<6;i++){g.beginPath();g.moveTo(186,23+i*4);g.lineTo(201,23+i*4);trait(g,M(0,0,.25),1)}rr(g,185,H-46,17,26,4);plein(g,M(.05,0,.18));for(let i=0;i<4;i++)for(let j=0;j<6;j++){rond(g,188+i*3.7,H-43+j*4,1);plein(g,M(0,0,.4))}
  rr(g,199,H/2-9,13,18,4);trait(g,M(0,0,.5),2);for(const[x,y]of[[12.5,12.5],[W-12.5,12.5],[12.5,H-12.5],[W-12.5,H-12.5]])vis(g,x,y,2.6)});

const cle=(g,x,y,a,L,n)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.arc(20,0,19,.25,Math.PI*2-.25);const dents=[0,5,2,8,4,9,3,7,1];g.lineTo(L,-6.5);g.lineTo(L+6,0);g.lineTo(L,6.5);for(let i=0;i<dents.length;i++){const X=L-6-i*(L-62)/dents.length;g.lineTo(X,6.5-(n?dents[i]*.75:dents[(i*5+2)%9]*.75));g.lineTo(X-4.5,6.5-dents[(i+n)%9]*.75)}g.lineTo(44,6.5);g.closePath();g.moveTo(17,0);g.arc(10.5,0,6.5,0,7);g.fillStyle=M(0,.02,.42);g.fill('evenodd');g.beginPath();g.moveTo(42,-1.6);g.lineTo(L-2,-1.6);trait(g,M(0,0,.28),2.2);anneau(g,22,0,14.5,1,M(0,0,.2));g.restore()};
export const cles=()=>carte(2.3,1.72,(g,W,H)=>{
  anneau(g,46,50,31,3.6,M(0,0,.62));anneau(g,46,50,27,1.6,M(0,0,.4));
  cle(g,58,66,1.12,104,0);cle(g,32,72,1.86,88,3);
  // porte-étiquette
  g.save();g.translate(72,30);g.rotate(0);g.beginPath();g.moveTo(16,0);g.lineTo(150,0);g.arcTo(155,0,155,5,6);g.lineTo(155,57);g.arcTo(155,62,149,62,6);g.lineTo(16,62);g.lineTo(0,47);g.lineTo(0,15);g.closePath();plein(g,M(.04,.34,0));trait(g,M(.0,.3,0),2.4);g.beginPath();g.roundRect(17,6,131,50,3);trait(g,M(0,.16,0),1);anneau(g,8,31,5,2.6,M(0,0,.5));g.restore();
  anneau(g,74,58,9,2,M(0,0,.45))});

export const banque=()=>carte(2.3,1.46,(g,W,H)=>{
  rr(g,5,5,W-10,H-10,12);plein(g,M(.03,.0,.30));rr(g,5,5,W-10,H-10,12);trait(g,M(0,0,.4),2.4);
  for(let i=0;i<5;i++){rr(g,12+i*2.6,12+i*2.6,W-24-i*5.2,H-24-i*5.2,9);trait(g,M(0,0,.13),.9)}
  // puce
  rr(g,30,24,36,29,5);plein(g,M(0,0,.42));rr(g,30,24,36,29,5);trait(g,M(0,0,.4),1.5);g.beginPath();g.moveTo(30,34);g.lineTo(43,34);g.lineTo(43,43);g.lineTo(30,43);g.moveTo(66,34);g.lineTo(53,34);g.lineTo(53,43);g.lineTo(66,43);g.moveTo(48,24);g.lineTo(48,34);g.moveTo(48,43);g.lineTo(48,53);trait(g,M(0,0,.42),1.4);rr(g,43,34,10,9,2);plein(g,M(0,0,.3));
  // sans contact
  for(let i=0;i<4;i++){g.beginPath();g.arc(74,38.5,7+i*5,-.75,.75);trait(g,M(0,0,.42),2.2)}
  rr(g,176,24,34,26,4);plein(g,M(0,.05,.16));trait(g,M(0,0,.25),1.2);for(let i=1;i<6;i++){g.beginPath();g.moveTo(176+i*5.7,25);g.lineTo(176+i*5.7,49);trait(g,M(0,.05,.16),1)}});

export const etiquette=()=>carte(2.3,1.0,(g,W,H)=>{
  g.beginPath();g.moveTo(34,8);g.lineTo(W-18,8);g.arcTo(W-8,8,W-8,18,10);g.lineTo(W-8,H-18);g.arcTo(W-8,H-8,W-18,H-8,10);g.lineTo(34,H-8);g.lineTo(8,H-30);g.lineTo(8,30);g.closePath();plein(g,M(.04,.26,0));trait(g,M(.04,.3,0),3);
  g.setLineDash([4,3.4]);g.beginPath();g.roundRect(38,15,W-54,H-30,5);trait(g,M(.05,.22,0),1.3);g.setLineDash([]);
  anneau(g,24,H/2,8,4,M(0,0,.6));anneau(g,24,H/2,4.6,1,M(0,0,.4));
  for(let i=0;i<30;i++){g.fillStyle=M(0,.0,.16);g.fillRect(44+i*5.4,H-23,1+al()*2.6,6)}});

export const montre=(d=1.9)=>carte(2.95,d,(g,W,H)=>{const x=W/2,y=H/2,R=H/2-9;
  for(const s of[-1,1]){g.save();g.translate(x,y);g.scale(s,1);g.beginPath();g.moveTo(R-6,-38);g.bezierCurveTo(R+25,-34,R+40,-27,W/2-12,-24);g.arcTo(W/2-3,-24,W/2-3,-14,9);g.lineTo(W/2-3,14);g.arcTo(W/2-3,24,W/2-12,24,9);g.bezierCurveTo(R+34,27,R+22,34,R-6,38);g.closePath();plein(g,M(.2,.04,0));trait(g,M(.16,.08,0),2);g.setLineDash([3.4,2.8]);g.beginPath();g.moveTo(R+6,-29);g.bezierCurveTo(R+26,-26,R+40,-20,W/2-9,-18);g.moveTo(R+6,29);g.bezierCurveTo(R+26,26,R+40,20,W/2-9,18);trait(g,M(.1,.2,0),1.2);g.setLineDash([]);
    if(s>0)for(let i=0;i<5;i++){g.save();g.globalCompositeOperation='source-over';rond(g,R+42+i*11,0,2.7);plein(g,M(0,.02,0));g.restore()}else{rr(g,W/2-22,-29,19,58,4);trait(g,M(0,0,.6),4);g.beginPath();g.moveTo(W/2-22,0);g.lineTo(W/2-2,0);trait(g,M(0,0,.55),3)}g.restore()}
  rond(g,x,y,R);plein(g,M(.02,.02,.13));anneau(g,x,y,R,7,M(0,0,.5));anneau(g,x,y,R-7,1.6,M(0,0,.35));rr(g,x-6,y-R-9,12,9,2);plein(g,M(0,0,.6));
  engrenage(g,x-24,y-24,27,26,M(0,0,.15),.1,5);engrenage(g,x+22,y-32,19,20,M(0,0,.17),.3,4);engrenage(g,x+30,y+10,24,24,M(0,0,.14),.2,6);engrenage(g,x-14,y+30,21,20,M(0,0,.15),.5,5);engrenage(g,x+8,y+47,12,14,M(0,0,.2),.1,3);
  g.beginPath();for(let a=0;a<30;a+=.1){const r=1.5+a*.62;g.lineTo(x-34+Math.cos(a)*r,y+18+Math.sin(a)*r)}trait(g,M(0,0,.22),.9);
  for(let i=0;i<60;i++){const a=i/60*Math.PI*2,b=i%5?4:9;g.beginPath();g.moveTo(x+Math.cos(a)*(R-11),y+Math.sin(a)*(R-11));g.lineTo(x+Math.cos(a)*(R-11-b),y+Math.sin(a)*(R-11-b));trait(g,M(0,0,i%5?.25:.5),i%5?1:2.6)}
  for(const[a,b]of[[-24,-24],[22,-32],[30,10],[-14,30]])vis(g,x+a,y+b,3)});

export const piece=()=>carte(1.6,1.6,(g,W,H)=>{const x=W/2,R=W/2-7;rond(g,x,x,R);plein(g,M(0,.03,.2));anneau(g,x,x,R-1.5,5,M(0,0,.38));anneau(g,x,x,R-9,1.4,M(0,0,.35));for(let i=0;i<90;i++){const a=i/90*6.2832;g.beginPath();g.moveTo(x+Math.cos(a)*R,x+Math.sin(a)*R);g.lineTo(x+Math.cos(a)*(R-5),x+Math.sin(a)*(R-5));trait(g,M(0,0,.25),1)}for(let i=0;i<24;i++){const a=i/24*6.2832;rond(g,x+Math.cos(a)*(R-14.5),x+Math.sin(a)*(R-14.5),1.6);plein(g,M(0,0,.4))}});

export const enveloppe=()=>carte(4.0,1.36,(g,W,H)=>{rr(g,6,6,W-12,H-12,6);plein(g,M(0,.17,0));rr(g,6,6,W-12,H-12,6);trait(g,M(0,.25,0),2.4);
  rr(g,16,14,W-32,H-28,3);plein(g,M(0,.09,0));g.beginPath();g.moveTo(8,8);g.lineTo(W/2-8,H*.6);g.quadraticCurveTo(W/2,H*.66,W/2+8,H*.6);g.lineTo(W-8,8);trait(g,M(0,.16,0),2.6);g.beginPath();g.moveTo(8,H-8);g.lineTo(W*.36,H*.44);g.moveTo(W-8,H-8);g.lineTo(W*.64,H*.44);trait(g,M(0,.12,0),2.2);
  g.save();rr(g,W-62,16,42,34,2);plein(g,M(0,.12,0));g.setLineDash([2.5,2.5]);trait(g,M(0,.3,0),2);g.restore()});

export const parapluie=()=>carte(4.6,1.3,(g,W,H)=>{const y=H/2;
  // toile repliée
  for(let k=0;k<7;k++){const a=(k-3)/3;g.beginPath();g.moveTo(52,y+a*3);g.bezierCurveTo(140,y+a*16,230,y+a*44,318,y+a*38+Math.sin(k*2)*3);g.quadraticCurveTo(326,y+a*20,312,y+a*10);g.lineTo(300,y);g.closePath();plein(g,M(.075,.03,0));trait(g,M(.10,.05,0),1.3)}
  // baleines
  for(let k=0;k<8;k++){const a=(k-3.5)/3.5;g.beginPath();g.moveTo(58,y+a*2);g.bezierCurveTo(140,y+a*12,230,y+a*37,312,y+a*33);trait(g,M(0,0,.34),1.7);g.beginPath();g.moveTo(262,y+a*2.4);g.lineTo(196,y+a*26);trait(g,M(0,0,.3),1.4);rond(g,196,y+a*26,2);plein(g,M(0,0,.5));rond(g,313,y+a*33,2.6);plein(g,M(0,0,.5))}
  // mât creux
  g.beginPath();g.moveTo(20,y);g.lineTo(385,y);trait(g,M(0,0,.22),8);g.beginPath();g.moveTo(20,y-3.4);g.lineTo(385,y-3.4);g.moveTo(20,y+3.4);g.lineTo(385,y+3.4);trait(g,M(0,0,.35),1.3);
  g.beginPath();g.moveTo(8,y);g.lineTo(52,y);trait(g,M(0,0,.5),4);rr(g,48,y-8,16,16,3);plein(g,M(0,0,.5));rr(g,254,y-9,30,18,3);plein(g,M(0,0,.4));
  g.beginPath();for(let i=0;i<=90;i++){g.lineTo(290+i*.75,y+Math.sin(i*.7)*5.5)}trait(g,M(0,0,.28),1.1);
  // poignée
  g.beginPath();g.moveTo(372,y);g.lineTo(410,y);g.bezierCurveTo(452,y,452,y+48,414,y+46);trait(g,M(.32,.05,0),17);trait(g,M(.16,0,0),8);for(let i=0;i<3;i++)anneau(g,372+i*4,y,0,0,M(0,0,.1));rr(g,364,y-10,9,20,2);plein(g,M(0,0,.5))});

// quincaillerie de la valise vue de face
export const valise=(W0,H0)=>carte(W0+.4,H0+.4,(g,W,H)=>{const x=20,y=20,w=W-40,h=H-40;
  rr(g,x+9,y+9,w-18,h-18,26);trait(g,M(.12,.05,0),3);rr(g,x+15,y+15,w-30,h-30,21);trait(g,M(0,0,.12),1.2);
  // dents de la fermeture
  const P=[],r=24,X=x+12,Y=y+12,A=w-24,B=h-24;const L=2*(A+B);for(let d=0;d<L;d+=4.4){let q=d,p;if(q<A)p=[X+q,Y,0];else if((q-=A)<B)p=[X+A,Y+q,1];else if((q-=B)<A)p=[X+A-q,Y+B,0];else p=[X,Y+B-(q-A),1];const cx=Math.min(Math.max(p[0],X+r),X+A-r),cy=Math.min(Math.max(p[1],Y+r),Y+B-r),dx=p[0]-cx,dy=p[1]-cy,n=Math.hypot(dx,dy);if(dx&&dy){p=[cx+dx/n*r,cy+dy/n*r,p[2],Math.atan2(dy,dx)]}P.push(p)}
  for(const p of P){g.save();g.translate(p[0],p[1]);g.rotate(p[3]??(p[2]?0:Math.PI/2));g.fillStyle=M(0,0,.42);g.fillRect(-3.2,-1,6.4,2);g.restore()}
  // pli de l'enveloppe
  g.beginPath();g.moveTo(x+14,y+10);g.lineTo(W/2-10,y+h*.56);g.quadraticCurveTo(W/2,y+h*.6,W/2+10,y+h*.56);g.lineTo(x+w-14,y+10);g.closePath();plein(g,M(.0,.022,0));trait(g,M(.0,.2,0),4);
  g.beginPath();g.moveTo(x+14,y+h-10);g.lineTo(x+w*.37,y+h*.45);g.moveTo(x+w-14,y+h-10);g.lineTo(x+w*.63,y+h*.45);trait(g,M(.02,.13,0),3);
  // coins renforcés, rivets
  for(const[a,b,c,d]of[[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]]){g.save();g.translate(a,b);g.scale(c,d);g.beginPath();g.moveTo(4,40);g.quadraticCurveTo(4,4,40,4);g.lineTo(40,13);g.quadraticCurveTo(13,13,13,40);g.closePath();plein(g,M(0,0,.28));for(const[u,v]of[[9,34],[13,13],[34,9]]){rond(g,u,v,2.4);plein(g,M(0,0,.6))}g.restore()}
  // tiges de la poignée
  for(const k of[-1,1]){g.beginPath();g.moveTo(W/2+k*48,y+6);g.lineTo(W/2+k*48,y+h-8);trait(g,M(0,0,.10),6);g.beginPath();g.moveTo(W/2+k*48-2.6,y+6);g.lineTo(W/2+k*48-2.6,y+h-8);g.moveTo(W/2+k*48+2.6,y+6);g.lineTo(W/2+k*48+2.6,y+h-8);trait(g,M(0,0,.16),1)}});
export const sceau=()=>carte(.9,.9,(g,W)=>{const x=W/2;rond(g,x,x,36);plein(g,M(0,.05,.16));anneau(g,x,x,36,4,M(0,0,.4));g.font=police(58);g.textAlign='center';g.textBaseline='middle';g.fillStyle=M(0,0,.45);g.fillText('@',x,x+1)});
export const roue=()=>carte(.62,.62,(g,W)=>{const x=W/2;rond(g,x,x,28);plein(g,M(.28,0,0));anneau(g,x,x,28,3,M(.2,.05,0));anneau(g,x,x,16,2.6,M(0,0,.5));for(let i=0;i<9;i++){const a=i/9*6.283;rond(g,x+Math.cos(a)*11.5,x+Math.sin(a)*11.5,2.8);plein(g,M(0,0,.5))}anneau(g,x,x,6.5,2.4,M(0,0,.55))});

// main : squelette articulé, redessiné à chaque image. p = 0 ouverte, 1 pince
const DOIGTS=[ // base x,y ; longueurs ; largeur ; angles ouvert / pince (0 = vers le bas, + = vers la droite)
 [118,300,[54,42],30,[-.95,-.45],[-.62,.30]],
 [150,322,[66,42,30],25,[-.22,-.14,-.06],[-.10,-.38,-.55]],
 [183,330,[72,48,32],26,[-.04,0,.02],[.10,-.26,-.55]],
 [215,322,[66,45,31],24,[.12,.12,.12],[.24,-.10,-.45]],
 [243,304,[50,33,25],21,[.32,.26,.22],[.42,.05,-.32]]];
const mm=(a,b,t)=>a+(b-a)*t;
export function dessineMain(g,p){const W=360,H=560;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);g.lineCap='round';g.lineJoin='round';
  const os=[],chairs=[];for(const[bx,by,L,w,a0,a1]of DOIGTS){let x=bx,y=by;const pts=[[x,y]];L.forEach((l,i)=>{const a=mm(a0[i],a1[i],p);x+=Math.sin(a)*l;y+=Math.cos(a)*l;pts.push([x,y])});os.push([pts,w]);chairs.push([pts,w])}
  const poignet=[180,176];
  const vals=[[1,.13],[.82,.165],[.62,.19],[.4,.205]];g.globalCompositeOperation='lighten';
  for(const[k,o]of vals){g.strokeStyle=g.fillStyle=M(o,o*.16,0);for(const[pts,w]of chairs){g.lineWidth=w*1.25*k;g.beginPath();pts.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}
    g.lineWidth=88*k;g.beginPath();g.moveTo(180,-60);g.bezierCurveTo(180,60,180,110,180,190);g.stroke();
    g.lineWidth=70*k;g.beginPath();for(const[bx,by]of DOIGTS){g.moveTo(...poignet);g.lineTo(mm(poignet[0],bx,.88),mm(poignet[1],by,.88))}g.stroke();
    g.lineWidth=46*k;g.beginPath();g.moveTo(130,232);g.lineTo(DOIGTS[0][0]+4,DOIGTS[0][1]);g.stroke()}
  g.globalCompositeOperation='lighter';
  const osl=(a,b,w0,w1,m=.2)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),ux=dx/n,uy=dy/n,q=(t,s)=>[a[0]+ux*n*t-uy*s,a[1]+uy*n*t+ux*s];g.beginPath();g.moveTo(...q(.03,-w0*.55));g.bezierCurveTo(...q(-.03,-w0*.2),...q(-.03,w0*.2),...q(.03,w0*.55));g.bezierCurveTo(...q(.22,w0*.5),...q(.3,w1*.3),...q(.5,w1*.3));g.bezierCurveTo(...q(.75,w1*.3),...q(.8,w1*.5),...q(.95,w1*.5));g.bezierCurveTo(...q(1.02,w1*.25),...q(1.02,-w1*.25),...q(.95,-w1*.5));g.bezierCurveTo(...q(.8,-w1*.5),...q(.75,-w1*.3),...q(.5,-w1*.3));g.bezierCurveTo(...q(.3,-w1*.3),...q(.22,-w0*.5),...q(.03,-w0*.55));g.closePath();plein(g,M(0,.02,m));trait(g,M(0,.03,m*1.2),2.2)};
  os.forEach(([pts,w],j)=>{const b=pts[0],c=[mm(180,b[0],.36),mm(196,b[1],j?.3:.22)];osl(c,[mm(c[0],b[0],.97),mm(c[1],b[1],.97)],w*.62,w*.72);for(let i=1;i<pts.length;i++){const s=pts[i-1],e=pts[i];osl([mm(s[0],e[0],.07),mm(s[1],e[1],.07)],[mm(s[0],e[0],i==pts.length-1?.86:.97),mm(s[1],e[1],i==pts.length-1?.86:.97)],w*.68*(1-i*.08),w*.55*(1-i*.08))}});
  for(const[x,y,a,b]of[[160,188,11,9],[179,184,10,9],[198,187,10,9],[212,196,8,8],[156,206,10,8],[174,205,9,9],[191,206,10,10],[208,212,9,8]]){g.beginPath();g.ellipse(x,y,a,b,.4,0,7);plein(g,M(0,.02,.18));trait(g,M(0,.03,.2),1.8)}
  osl([158,-60],[162,172],30,33,.18);osl([204,-60],[202,170],22,20,.18)}
