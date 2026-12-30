// Un logo sur jambes : tuile brillante, genoux articulés, baskets de sa couleur. Le pas suit la distance parcourue.
import {T,boite,mat,toile,rond} from './trois.js';
const img=u=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=u});
const L1=.52,L2=.52,HAN=1.0;
export async function coureur({nom,logo,fd='#fff',enc='#0F1020',bas,blanc=false}){
  const g=new T.Group(),corps=new T.Group();g.add(corps);
  const t=boite(1.42,1.74,.46,new T.MeshPhysicalMaterial({color:fd,roughness:.22,clearcoat:1,clearcoatRoughness:.12}),{r:.36,b:.09});t.position.y=.87;corps.add(t);
  const im=logo?await img(logo):null;
  const f=toile(1.3,1.6,(x,w,h)=>{if(im){const c=document.createElement('canvas');c.width=c.height=512;const y=c.getContext('2d');const iw=im.naturalWidth||1,ih=im.naturalHeight||1,k=512/Math.max(iw,ih);y.drawImage(im,(512-iw*k)/2,(512-ih*k)/2,iw*k,ih*k);if(blanc){y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,512,512)}x.drawImage(c,w/2-.39,.2,.78,.78)}
    x.fillStyle=enc;x.textAlign='center';x.textBaseline='middle';let s=im?.27:.29;x.font=`900 ${s}px Inter`;x.letterSpacing='-0.012px';const l=x.measureText(nom).width;if(l>1.2){s*=1.2/l;x.font=`900 ${s}px Inter`}x.fillText(nom,w/2,im?1.27:h/2)},420);
  f.position.set(0,.87,.24);corps.add(f);
  const J=mat('#23252F',{r:.45}),S=mat('#ffffff',{r:.35}),B=new T.MeshPhysicalMaterial({color:bas,roughness:.3,clearcoat:.8}),jam=[];
  const os=l=>{const m=new T.Mesh(new T.CapsuleGeometry(.1,l,6,14),J);m.castShadow=true;return m};
  for(const c of[-1,1]){const h=os(L1),b=os(L2),p=new T.Group();
    const sem=boite(.34,.62,.1,S,{r:.16,b:.03});sem.rotation.x=-Math.PI/2;sem.position.set(0,.06,.1);p.add(sem);
    const cor=boite(.3,.54,.2,B,{r:.15,b:.07});cor.rotation.x=-Math.PI/2;cor.position.set(0,.18,.09);p.add(cor);
    const tal=new T.Mesh(new T.SphereGeometry(.155,20,14),B);tal.position.set(0,.27,-.06);tal.castShadow=true;p.add(tal);
    g.add(h,b,p);jam.push({c,h,b,p})}
  const A=new T.Vector3(),K=new T.Vector3(),C=new T.Vector3(),D=new T.Vector3(),UP=new T.Vector3(0,1,0);
  const tend=(m,a,b)=>{m.position.copy(a).add(b).multiplyScalar(.5);D.copy(b).sub(a).normalize();m.quaternion.setFromUnitVectors(UP,D)};
  // ph = tours de jambes, v = vitesse, o = réglages {y,saut,rx,rz,ry,sq,assis}
  g.marche=(ph,v,{saut=0,rx=0,rz=0,sq=0,plie=0,t=0,av=0,bal=0}={})=>{const e=Math.min(1,v/1.2),pas=.42*e+.1*Math.min(1,v/6),haut=.18*e+.16*Math.min(1,v/6);
    const bob=e*.07*Math.abs(Math.sin(ph*Math.PI*2))+(1-e)*.018*Math.sin(t*3),hy=HAN+bob-plie*.4+saut;
    corps.position.y=hy-.02;corps.rotation.set(rx+.05*Math.min(3,v)*.9,0,rz+e*.035*Math.sin(ph*Math.PI*2),'YXZ');corps.scale.set(1+sq*.5,1-sq,1+sq*.5);
    for(const j of jam){let u=(ph+(j.c>0?.5:0))%1;if(u<0)u+=1;let z,y,r=0;if(u<.5)(z=pas*(1-4*u),y=0);else{const w=(u-.5)*2;z=-pas+2*pas*(w*w*(3-2*w));y=haut*Math.sin(Math.PI*w);r=.75*e*Math.sin(Math.PI*2*w)*(w<.5?1:.6)}
      const air=Math.min(1,saut/.4);z=z*(1-air)+air*(j.c>0?.22:-.2);y+=saut*.92+air*.1;r+=air*.35;
      if(av){z=av+bal*.16*Math.sin(t*5+j.c*1.4);y+=bal*.1*(1+Math.sin(t*5+j.c*1.4))}j.p.position.set(j.c*.3,y,z);j.p.rotation.x=r;
      A.set(j.c*.3,hy+.04,0);C.set(j.c*.3,y+.3,z-.05);D.copy(C).sub(A);let d=Math.min(D.length(),L1+L2-.005);const k=Math.sqrt(Math.max(0,L1*L1-d*d/4)),n=Math.hypot(D.y,D.z)||1;
      K.copy(A).addScaledVector(D,.5);K.z+=k*(-D.y/n);K.y+=k*(D.z/n);const a2=A.clone(),k2=K.clone();tend(j.h,a2,k2);tend(j.b,k2,C)}};
  g.corps=corps;return g}
