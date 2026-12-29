// Pièces partagées des dix films : fond dégradé, sol, cartes, photos, robot. Chaque film garde son univers.
import {T,boite,mat,lum,toile,mot,ech,pop} from './trois.js';import {seg,cl,io,out,pose} from '/libre/libre.js';
export function fond(V,L){const c=document.createElement('canvas');c.width=4;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);L.forEach((k,i)=>g.addColorStop(i/(L.length-1),k));x.fillStyle=g;x.fillRect(0,0,4,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;V.S.background=t}
export function sol(V,c,o={}){const m=new T.Mesh(new T.PlaneGeometry(160,160),mat(c,{r:.4,...o}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;V.S.add(m);return m}
// carte épaisse avec texte : f = police, c = couleur du texte
export function carte(txt,{w=0,h=0,t=.5,f='Outfit',p=900,c='#14213d',fd='#ffffff',e=.25,r=.22,inter=1.14,al='center'}={}){const m=mot(txt,{t,police:f,poids:p,c,w:w?w-.4:0,inter,al,ppu:Math.min(260,110/t)});const W=w||m.W+.4,Hh=h||m.H+.25,b=boite(W,Hh,e,mat(fd,{r:.3}),{r,b:Math.min(.06,e/3)});m.position.z=e/2+.012;b.add(m);b.W=W;b.H=Hh;b.txt=m;return b}
export async function image(url){const t=await new T.TextureLoader().loadAsync(url);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function panneau(tx,w,h,{e=.18,fd='#ffffff',bord=.12}={}){const b=boite(w+bord*2,h+bord*2,e,mat(fd,{r:.3}),{r:.14,b:.05});const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx,toneMapped:false}));m.position.z=e/2+.012;b.add(m);b.im=m;return b}
// apparaît en rebond à a, s'en va avant b
export const entre=(o,t,a,b=1e9,s=1)=>ech(o,s*pop(t,a)*(1-seg(t,b-.22,b)));
export const cyl=(r1,r2,h,m,n=40)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,n),m);o.castShadow=o.receiveShadow=true;return o};
export const boule=(r,m)=>{const o=new T.Mesh(new T.SphereGeometry(r,36,24),m);o.castShadow=true;return o};
// petit robot : tête-écran, yeux qui clignent, corps rond
export function robot(c,c2='#14213d'){const g=new T.Group(),M=mat(c,{r:.25}),B=mat('#ffffff',{r:.25});
  const co=boite(1.5,1.35,1.1,M,{r:.5,b:.14});co.position.y=.85;g.add(co);const te=new T.Group();te.position.y=2.25;g.add(te);
  te.add(boite(2.1,1.5,1.3,B,{r:.5,b:.16}));const e=boite(1.7,1.05,.2,mat(c2,{r:.15}),{r:.36,b:.05});e.position.z=.62;te.add(e);
  const Y=[-1,1].map(d=>{const y=boite(.24,.42,.06,lum('#8ff5e2'),{r:.11,b:.02});y.castShadow=false;y.position.set(d*.4,.04,.76);te.add(y);return y});
  const a=cyl(.05,.05,.5,B);a.position.y=.95;te.add(a);const b=boule(.17,M);b.position.y=1.25;te.add(b);
  const br=[-1,1].map(d=>{const p=new T.Group();p.position.set(d*.86,1.2,0);const q=boite(.34,1.05,.34,M,{r:.16,b:.06});q.position.y=-.42;p.add(q);p.rotation.z=d*.25;g.add(p);return p});
  g.te=te;g.br=br;g.vit=(t,k=0,parle=0)=>{const cli=((t+k*1.3)%3.1)<.12?.12:1;Y.forEach(y=>y.scale.y=cli*(1+.25*parle*Math.sin(t*22)));te.rotation.z=.05*Math.sin(t*1.7+k);te.position.y=2.25+.04*Math.sin(t*2.6+k)};return g}

// recule la caméra (Z) et descend l'image (px) : garde 380 à 1230 px pour la scène, sous le titre
export const recul=(V,cam,Z=1.16,px=60)=>{const d=new T.Vector3();V.cam.setViewOffset(1080,1920,0,205-px,1080,1920);const K=[];return t=>{cam(t);V.cam.getWorldDirection(d);V.cam.position.addScaledVector(d,-V.cam.position.length()*(Z-1))}};
