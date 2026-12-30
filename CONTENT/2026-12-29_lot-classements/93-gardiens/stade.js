// Le stade : ciel, pelouse tondue, tribunes et public qui saute. Reste pâle et mat pour que les coureurs ressortent.
import {T,mat,lum,boite,mot} from './trois.js';import {alea} from '/libre/libre.js';
const BL=new T.Color('#ffffff'),m4=new T.Matrix4(),qn=new T.Quaternion(),un=new T.Vector3(1,1,1),p3=new T.Vector3();
export function ciel(FO){// un ciel par moment de la course : matin, midi, soir doré
  return FO.map(([h,m,b])=>{const e=document.createElement('div');e.style.cssText=`position:absolute;inset:0;background:linear-gradient(${h} 0,${m} 480px,${b} 860px)`;
    e.innerHTML=[[-120,250,620,150],[660,170,640,150],[180,470,760,150],[760,560,560,130]].map(([x,y,w,hh])=>`<i style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,0))"></i>`).join('');return e})}
export function stade(SC,{fond:FL=34,fz=-60,cx=9.6}={}){
  SC.fog=new T.Fog('#EAF4FB',48,190);
  const c=document.createElement('canvas');c.width=8;c.height=128;const x=c.getContext('2d');x.fillStyle='#A9C09F';x.fillRect(0,0,8,64);x.fillStyle='#9FB895';x.fillRect(0,64,8,64);
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,62);tx.anisotropy=8;
  const herbe=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial({map:tx,roughness:1}));herbe.rotation.x=-Math.PI/2;herbe.position.y=-.2;herbe.receiveShadow=true;SC.add(herbe);
  const G=new T.Group(),R=7,al=alea(21),TEINTES=['#F6B7A0','#F9D79A','#A9C8F5','#A8DCD0','#F4B4CB','#C9BDF3','#FFFFFF','#8E93B5'],PEAUX=['#F0C9A8','#C98F68','#8A5A3C','#E3B08A'];SC.add(G);
  const beton=mat('#F4F5FA',{r:.8}),bord=mat('#FFFFFF',{r:.5});
  const corps=new T.CapsuleGeometry(.27,.42,3,8),tete=new T.SphereGeometry(.2,10,8),mm=new T.MeshStandardMaterial({roughness:.8});
  // une tribune : longueur L, gradins qui montent vers l'arrière (−z local)
  const tribune=L=>{const g=new T.Group();for(let r=0;r<R;r++){const b=new T.Mesh(new T.BoxGeometry(L,.62*(r+1)+.5,1),beton);b.position.set(0,(.62*(r+1)+.5)/2-.2,-r-.5);g.add(b)}
    const mu=new T.Mesh(new T.BoxGeometry(L,1.05,.16),bord);mu.position.set(0,.33,.1);g.add(mu);const li=new T.Mesh(new T.PlaneGeometry(L,.26),lum('#F5B79F'));li.position.set(0,.4,.19);g.add(li);
    const n=Math.floor(L/.86),P=[];for(let r=0;r<R;r++)for(let i=0;i<n;i++)if(al()>.1)P.push([(i-n/2+.5)*.86+(al()-.5)*.24+(r%2)*.4,.62*(r+1)+.72,-r-.45,al(),al()]);
    const A=new T.InstancedMesh(corps,mm,P.length),B=new T.InstancedMesh(tete,mm,P.length);A.frustumCulled=B.frustumCulled=false;P.forEach((p,i)=>{A.setColorAt(i,new T.Color(TEINTES[Math.floor(p[3]*TEINTES.length)]).lerp(BL,.38));B.setColorAt(i,new T.Color(PEAUX[Math.floor(p[4]*4)]).lerp(BL,.3))});g.add(A,B);
    g.anime=(t,joie)=>{P.forEach((p,i)=>{const y=(.05+.42*joie)*Math.abs(Math.sin(t*(4.2+2*p[4])+p[3]*9));p3.set(p[0],p[1]+y,p[2]);m4.compose(p3,qn,un);A.setMatrixAt(i,m4);p3.y+=.62;m4.compose(p3,qn,un);B.setMatrixAt(i,m4)});A.instanceMatrix.needsUpdate=B.instanceMatrix.needsUpdate=true};
    // toit clair et mâts
    const to=new T.Mesh(new T.BoxGeometry(L,.22,4.4),bord);to.position.set(0,8.3,-R+1.2);to.rotation.x=.1;g.add(to);for(let i=-L/2+4;i<L/2;i+=9){const m=new T.Mesh(new T.CylinderGeometry(.09,.09,8.4,8),bord);m.position.set(i,4.1,-R+.1);g.add(m)}
    return g};
  const fond=tribune(FL),ga=tribune(118),dr=tribune(118);fond.position.z=fz;ga.rotation.y=Math.PI/2;ga.position.set(-cx,0,0);dr.rotation.y=-Math.PI/2;dr.position.set(cx,0,0);G.add(fond,ga,dr);
  return {G,anime(t,cam,joie,dz){G.position.z=dz;ga.visible=cam.position.x>-cx+2;dr.visible=cam.position.x<cx-2;for(const g of[fond,ga,dr])if(g.visible)g.anime(t,joie)}}}
