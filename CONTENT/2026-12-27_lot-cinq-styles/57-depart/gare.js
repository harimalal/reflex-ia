// Matériel de la gare : palettes, trains, valises, plaques émaillées. Tout est en volumes (three.js).
import * as THREE from 'three';
import {alea,cl,mix} from '/libre/libre.js';
export {THREE};
export const C={sapin:'#1f5a47',sapinF:'#123a2f',creme:'#f8edd2',mout:'#f0b52f',brique:'#a83a28',ciel:'#8fd0da',ciel2:'#d9efe4',orange:'#d97757',bois:'#8a5a34',acier:'#c9c6b8',nuit:'#0f2721'};
const cache={};export const L=(c,o={})=>{const k=c+JSON.stringify(o);return cache[k]??=new THREE.MeshLambertMaterial({color:c,...o})};
export const P=(c,o={})=>{const k='p'+c+JSON.stringify(o);return cache[k]??=new THREE.MeshPhongMaterial({color:c,shininess:80,specular:'#4a4538',...o})};
export const U=(c,o={})=>{const k='u'+c+JSON.stringify(o);return cache[k]??=new THREE.MeshBasicMaterial({color:c,...o})};
export const G=(...e)=>{const g=new THREE.Group();e.flat().forEach(x=>x&&g.add(x));return g};
export const M=(geo,mat,x=0,y=0,z=0,ombre=3)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=!!(ombre&1);m.receiveShadow=!!(ombre&2);return m};
export const boite=(w,h,d,mat,x,y,z,o)=>M(new THREE.BoxGeometry(w,h,d),mat,x,y,z,o);
export const cyl=(r1,r2,h,mat,x,y,z,n=28)=>M(new THREE.CylinderGeometry(r1,r2,h,n),mat,x,y,z);
export const disque=(r,e,mat,x,y,z,n=36)=>{const m=cyl(r,r,e,mat,x,y,z,n);m.rotation.x=Math.PI/2;return m};
export const rr=(w,h,r,s=new THREE.Shape(),x=0,y=0)=>{const a=x-w/2,b=y-h/2;s.moveTo(a+r,b);s.lineTo(a+w-r,b);s.quadraticCurveTo(a+w,b,a+w,b+r);s.lineTo(a+w,b+h-r);s.quadraticCurveTo(a+w,b+h,a+w-r,b+h);s.lineTo(a+r,b+h);s.quadraticCurveTo(a,b+h,a,b+h-r);s.lineTo(a,b+r);s.quadraticCurveTo(a,b,a+r,b);return s};
export const ext=(sh,d,mat,b=.05,x=0,y=0,z=0)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:10});g.translate(0,0,-d/2);return M(g,mat,x,y,z)};
const forme=(pts,s=new THREE.Shape())=>{pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();return s};
export function toile(w,h,ppu,dessin){const c=document.createElement('canvas');c.width=Math.round(w*ppu);c.height=Math.round(h*ppu);const x=c.getContext('2d');x.scale(ppu/100,ppu/100);dessin(x,w*100,h*100);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.minFilter=THREE.LinearMipmapLinearFilter;
  return M(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t,transparent:true}),0,0,0,2)}
export const F=(px,p=700)=>`${p} ${px}px AN`;
export function vis(x,y,z,r=.09,a=.6){const g=G(disque(r,.06,P(C.acier),0,0,0,18),boite(r*1.5,r*.28,.02,L('#6d6a60'),0,0,.035,0));g.position.set(x,y,z);g.rotation.z=a;return g}
// plaque émaillée : fond, filet, lignes [[texte, taille, couleur], …]
export function plaque(w,h,fond,filet,lignes,{ep=.12,r=.16,visses=true,interl=1.12,dy=0,ppu=120}={}){
  const g=G(ext(rr(w,h,r),ep,P(fond),.04));
  const t=toile(w-.1,h-.1,ppu,(x,W,H)=>{x.strokeStyle=filet;x.lineWidth=5;x.beginPath();x.roundRect(9,9,W-18,H-18,r*70);x.stroke();
    const tot=lignes.reduce((a,l)=>a+l[1]*interl,0);let y=H/2-tot/2+dy;x.textAlign='center';x.textBaseline='middle';for(const[s,px,c]of lignes){x.font=F(px);x.fillStyle=c;x.fillText(s,W/2,y+px*interl/2+px*.05,W-44);y+=px*interl}});
  t.position.z=ep/2+.05;g.add(t);if(visses)for(const a of[-1,1])for(const b of h>1.3?[-1,1]:[0])g.add(vis(a*(w/2-.17),b*(h/2-.17),ep/2+.06,.07,a+b));return g}
export function bulle(w,h,lignes,px,queue=-.3,sens=1){ // bulle découpée, queue vers le bas
  const s=rr(w,h,.38),q=queue*w,p=forme([[q-.32,-h/2+.12],[q+.36,-h/2+.12],[q-.12*sens,-h/2-.62]]);
  const g=G(ext(s,.16,P(C.creme),.05),ext(p,.13,P(C.creme),.03));
  const t=toile(w,h,130,(x,W,H)=>{x.fillStyle=C.sapinF;x.font=F(px);x.textAlign='center';x.textBaseline='middle';lignes.forEach((l,i)=>x.fillText(l,W/2,H/2+(i-(lignes.length-1)/2)*px*1.06+px*.05,W-36))});t.position.z=.15;g.add(t);return g}

// ---------- palettes ----------
const ABC=" ABCDEFGHIJKLMNOPQRSTUVWXYZÀÇÉÈÊÎÔÛ0123456789?!.'«»-_:";const idx=c=>{const i=ABC.indexOf(c);if(i<0)throw Error('palette absente : '+c);return i};
let atlas;function faitAtlas(){const w=168,h=270,c=document.createElement('canvas');c.width=w*8;c.height=h*8;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';
  [...ABC].forEach((l,i)=>{const X=(i%8+.5)*w,Y=((i/8)|0)*h;const acc='ÀÉÈÊÎÔÛ'.includes(l);x.save();x.translate(X,Y+h*.845);x.font=F(258);const m=x.measureText(l).width;let sx=Math.min(1.16,(w*.84)/m);x.scale(sx,acc?.86:l=='Ç'?.9:1.02);x.fillText(l,0,l=='Ç'?-22:0);x.restore()});
  atlas=new THREE.CanvasTexture(c);atlas.anisotropy=8;atlas.minFilter=THREE.LinearMipmapLinearFilter}
function geoPalette(haut){const g=new THREE.BoxGeometry(.94,.478,.045);g.translate(0,haut?.2425:-.2425,0);const p=g.attributes.position,n=p.count,uv=new Float32Array(n*2),f=new Float32Array(n);for(let i=0;i<n;i++){const X=p.getX(i)+.5,Y=p.getY(i);f[i]=i>=16&&i<20?1:i>=20?2:0;uv[2*i]=X;uv[2*i+1]=f[i]==2?.5-Y:Y+.5}g.setAttribute('uvL',new THREE.BufferAttribute(uv,2));g.setAttribute('face',new THREE.BufferAttribute(f,1));return g}
function matPalette(fond){const m=new THREE.MeshLambertMaterial({color:'#fff'});m.onBeforeCompile=s=>{s.uniforms.atl={value:atlas};s.uniforms.fond={value:new THREE.Color(fond)};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 uvL;attribute float face;attribute vec4 iG;attribute vec3 iF;attribute vec3 iB;varying vec2 vA;varying vec2 vLo;varying vec3 vInk;varying vec3 vSh;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat id=face>1.5?iG.y:iG.x;vInk=face>1.5?iB:iF;vA=(vec2(mod(id,8.),7.-floor(id/8.+.001))+uvL)/8.;vLo=uvL;vSh=vec3(iG.z,face>.5?1.:0.,iG.w);');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D atl;uniform vec3 fond;varying vec2 vA;varying vec2 vLo;varying vec3 vInk;varying vec3 vSh;').replace('#include <color_fragment>',`
   float k=vSh.y>.5?smoothstep(.3,.62,texture2D(atl,vA).r):0.;vec3 pl=fondI(vSh.y,vLo.y);vec2 q=abs(vLo-.5)-vec2(.42,.455);q.x*=.62;float co=length(max(q,0.));if(vSh.y>.5&&min(q.x,q.y)>0.&&co>.028)pl*=.35;
   float ax=smoothstep(.0,.014,abs(vLo.y-.5));diffuseColor.rgb=mix(pl,vInk,k)*vSh.x*mix(.45,1.,vSh.y>.5?ax:1.)+vec3(1.,.93,.75)*vSh.z;`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*(.1+.24*k);').replace('void main() {','vec3 fondI(float f,float y){return fond*(f>.5?.82+.42*y:1.7);}\nvoid main() {')};return m}
const c3={};const col3=c=>c3[c]??=(()=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]})();
export class Tableau{ // rangs : [{n, w, h, x, y}] (x,y = centre du rang)
  constructor(rangs,{fond='#1c463a',graine=7}={}){if(!atlas)faitAtlas();this.g=new THREE.Group();this.r=alea(graine);this.rangs=rangs;this.c=[];rangs.forEach((R,i)=>{R.c=[];for(let k=0;k<R.n;k++){const c={x:R.x+(k-(R.n-1)/2)*R.w,y:R.y,w:R.w,h:R.h,f:[],cur:0,ink:C.creme,rang:i,col:k};R.c.push(c);this.c.push(c)}
      this.g.add(boite(R.n*R.w+.06,R.h+.05,.12,L(C.nuit),R.x,R.y,-.12,2))});
    const N=this.c.length,mat=matPalette(fond);const mk=haut=>{const ge=geoPalette(haut);const o={};for(const[k,n]of[['iG',4],['iF',3],['iB',3]]){o[k]=new THREE.InstancedBufferAttribute(new Float32Array(N*n),n);ge.setAttribute(k,o[k])}const m=new THREE.InstancedMesh(ge,mat,N);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;this.g.add(m);return{m,...o}};
    this.H=mk(true);this.B=mk(false);this.V=mk(true);const ax=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),L(C.acier),N*2);ax.frustumCulled=false;this.g.add(ax);const q=new THREE.Matrix4();
    this.c.forEach((c,i)=>{q.makeScale(c.w,c.h,c.w);q.setPosition(c.x,c.y,0);this.H.m.setMatrixAt(i,q);this.B.m.setMatrixAt(i,q);for(const s of[0,1]){q.makeScale(c.w*.05,c.h*.1,c.w*.16);q.setPosition(c.x+(s-.5)*c.w*.955,c.y,.02);ax.setMatrixAt(i*2+s,q)}})}
  // chaque lettre du rang atterrit à t + col*vague ; n lettres intermédiaires avant
  va(rang,texte,t,{vague=.03,n=5,per=.058,encre=C.creme,col=0,tout=false,fin=.12,sens=1,alea:al=.02}={}){const R=this.rangs[rang];[...texte].forEach((l,j)=>{const c=R.c[col+j];if(!c)throw Error('trop long : '+texte);const to=idx(l);if(!tout&&to==c.cur&&c.ink==encre)return;const k=sens>0?j:texte.length-1-j;const at=t+k*vague+this.r()*al,nn=Math.max(0,n?n+Math.round((this.r()-.5)*2):0);let s=at-fin-nn*per;c.f=c.f.filter(f=>f[0]<s-.01);let a=c.f.length?c.f.at(-1)[3]:(c.init??0),ia=c.f.length?c.f.at(-1)[5]:(c.initInk??C.creme);
      for(let i=0;i<nn;i++){let b=1+Math.floor(this.r()*26);if(b==a)b=b%26+1;c.f.push([s,per,a,b,ia,encre]);a=b;ia=encre;s+=per}c.f.push([s,fin,a,to,ia,encre]);c.cur=to;c.ink=encre})}
  pose(rang,texte,encre=C.creme,col=0){[...texte].forEach((l,j)=>{const c=this.rangs[rang].c[col+j];c.init=c.cur=idx(l);c.initInk=c.ink=encre})}
  // défilement fou de a à b
  fou(rang,a,b,{per=.066,encre=C.creme,garde=0}={}){this.rangs[rang].c.forEach(c=>{if(garde&&this.r()<garde)return;let s=a+this.r()*.12;c.f=c.f.filter(f=>f[0]<s);let p=c.f.length?c.f.at(-1)[3]:(c.init??0),ip=c.f.length?c.f.at(-1)[5]:C.creme;while(s<b){const q=1+Math.floor(this.r()*26);c.f.push([s,per,p,q,ip,encre]);p=q;ip=encre;s+=per}c.cur=p;c.ink=encre})}
  maj(t){const{H,B,V}=this,m=new THREE.Matrix4(),r=new THREE.Matrix4(),s=new THREE.Matrix4();let bouge=0;
    this.c.forEach((c,i)=>{let f=null;for(const k of c.f){if(k[0]<=t)f=k;else break}let a=c.init??0,b=a,ia=c.initInk??C.creme,ib=ia,th=Math.PI,sh=1,gl=0;
      if(f){a=f[2];b=f[3];ia=f[4];ib=f[5];const p=(t-f[0])/f[1];if(p<1){th=Math.PI*Math.pow(p,1.55);bouge++}else{const u=t-f[0]-f[1];const amp=f[1]>.09?.5:.2;th=Math.PI-(u<.24?amp*Math.abs(Math.sin(u*Math.PI/.095))*Math.exp(-u*14):0)}
        const q=th/Math.PI;sh=q<.5?1-.25*Math.sin(q*Math.PI):.62+.38*(q-.5)*2;gl=.3*Math.exp(-Math.pow((q-.27)/.09,2))}
      const A=col3(ia),Z=col3(ib);H.iG.setXYZW(i,b,b,th<Math.PI*.5?.55+.45*Math.sin(th):1,0);H.iF.setXYZ(i,...Z);const ouvre=th<Math.PI-.01;B.iG.setXYZW(i,ouvre?a:b,0,ouvre?1-.5*Math.min(1,th/2.4):1,0);B.iF.setXYZ(i,...(ouvre?A:Z));V.iG.setXYZW(i,a,b,sh,gl);V.iF.setXYZ(i,...A);V.iB.setXYZ(i,...Z);
      m.makeTranslation(c.x,c.y,.032*c.w);r.makeRotationX(th);s.makeScale(c.w*.99,c.h,c.w);V.m.setMatrixAt(i,m.multiply(r).multiply(s))});
    for(const o of[H,B,V]){o.iG.needsUpdate=o.iF.needsUpdate=o.iB.needsUpdate=true}V.m.instanceMatrix.needsUpdate=true;return bouge/this.c.length}
}
// cadre émaillé autour d'un tableau (ouverture w × h centrée en 0,y)
export function cadre(w,h,{b=.34,mat=P(C.creme),y=0,filet=C.sapin,ep=.5}={}){const s=rr(w+2*b,h+2*b,.3);s.holes.push(rr(w,h,.08,new THREE.Path()));const g=G(ext(s,ep,mat,.07,0,y,.02));const f=rr(w+b*.9,h+b*.9,.2);f.holes.push(rr(w+b*.62,h+b*.62,.17,new THREE.Path()));g.add(ext(f,.02,P(filet),0,0,y,ep/2+.1));
  g.add(boite(w+.2,h+.2,.2,L(C.nuit),0,y,-.24));for(const a of[-1,1])for(const c of[-1,1])g.add(vis(a*(w/2+b*.52),y+c*(h/2+b*.52),ep/2+.12,.105,a*2+c));return g}

// ---------- valises ----------
export function valise(nom,w,h,d,coul){const hb=h*.7,hl=h*.3,g=new THREE.Group(),som=L(coul),dur=L('#'+new THREE.Color(coul).multiplyScalar(.5).getHexString());
  g.add(ext(rr(w,hb,.16),d,som,.06,0,hb/2,0),boite(w*.9,.1,d*.86,L(C.nuit),0,hb-.02,0,2));for(const s of[-1,1]){g.add(boite(.17,hb-.04,d+.16,dur,s*w*.4,hb/2,0));for(const y of[.1,hb-.12])g.add(boite(.26,.22,d+.2,P(C.mout),s*(w/2-.1),y,0))}
  const lid=G(ext(rr(w,hl,.16),d,som,.06,0,hl/2,d/2));for(const s of[-1,1]){lid.add(boite(.17,hl-.02,d+.16,dur,s*w*.4,hl/2,d/2));lid.add(disque(.1,.1,P(C.mout),s*w*.21,.1,d+.1))}
  lid.add(M(new THREE.TorusGeometry(.32,.075,10,24,Math.PI),P('#5d3a22'),0,hl-.02,d/2));lid.position.set(0,hb,-d/2);g.add(lid);
  const et=toile(w*.74,hb*.6,150,(x,W,H)=>{x.fillStyle=C.creme;x.beginPath();x.roundRect(2,2,W-4,H-4,14);x.fill();x.strokeStyle=C.sapinF;x.lineWidth=4;x.beginPath();x.roundRect(9,9,W-18,H-18,9);x.stroke();x.fillStyle=C.sapinF;x.textAlign='center';x.textBaseline='middle';x.font=F(100);const px=Math.min(H*.72,(W-34)/x.measureText(nom).width*100);x.font=F(px);x.fillText(nom,W/2,H/2+px*.06)});et.position.set(0,hb*.46,d/2+.09);g.add(et);
  g.userData={ouvre:a=>{lid.rotation.x=-a},h,w};return g}
export function casquette(k=1){const g=new THREE.Group();const pr=[[0,.62],[.5,.6],[.78,.5],[.84,.4],[.74,.28],[.62,.22],[.62,0]].map(p=>new THREE.Vector2(...p));g.add(M(new THREE.LatheGeometry(pr,40),L(C.creme,{side:2})),cyl(.645,.645,.2,L(C.sapin),0,.11,0,40),cyl(.655,.655,.045,P(C.mout),0,.2,0,40));
  const v=new THREE.Shape();v.absarc(0,.18,.68,Math.PI*1.12,Math.PI*1.88);v.quadraticCurveTo(0,-.42,Math.cos(Math.PI*1.12)*.68,.18+Math.sin(Math.PI*1.12)*.68);
  const vi=ext(v,.05,P('#23211d'),.015);vi.rotation.x=-Math.PI/2;vi.position.set(0,0,.52);const pv=G(vi);pv.position.set(0,.02,0);pv.rotation.x=.22;g.add(pv);const b=disque(.13,.06,P(C.mout),0,.34,.74,20);b.rotation.x=Math.PI/2-.35;g.add(b);g.scale.setScalar(k);return g}

// ---------- trains (vers +x) ----------
const roue=(x,z)=>{const g=G(disque(.42,.16,L('#3a3a36'),0,0,0,26),disque(.3,.2,P(C.acier),0,0,0,22),boite(.62,.08,.22,L('#6a675c'),0,0,0),boite(.08,.62,.22,L('#6a675c'),0,0,0));g.position.set(x,.42,z);return g};
export function loco(coul,{bande=C.creme,toit='#d8d2bd',plaq=null,conducteur=null,crochet=false,panto=true}={}){const g=new THREE.Group(),W=2.3,b=.62;
  const trou=[[1.35,b+1.42],[2.78,b+1.42],[3.1,b+2.45],[1.35,b+2.45]],s=forme([[-3.7,b],[3.45,b],[3.85,b+.3],[3.85,b+1.15],[3.15,b+1.42],[3.6,b+2.62],[3.45,b+2.85],[-3.55,b+2.85],[-3.7,b+2.65]]);s.holes.push(forme(trou,new THREE.Path()));g.add(ext(s,W,[P(coul),L(coul)],.07));
  const vit=new THREE.MeshLambertMaterial({color:'#e9fbff',transparent:true,opacity:.15,depthWrite:false});for(const z of[1,-1]){g.add(M(new THREE.ShapeGeometry(forme(trou)),vit,0,0,z*W/2,0));
    const cad=forme([[1.24,b+1.31],[2.86,b+1.31],[3.24,b+2.56],[1.24,b+2.56]]);cad.holes.push(forme(trou,new THREE.Path()));g.add(ext(cad,.05,P(C.creme),0,0,0,z*(W/2+.08)))}
  g.add(M(new THREE.ShapeGeometry(forme([[2.45,b+1.42],[2.58,b+1.42],[2.98,b+2.45],[2.85,b+2.45]])),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.4,depthWrite:false}),0,0,W/2+.02,0));
  if(!conducteur)g.add(ext(rr(.2,.62,.09),.8,L(C.mout),.03,1.6,b+1.8,0),ext(rr(.66,.14,.06),.8,L(C.mout),.03,1.86,b+1.5,0),boite(.08,.4,.08,L('#4a473f'),2.62,b+1.6,0));
  if(crochet){const p=G(boite(.03,.16,.03,P(C.acier),0,-.08,0));const c=casquette(.4);p.add(c);p.position.set(2.45,b+2.44,.6);g.add(p);g.userData.cas=p;g.userData.kep=c}
  if(conducteur){conducteur.position.set(2.0,b+1.4,1.0);g.add(conducteur);const c=casquette(.5);c.position.set(2.0,b+1.38+conducteur.userData.h,1.0);g.add(c)}
  for(const z of[1,-1]){const y=z*(W/2+.085);g.add(boite(7.3,.2,.03,L(bande),0,b+.98,y,2),boite(7.0,.09,.03,L(C.mout),-.1,b+.72,y,2));if(!plaq)for(let i=0;i<4;i++)g.add(boite(.7,.7,.04,L(C.sapinF),-2.9+i*1.05,b+1.95,y,2))}
  if(plaq){const p=plaque(...plaq);p.position.set(-1.27,b+1.92,W/2+.13);g.add(p)}
  g.add(boite(6.6,.16,W-.5,L(toit),-.1,b+2.95,0),boite(1.6,.12,1.2,L('#a9a48f'),-2,b+3.05,0));
  const pa=G();for(const q of[-1,1]){const k=boite(1.3,.07,.07,L('#59574e'),q*.42,.4,0);k.rotation.z=q*.7;pa.add(k)}pa.add(boite(.9,.07,1.5,L('#59574e'),0,.82,0));pa.position.set(-2,b+3.15,0);if(panto)g.add(pa);
  for(const z of[-.8,.8]){const f=disque(.17,.12,U('#fff6d6'),3.93,b+.75,z,20);f.rotation.set(0,0,Math.PI/2);g.add(f)}g.add(boite(.35,.28,1.9,L('#4a473f'),3.95,b+.05,0));
  g.add(boite(7,.35,1.7,L('#4a473f'),-.1,b-.1,0));const rs=[];for(const x of[-2.9,-1.7,1.6,2.8]){const r=roue(x,W/2-.25);g.add(r);rs.push(r)}g.userData.roues=rs;return g}
export function wagon(coul,{bande=C.creme,plaq=null,L:lg=10}={}){const g=new THREE.Group(),W=2.3,b=.62;g.add(ext(rr(lg,2.75,.22),W,[P(coul),L(coul)],.07,0,b+1.4,0),boite(lg-.4,.14,W-.5,L('#d8d2bd'),0,b+2.85,0),boite(lg-.3,.35,1.7,L('#4a473f'),0,b-.1,0),boite(.7,.22,.4,L('#4a473f'),lg/2+.2,.62,0));
  if(plaq){const p=plaque(...plaq);p.position.set(0,b+1.55,W/2+.13);g.add(p)}else for(let i=0;i<Math.floor(lg/1.7);i++){const x=-lg/2+1.1+i*1.62;const v=ext(rr(1.15,1.05,.16),.05,U('#cdeef0'),.02,x,b+1.85,W/2+.08);v.castShadow=false;const r=boite(.14,1.0,.02,U('#fff'),x-.2,b+1.85,W/2+.14,0);r.rotation.z=-.35;g.add(ext(rr(1.32,1.22,.2),.04,P(C.creme),.02,x,b+1.85,W/2+.06),v,r)}
  g.add(boite(lg-.1,.16,W+.17,L(bande),0,b+.42,0,2));const rs=[];for(const x of[-lg/2+1,-lg/2+2.1,lg/2-2.1,lg/2-1]){const r=roue(x,W/2-.25);g.add(r);rs.push(r)}g.userData.roues=rs;return g}
export const roule=(g,x)=>g.traverse(o=>o.userData.roues?.forEach(r=>r.rotation.z=-x/.42));
// nez de train vu de face, cabine vide
export function nez(coul,num){const g=new THREE.Group(),s=forme([[-1.45,0],[1.45,0],[1.5,1.5],[1.3,3.05],[1,3.3],[-1,3.3],[-1.3,3.05],[-1.5,1.5]]);s.holes.push(forme([[-1.18,1.62],[1.18,1.62],[1.06,2.85],[-1.06,2.85]],new THREE.Path()));g.add(ext(s,.6,[P(coul),L(coul)],.08));
  g.add(boite(2.7,1.7,.1,U('#ffe9b0'),0,2.2,-1.3,2),boite(2.7,.1,1.2,L(C.sapin),0,1.55,-.8,2));g.add(ext(rr(1.15,.95,.2),.2,L('#c98a3c'),.04,0,1.95,-.85));for(const x of[-.28,0,.28])g.add(boite(.035,.8,.03,L('#7d4d1c'),x,1.95,-.7,0));
  g.add(boite(2.9,.2,.1,L(C.creme),0,1.18,.4,2));for(const x of[-.95,.95])g.add(disque(.26,.14,P(C.creme),x,.7,.4,24),disque(.18,.16,U('#fff3c4'),x,.7,.43,24));const p=plaque(.8,.62,C.sapin,C.creme,[[num,40,C.creme]],{ep:.05,visses:false,r:.1});p.position.set(0,.68,.44);g.add(p);g.add(boite(2.9,.34,.4,L('#4a473f'),0,-.1,.2));return g}
export function nuage(k=1,c='#fffaf0'){const m=U(c);const g=G([[0,0,.9],[1,.35,1.15],[2.2,.1,.95],[3.1,-.1,.7],[-.9,-.15,.65]].map(([x,y,r])=>M(new THREE.CircleGeometry(r,36),m,x,y,0,0)),M(new THREE.PlaneGeometry(4.2,.8),m,1.1,-.45,0,0));g.scale.set(k,k*.72,1);return g}
export function colline(pts,c,z,bas=-14){const s=new THREE.Shape();s.moveTo(pts[0][0],bas);s.lineTo(...pts[0]);s.splineThru(pts.slice(1).map(p=>new THREE.Vector2(...p)));s.lineTo(pts.at(-1)[0],bas);s.closePath();return M(new THREE.ShapeGeometry(s,16),U(c),0,0,z,0)}
export function horloge(r=1.9){const g=G(disque(r+.22,.5,P(C.sapin),0,0,0,56),disque(r+.05,.52,P(C.mout),0,0,.01,56),disque(r,.54,L(C.creme),0,0,.02,56));for(let i=0;i<60;i++){const a=i*Math.PI/30,q=i%5==0,k=boite(q?.13:.045,q?.42:.16,.03,L(C.sapinF),Math.sin(a)*(r-(q?.32:.18)),Math.cos(a)*(r-(q?.32:.18)),.31,0);k.rotation.z=-a;g.add(k)}
  const h=G(boite(.2,r*.62,.05,L(C.sapinF),0,r*.24,0)),m=G(boite(.13,r*.95,.05,L(C.sapinF),0,r*.36,0)),s=G(boite(.05,r*1.05,.04,L(C.brique),0,r*.36,0),disque(.16,.05,L(C.brique),0,r*.78,0,20));h.position.z=.38;m.position.z=.46;s.position.z=.54;g.add(h,m,s,disque(.15,.36,P(C.mout),0,0,.46,20));g.userData={h,m,s};return g}
