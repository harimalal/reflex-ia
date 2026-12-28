// La place miniature : sol, façades, arbres, comptoir-colis, lettres en volume, panneaux.
import * as T from 'three';
import {alea,mix} from '/libre/libre.js';
import {fusion,M,boite,ORANGE,ENCRE,CREME} from '/gens.js';
const lam=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
export const toile=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;if(rep){x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.set(rep,rep)}return x};
const bloc=(g,mat,x=0,y=0,z=0,ombre=true)=>{const m=new T.Mesh(g,mat);m.position.set(x,y,z);m.castShadow=ombre;m.receiveShadow=true;return m};
export const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
export function sol(scene){const r=alea(77);
  const t=toile(1024,1024,(g,w)=>{g.fillStyle='#8fd6b8';g.fillRect(0,0,w,w);const n=8,u=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=r();g.fillStyle=k<.33?'#97dcbf':k<.66?'#8ad2b3':'#93d9bb';rr(g,i*u+3,j*u+3,u-6,u-6,9);g.fill();g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=3;g.beginPath();g.moveTo(i*u+12,j*u+7);g.lineTo(i*u+u-12,j*u+7);g.stroke()}
    for(let i=0;i<900;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.10)':'rgba(20,90,80,.07)';g.fillRect(r()*w,r()*w,2+r()*16,1.5)}},14);
  const s=new T.Mesh(new T.PlaneGeometry(112,112),lam(0xffffff,{map:t}));s.rotation.x=-Math.PI/2;s.receiveShadow=true;scene.add(s);
  // allée pêche en anneau et façades
  const a=new T.Mesh(new T.RingGeometry(16.5,21,64),lam('#ffcfae'));a.rotation.x=-Math.PI/2;a.position.y=.012;a.receiveShadow=true;scene.add(a);
  const fac=new T.Group();const coul=['#ffd9a0','#f7a9b8','#9fd0f2','#ffe39a','#c9b6ee','#f4c0a4','#a8e0d0'];const mats=coul.map((c,q)=>lam(0xffffff,{map:toile(512,768,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<3;x++){const X=52+x*150,Y=60+y*176;g.fillStyle='#fffaf0';rr(g,X-10,Y-10,128,134,y==0&&q%2?60:10);g.fill();g.fillStyle=y==3?'#2b3a6b':(r()<.3?'#ffe9a8':'#4a78a8');rr(g,X,Y,108,114,y==0&&q%2?52:6);g.fill();g.fillStyle='#fffaf0';g.fillRect(X+50,Y,8,114);g.fillRect(X,Y+52,108,8);if(y<3){g.fillStyle=['#e8709a','#2c7a4b','#7a4fb0'][q%3];g.fillRect(X-10,Y+122,128,16)}}})}));
  const N=22;for(let i=0;i<N;i++){const an=i/N*6.283,h=6+r()*5,l=6.1,m=mats[i%7];const b=new T.Mesh(new T.BoxGeometry(l,h,4),[m,m,lam('#f3e4cf'),m,m,m]);b.position.set(Math.sin(an)*24,h/2,Math.cos(an)*24);b.rotation.y=an+Math.PI;fac.add(b);const to=new T.Mesh(new T.CylinderGeometry(.01,3.6,2.2,4,1),lam(['#b8476a','#3b6ea5','#2f8a7a'][i%3]));to.rotation.y=an+Math.PI/4;to.scale.set(1.25,1,.9);to.position.set(b.position.x,h+1.1,b.position.z);fac.add(to)}scene.add(fac);
  const arb=new T.Group();for(let i=0;i<16;i++){const an=(i+.5)/16*6.283,R=14.6;const f=new T.Group();f.position.set(Math.sin(an)*R,0,Math.cos(an)*R);const c=['#3fa66b','#57b86f','#2f9270'][i%3];f.add(bloc(new T.CylinderGeometry(.13,.18,1.7,8),lam('#8a5b3c'),0,.85),bloc(new T.IcosahedronGeometry(1.15,2),lam(c),0,2.5),bloc(new T.IcosahedronGeometry(.75,2),lam(c),.55,3.4,.2),bloc(new T.CylinderGeometry(.62,.52,.42,12),lam('#e8709a'),0,.21));f.userData.an=an;arb.add(f)}scene.add(arb);
  return{sol:s,arbres:arb,facades:fac}}
// ---- lettres en volume
let GL;export const chargeGlyphes=async()=>{GL=await(await fetch('/glyphes.json')).json()};
export function mot(txt,larg,haut,prof,face,tranche,esp=0){const G=new T.Group(),cap=GL.cap;const tot=[...txt].reduce((a,c)=>a+GL.g[c].a+esp,-esp),sx=larg/tot,sy=haut/cap;const mf=lam(face),mt=lam(tranche);let x=0;G.userData.l=[];
  for(const c of txt){const g=GL.g[c];if(c!=' '){const p=new T.ShapePath();let deb=0;for(const k of g.c){if(k[0]=='M')p.moveTo(k[1],k[2]);else if(k[0]=='L')p.lineTo(k[1],k[2]);else if(k[0]=='Q')p.quadraticCurveTo(k[1],k[2],k[3],k[4]);else if(k[0]=='C')p.bezierCurveTo(k[1],k[2],k[3],k[4],k[5],k[6])}
      const e=new T.ExtrudeGeometry(p.toShapes(),{depth:prof,bevelEnabled:false,curveSegments:5});e.translate(-g.a/2,0,0);e.scale(sx,sy,1);e.translate(0,0,-prof/2);const m=new T.Mesh(e,[mf,mt]);m.castShadow=m.receiveShadow=true;m.position.x=(x+g.a/2)*sx-larg/2;G.add(m);G.userData.l.push(m)}x+=g.a+esp}
  return G}
// ---- comptoir : une boutique d'affiches en ligne, en carton
export function boutique(){const G=new T.Group(),K='#d9a566',KF='#bd8748';
  const carton=(w,h,d,c=K)=>{const g=new T.Group();g.add(bloc(new T.BoxGeometry(w,h,d),lam(c)));const s=bloc(new T.BoxGeometry(w*1.004,.0+h*1.004,.14),lam('#f1dcae'),0,0,0,false);s.scale.z=1;g.add(s);return g};
  const c=bloc(boite(2.9,1.08,1,.06),lam(K),0,.54,0);G.add(c);const pl=bloc(boite(3.1,.12,1.2,.04),lam('#fff1d6'),0,1.12,.03);G.add(pl);
  // façade du comptoir : étiquette de colis
  const e=new T.Mesh(new T.PlaneGeometry(2.6,.82),lam(0xffffff,{map:toile(1040,328,(g,w,h)=>{g.fillStyle='#fff6e2';rr(g,0,0,w,h,26);g.fill();g.fillStyle=ENCRE;g.font='190px Lilita';g.textBaseline='middle';g.textAlign='center';g.fillText('AFFICHES',w/2,h/2+10)}),transparent:true}));e.position.set(0,.56,.535);G.add(e);
  // fond : fenêtre de navigateur
  const f=bloc(boite(3.1,2.9,.14,.08),lam('#fff6e2'),0,1.95,-.75);G.add(f);
  const im=new T.Mesh(new T.PlaneGeometry(2.9,2.7),lam(0xffffff,{map:toile(1160,1080,(g,w,h)=>{g.fillStyle='#8cc6ee';g.fillRect(0,0,w,h);g.fillStyle=ENCRE;g.fillRect(0,0,w,120);['#f7a8b8','#ffe08a','#8fd6b8'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(60+i*66,60,22,0,7);g.fill()});g.fillStyle='#fff6e2';rr(g,280,28,820,64,32);g.fill();
    const A=[[60,'#ffe08a','#c02f63'],[410,'#f7a8b8','#26365f'],[760,'#fff6e2','#1f8a83']];A.forEach(([x,a,b],i)=>{g.fillStyle='rgba(29,36,80,.25)';g.fillRect(x+12,192,330,470);g.fillStyle=a;g.fillRect(x,180,330,470);g.fillStyle=b;g.beginPath();if(i==0)g.arc(x+165,390,110,0,7);if(i==1){g.moveTo(x+40,560);g.lineTo(x+165,250);g.lineTo(x+290,560)}if(i==2){for(let k=0;k<4;k++)g.rect(x+45,240+k*95,240-k*45,50)}g.fill()})})}));im.position.set(0,1.95,-.67);G.add(im);
  for(const x of[-1.45,1.45])G.add(bloc(new T.CylinderGeometry(.055,.055,3,8),lam('#fff6e2'),x,1.5,.72));
  // auvent rayé avec lambrequin
  const n=8,W=3.5,pa=lam('#c02f63'),pb=lam('#fff6e2');for(let i=0;i<n;i++){const w=W/n,x=-W/2+w*(i+.5),m=i%2?pb:pa;const p=bloc(new T.BoxGeometry(w,.07,1.95),m,x,3.02,.2);p.rotation.x=.3;G.add(p);const l=bloc(new T.CylinderGeometry(w/2,w/2,.07,14,1,false,-Math.PI/2,Math.PI),m,x,2.6,1.16);l.rotation.x=Math.PI/2;l.scale.set(1,1,1.25);G.add(l)}
  // colis et tubes
  for(const[x,y,z,w,h,d,a]of[[-1.02,1.38,0,.6,.4,.5,.2],[-1.0,1.7,0,.42,.26,.4,-.25],[2.05,.35,.1,.9,.7,.8,.15],[2.0,.95,.05,.6,.5,.55,-.3],[2.75,.28,.55,.6,.56,.6,.4]]){const b=carton(w,h,d,y>1.5?KF:K);b.position.set(x,y,z);b.rotation.y=a;G.add(b)}
  for(let i=0;i<3;i++){const u=bloc(new T.CylinderGeometry(.09,.09,1.25,10),lam(['#3aa0d8','#fff6e2','#e8709a'][i]),-1.95-i*.17,.62,.25+i*.12);u.rotation.z=.12+i*.05;G.add(u)}
  // sonnette
  const cl=new T.Group();cl.add(bloc(new T.CylinderGeometry(.2,.2,.05,16),lam(ENCRE)),bloc(new T.SphereGeometry(.17,16,9,0,6.3,0,1.57),new T.MeshPhongMaterial({color:'#ffd34d',shininess:90,specular:0xffffff}),0,.03),bloc(new T.CylinderGeometry(.035,.035,.08,8),lam(ENCRE),0,.23));cl.position.set(.62,1.2,.36);G.add(cl);G.userData.sonnette=cl;return G}
// ---- pancarte sur piquet : texte + nombre
export function pancarte(l1,l2,nb,unite,w=1.62,h=1.5){const G=new T.Group();G.add(bloc(new T.CylinderGeometry(.05,.05,2.6,8),lam('#8a5b3c'),0,1.3,-.05));const B=new T.Group();B.position.y=2.75;B.add(bloc(boite(w,h,.1,.09),lam(ENCRE)));
  const t=toile(720,Math.round(720*h/w),(g,W,H)=>{g.fillStyle=CREME;rr(g,22,22,W-44,H-44,44);g.fill();g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=ENCRE;const L=l2?[l1,l2]:[l1];let s=118;g.font=s+'px Lilita';const m=Math.max(...L.map(x=>g.measureText(x).width));s=Math.min(s,s*(W-90)/m);g.font=s+'px Lilita';L.forEach((x,i)=>g.fillText(x,W/2,(l2?128:176)+i*s*1.02));g.fillStyle=ORANGE;g.font='300px Lilita';g.fillText(nb,W/2,H-122);g.fillStyle=ENCRE;g.font='74px Lilita';g.fillText(unite,W/2,H-48)});
  const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));p.position.z=.07;B.add(p);G.add(B);G.userData.B=B;return G}
export const aplat=(w,h,tex)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true}));return m};
export{lam,bloc};
