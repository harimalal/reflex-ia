// Studio 3D du lot : lumière douce, matières brillantes, textes en relief, caméra à clés. Copié dans chaque film.
import * as T from 'three';import {cl,mix,seg,io,out,pose,alea} from '/libre/libre.js';export {T};
const col=c=>new T.Color(c);
export function studio({ciel='#ffffff',sol='#e8eef7',cle='#fff',fov=30,ombre=14,expo=1,haut=300,envI=1,soleil=[6,12,8],force=2.4,flou=null}={}){
  const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.setPixelRatio(1);R.setClearColor(0,0);R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=expo;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  Object.assign(R.domElement.style,{position:'absolute',inset:0,width:'1080px',height:'1920px'});document.body.prepend(R.domElement);
  const S=new T.Scene(),cam=new T.PerspectiveCamera(fov,1080/1920,.1,400);cam.setViewOffset(1080,1920,0,haut,1080,1920);
  // boîte à lumières pour les reflets
  const E=new T.Scene();E.background=col(ciel).multiplyScalar(.55);const L=(x,y,z,w,h,i,c='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);E.add(m)};
  L(0,9,0,9,9,5);L(-9,4,4,4,9,4);L(9,3,3,3,9,3);L(0,2,10,8,3,2);L(0,-8,0,20,20,.7,sol);
  const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(E,.03).texture;S.environmentIntensity=envI;
  const so=new T.DirectionalLight(cle,force);so.position.set(...soleil);so.castShadow=true;so.shadow.mapSize.set(2048,2048);so.shadow.radius=6;so.shadow.bias=-.0004;so.shadow.normalBias=.03;Object.assign(so.shadow.camera,{left:-ombre,right:ombre,top:ombre,bottom:-ombre,near:.5,far:80});S.add(so,so.target);
  return {R,S,cam,so,rendu(){R.render(S,cam)}}}
export const mat=(c,{r=.35,m=0,...o}={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
export const verre=(c,o=.3)=>new T.MeshStandardMaterial({color:c,roughness:.05,metalness:.1,transparent:true,opacity:o,depthWrite:false});
export const lum=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
export function rond(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2-.001,h/2-.001);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s}
// boîte aux arêtes douces, centrée
export function boite(w,h,d,m,{r=.15,b=.05}={}){const g=new T.ExtrudeGeometry(rond(w-2*b,h-2*b,r),{depth:Math.max(.001,d-2*b),bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:10});g.translate(0,0,-d/2+b);const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;return o}
// texte sur un plan : lignes séparées par |, *mot* en orange
export function toile(w,h,dessin,ppu=160){const c=document.createElement('canvas');c.width=Math.round(w*ppu);c.height=Math.round(h*ppu);const x=c.getContext('2d');x.scale(ppu,ppu);dessin(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));m.redessine=()=>{x.clearRect(0,0,w,h);dessin(x,w,h);t.needsUpdate=true};return m}
export function mot(txt,{t=.5,police='Sora',poids=800,c='#111',w=0,al='center',ppu=170,inter=1.12}={}){const L=txt.split('|');const q=document.createElement('canvas').getContext('2d');q.font=`${poids} 100px '${police}'`;const lg=Math.max(...L.map(l=>q.measureText(l.replace(/\*/g,'')).width))/100;if(w&&lg*t>w)t=w/lg;const W=lg*t+t*.3,H=L.length*t*inter+t*.3;
  const m=toile(W,H,x=>{x.font=`${poids} ${t}px '${police}'`;x.textBaseline='middle';L.forEach((l,i)=>{const p=l.split('*'),tw=p.reduce((a,s)=>a+x.measureText(s).width,0);let X=al=='center'?W/2-tw/2:t*.15;p.forEach((s,j)=>{x.fillStyle=j%2?'#D97757':c;x.textAlign='left';x.fillText(s,X,t*.15+(i+.5)*t*inter);X+=x.measureText(s).width})})},ppu);m.W=W;m.H=H;return m}
// caméra : [[t,[px,py,pz],[cx,cy,cz],durée]…] ; tient la dernière position, dérive légère
export function camera(cam,K,derive=.06){const a=new T.Vector3(),b=new T.Vector3();return t=>{let p=K[0][1],q=K[0][2];for(const[t0,p1,q1,d=1]of K.slice(1)){if(t<t0)break;const u=io(seg(t,t0,t0+d));p=p.map((v,i)=>mix(v,p1[i],u));q=q.map((v,i)=>mix(v,q1[i],u))}a.set(...p);b.set(...q);a.x+=Math.sin(t*.7)*derive*3;a.y+=Math.sin(t*.53+1)*derive*2;cam.position.copy(a);cam.lookAt(b)}}
export const ech=(o,s)=>{o.visible=s>.002;o.scale.setScalar(Math.max(s,.001))};
export const pop=(t,a,d=.45)=>t<a?0:pose(seg(t,a,a+d));
