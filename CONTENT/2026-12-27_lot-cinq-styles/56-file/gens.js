// Les 60 figurines : pièces peintes en InstancedMesh, squelette à deux os par membre, démarche calée sur la distance.
import * as T from 'three';
import {alea,cl,mix} from '/libre/libre.js';
export const ORANGE='#D97757',ENCRE='#1d2450',CREME='#fff6e2';
const L=.3; // longueur d'un os de jambe
export function fusion(l){let n=0;const G=l.map(([g,m])=>{g=g.index?g.toNonIndexed():g.clone();if(m)g.applyMatrix4(m);n+=g.attributes.position.count;return g});
  const p=new Float32Array(n*3),q=new Float32Array(n*3);let o=0;for(const g of G){p.set(g.attributes.position.array,o);q.set(g.attributes.normal.array,o);o+=g.attributes.position.array.length}
  const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(p,3));r.setAttribute('normal',new T.BufferAttribute(q,3));return r}
export const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
const sph=(r,a=14,b=10,t0=0,t1=Math.PI)=>new T.SphereGeometry(r,a,b,0,Math.PI*2,t0,t1);
const tour=(pts,z=.8)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),18);g.scale(1,1,z);g.computeVertexNormals();return g};
const os=(r,l)=>{const g=new T.CapsuleGeometry(r,l-r*.7,4,9);g.translate(0,-l/2,0);return g};
export const boite=(w,h,d,b=.05)=>{const s=new T.Shape(),x=w/2-b,y=h/2-b;s.moveTo(-x,-h/2);s.lineTo(x,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-y);s.lineTo(w/2,y);s.quadraticCurveTo(w/2,h/2,x,h/2);s.lineTo(-x,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,y);s.lineTo(-w/2,-y);s.quadraticCurveTo(-w/2,-h/2,-x,-h/2);
  const g=new T.ExtrudeGeometry(s,{depth:d-2*b*.6,bevelEnabled:true,bevelThickness:b*.6,bevelSize:b*.5,bevelOffset:-b*.5,bevelSegments:2,curveSegments:3});g.translate(0,0,-d/2+b*.6);return g};
const calotte=(t=1.75)=>[sph(.262,16,9,0,t),M(0,.025,-.022,-.42)];
const GEO={
  cuisse:()=>os(.088,L),tibia:()=>os(.074,L),
  chaussure:()=>fusion([[sph(1,12,8),M(0,-L-.005,.055,0,0,0,.092,.066,.165)]]),
  manteau:()=>tour([[0,-.13],[.26,-.13],[.285,-.09],[.262,.1],[.235,.36],[.2,.53],[.12,.63],[0,.66]]),
  pull:()=>tour([[0,-.07],[.2,-.07],[.232,-.02],[.238,.15],[.225,.4],[.19,.55],[.11,.63],[0,.66]]),
  robe:()=>tour([[0,-.24],[.3,-.24],[.325,-.19],[.25,.02],[.185,.2],[.2,.4],[.175,.55],[.1,.63],[0,.66]]),
  bande:()=>{const g=new T.CylinderGeometry(.243,.245,.07,18,1,true);g.scale(1,1,.81);return g},
  echarpe:()=>{const a=new T.TorusGeometry(.125,.058,7,14);a.rotateX(Math.PI/2);return fusion([[a],[new T.CapsuleGeometry(.05,.2,3,7),M(.07,-.15,.16,-.15,0,.12)]])},
  tete:()=>{const g=sph(.24,18,14);g.scale(1,1.06,.97);return g},
  nez:()=>fusion([[sph(.043,8,6),M(0,-.02,.235)],[sph(.05,8,6),M(.235,-.01,0,0,0,0,.5,1,.8)],[sph(.05,8,6),M(-.235,-.01,0,0,0,0,.5,1,.8)]]),
  grogne:()=>fusion([[sph(.031,8,7),M(.088,.035,.216,0,0,0,1,1.25,.6)],[sph(.031,8,7),M(-.088,.035,.216,0,0,0,1,1.25,.6)],[new T.BoxGeometry(.1,.026,.03),M(.09,.108,.214,-.3,.3,.42)],[new T.BoxGeometry(.1,.026,.03),M(-.09,.108,.214,-.3,-.3,-.42)],[new T.TorusGeometry(.05,.013,5,9,Math.PI),M(0,-.128,.214,.35)]]),
  ravi:()=>fusion([[sph(.031,8,7),M(.088,.035,.216,0,0,0,1,1.25,.6)],[sph(.031,8,7),M(-.088,.035,.216,0,0,0,1,1.25,.6)],[new T.BoxGeometry(.085,.022,.03),M(.09,.13,.205,-.3,.3,-.12)],[new T.BoxGeometry(.085,.022,.03),M(-.09,.13,.205,-.3,-.3,.12)],[new T.TorusGeometry(.066,.014,5,10,Math.PI),M(0,-.085,.222,-.3,0,Math.PI)]]),
  court:()=>fusion([calotte(1.72)]),
  long:()=>fusion([calotte(1.8),[new T.CapsuleGeometry(.17,.24,4,12),M(0,-.17,-.12,.08,0,0,1.2,1,.62)]]),
  chignon:()=>fusion([calotte(1.72),[sph(.115,10,8),M(0,.25,-.12)]]),
  afro:()=>fusion([[sph(.34,14,10),M(0,.13,-.09,0,0,0,1,.93,.93)]]),
  carre:()=>fusion([calotte(1.75),[sph(.27,14,9,.9,1.35),M(0,-.02,-.05,0,0,0,1.06,1.05,.86)]]),
  couettes:()=>fusion([calotte(1.72),[sph(.1,9,7),M(.27,.06,-.06,0,0,-.5,.9,1.5,.9)],[sph(.1,9,7),M(-.27,.06,-.06,0,0,.5,.9,1.5,.9)]]),
  bonnet:()=>{const a=new T.TorusGeometry(.238,.05,7,18);a.rotateX(Math.PI/2);return fusion([[sph(.268,16,8,0,1.5),M(0,.06,-.02,-.2)],[a,M(0,.085,-.015,-.2)],[sph(.075,9,7),M(0,.36,-.08)]])},
  casquette:()=>fusion([[sph(.262,16,8,0,1.5),M(0,.05,-.01,-.12)],[new T.CylinderGeometry(.17,.17,.03,14),M(0,.1,.21,.12,0,0,1.05,1,1.1)]]),
  chapeau:()=>fusion([[new T.CylinderGeometry(.19,.235,.2,16),M(0,.23,-.02,-.12)],[new T.CylinderGeometry(.37,.37,.03,20),M(0,.135,-.02,-.12)]]),
  barbe:()=>fusion([[sph(.215,14,8,1.75,1.4),M(0,.01,.036,.12,0,0,1.06,1.08,1)]]),
  bras:()=>os(.068,.27),avant:()=>os(.058,.24),main:()=>sph(.068,9,7),
  dos:()=>fusion([[boite(.36,.44,.2,.07),M(0,0,0)],[boite(.26,.18,.09,.04),M(0,-.08,-.13)]]),
  cabas:()=>{const a=new T.TorusGeometry(.1,.014,5,12,Math.PI);return fusion([[boite(.12,.32,.34,.04),M(0,-.24,0)],[a,M(0,-.09,0,0,Math.PI/2)]])},
  bandou:()=>{const a=new T.TorusGeometry(.33,.018,5,24);a.scale(.78,1.05,1);return fusion([[a,M(0,.32,0,0,0,-.6)],[boite(.13,.22,.28,.05),M(.27,.0,.02)]])},
  tel:()=>boite(.1,.19,.022,.018),
};
const VET=['#2f5fb3','#1f8a83','#f2b632','#e8709a','#7a4fb0','#c02f63','#f4efe2','#3aa0d8','#26365f','#8bbf3f','#f7a8b8','#5a3b7a','#2c7a4b','#ffe08a','#6fc3e8','#a33a52'];
const BAS=['#26365f','#3b3f4d','#5b7fb8','#c8b48c','#6b4b3a','#8a8fa0','#2d5a4a','#efe6d2'];
const PEAU=['#f7cfae','#eab48c','#c98a5e','#9a6240','#6d4229','#f3c3a2','#ffdcc0'],CHEV=['#2a1c18','#4a2c1c','#7b4a2a','#c79a55','#e8c987','#8d8f99','#1b1b26','#9c3f2a','#efe9e0'];
const TETES=['court','long','chignon','afro','carre','bonnet','casquette','court','long','couettes','chapeau','chauve','court','carre'];
export function troupe(scene,n){
  const mat=new T.MeshPhongMaterial({color:0xffffff,shininess:34,specular:0x33302c}),lots={};
  const def=k=>lots[k]??={n:0,c:[],m:null,cap:0};const prend=(k,c)=>{const l=def(k);l.c.push(c);return[k,l.n++]};
  const r=alea(5607),P=[];const pick=a=>a[Math.floor(r()*a.length)];let prec='';
  for(let i=0;i<n;i++){
    let haut;do haut=pick(VET);while(haut==prec);prec=haut;const peau=pick(PEAU),bas=pick(BAS),ch=pick(CHEV),th=TETES[(i*5+Math.floor(r()*3))%TETES.length],kind=['manteau','pull','robe','pull','manteau','pull'][Math.floor(r()*6)];
    const nu=kind=='robe'&&r()<.6,sh=pick(['#2a1c18','#f4efe2','#c02f63','#26365f','#6b4b3a','#f2b632']);const p={i,ph:r()*6.28,w:.7+r()*.7,g:[],s:.86+r()*.26,large:.92+r()*.24,r:[r(),r(),r(),r()],bas};
    p.corps=prend(kind,haut);p.cu=[0,1].map(()=>prend('cuisse',nu?peau:bas));p.ti=[0,1].map(()=>prend('tibia',nu?peau:bas));p.so=[0,1].map(()=>prend('chaussure',sh));
    p.br=[0,1].map(()=>prend('bras',haut));p.av=[0,1].map(()=>prend('avant',r()<.75?haut:peau));p.ma=[0,1].map(()=>prend('main',peau));
    p.te=prend('tete',peau);p.nez=prend('nez',new T.Color(peau).multiplyScalar(.93));p.gr=prend('grogne','#221a22');p.ra=prend('ravi','#221a22');
    if(th!='chauve')p.ch=prend(th,['bonnet','casquette','chapeau'].includes(th)?pick(VET):ch);if(['court','chauve','casquette'].includes(th)&&r()<.5)p.ba=prend('barbe',th=='casquette'?ch:ch);
    if(kind=='pull'&&r()<.65){const c=pick(VET);p.bd=[.08,.24].map(()=>prend('bande',c))}if(r()<.28)p.ec=prend('echarpe',pick(VET));
    const b=r();if(b<.24)p.sac=['dos',prend('dos',pick(VET))];else if(b<.44)p.sac=['cabas',prend('cabas',pick(VET))];else if(b<.58)p.sac=['bandou',prend('bandou',pick(['#6b4b3a','#26365f','#c02f63']))];
    p.tel=prend('tel','#20222e');p.accro=r()<.42;P.push(p)}
  for(const k in lots){const l=lots[k];l.m=new T.InstancedMesh(GEO[k](),mat,l.n);l.m.frustumCulled=false;l.m.castShadow=!['grogne','ravi','nez','bande','tel'].includes(k);l.m.receiveShadow=!['grogne','ravi'].includes(k);const c=new T.Color();l.c.forEach((x,j)=>l.m.setColorAt(j,c.set(x)));scene.add(l.m)}
  const v=new T.Vector3,q=new T.Quaternion,e=new T.Euler,s=new T.Vector3,tmp=new T.Matrix4,O=new T.Matrix4().makeScale(0,0,0);
  const j=(p,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{tmp.compose(v.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),s.set(sx,sy,sz));return new T.Matrix4().multiplyMatrices(p,tmp)};
  const met=(id,m)=>lots[id[0]].m.setMatrixAt(id[1],m);
  // e : {x,z,yaw,phi,v, y, regard:[lacet,tangage], brasG/brasD:[rx,rz,coude,poids], incl, roulis, ravi, tel, cache}
  const pose=(i,a,t)=>{const p=P[i];const tout=[p.corps,...p.cu,...p.ti,...p.so,...p.br,...p.av,...p.ma,p.te,p.nez,p.gr,p.ra,p.ch,p.ba,...(p.bd||[]),p.ec,p.sac?.[1],p.tel].filter(Boolean);
    if(a.cache){for(const id of tout)met(id,O);return}
    const A=allure(a.v),mv=cl(a.v/.5),sn=Math.sin(a.phi),cs=Math.cos(a.phi),cour=cl((a.v-2)/2.5);
    const bal=Math.sin(t*p.w*2.1+p.ph),repos=(1-mv);let y=(a.y||0)*1-(1-Math.cos(A*mv*Math.abs(sn)))*L*2+cour*.05*Math.abs(cs);
    const B=j(new T.Matrix4(),a.x,0,a.z,0,a.yaw,0,p.s);const H=j(B,repos*bal*.022,L*2+.05+y,0,(a.incl||0)+cour*.2+mv*.05,sn*mv*.1,(a.roulis||0)-repos*bal*.035,p.large,1,p.large);
    met(p.corps,H);
    [1,-1].forEach((c,k)=>{const S=c*sn,C=c*cs;let th=-A*mv*S-(a.y>.02?.25*c+.2:0),kn=(.25+1.15*cl(a.v/4))*mv*Math.max(0,C)+(a.y>.02?.5:0);const J=j(B,c*.105*p.large,L*2+.05+y,0,th,0,repos*bal*.03);
      const K=j(J,0,-L,0,kn+.03);met(p.cu[k],J);met(p.ti[k],K);met(p.so[k],j(K,0,0,0,-th*.25-kn*.35,c*.16))});
    const tel=a.tel;[1,-1].forEach((c,k)=>{let rx=c*sn*mv*(.45+.5*cour),rz=c*(.16+.05*bal*repos+cour*.12),co=.22+mv*.15+cour*1.15;const o=k?a.brasG:a.brasD;
      if(tel&&c==1){const w=1-mv*.3;rx=mix(rx,-.62,w);rz=mix(rz,-.18,w);co=mix(co,1.5,w)}if(o){const w=o[3]??1;rx=mix(rx,o[0],w);rz=mix(rz,c*o[1],w);co=mix(co,o[2],w)}
      const J=j(H,c*.215,.5,0,rx,0,rz);const K=j(J,0,-.27,0,-co);met(p.br[k],J);met(p.av[k],K);const N=j(K,0,-.25,0);met(p.ma[k],N);if(c==1)met(p.tel,tel?j(N,0,-.06,.05,-.5):O)});
    const rg=a.regard||[0,0];const N=j(H,0,.66,0,rg[1]*.4,rg[0]*.35,0,1/p.large,1,1/p.large),K=j(N,0,.21,.01,rg[1]*.75+(tel?.3:0),rg[0]*.75,repos*Math.sin(t*p.w+p.ph*2)*.07+(a.pench||0),1.08);
    met(p.te,K);met(p.nez,K);met(p.gr,a.ravi?O:K);met(p.ra,a.ravi?K:O);if(p.ch)met(p.ch,K);if(p.ba)met(p.ba,K);
    if(p.bd)p.bd.forEach((b,n)=>met(b,j(H,0,[.06,.23][n],0,0,0,0,[.985,.975][n],1,[.985,.975][n])));if(p.ec)met(p.ec,j(H,0,.61,.01));
    if(p.sac){const[k,id]=p.sac;met(id,k=='dos'?j(H,0,.32,-.27):k=='cabas'?j(H,-.31,.18,0,-sn*mv*.3,0,-.1):j(H,0,0,0,-sn*mv*.08))}
    return K};
  const fin=()=>{for(const k in lots)lots[k].m.instanceMatrix.needsUpdate=true};
  return{P,pose,fin,mat}}
export const allure=v=>.16+.5*cl(v/2)+.28*cl((v-2)/4);
// Marche réelle : une simulation par plan, à 30 pas par seconde, mémorisée. plans=[{t0,init(i)->[x,z,yaw]|null,but(i,t)->{x,z,v,yaw},ecart}]
export function marche(plans,total,n,P,fps=30){const N=Math.ceil(total*fps)+2,mk=()=>new Float32Array(N*n),X=mk(),Z=mk(),Y=mk(),F=mk(),V=mk(),PL=new Int16Array(N);
  const x=new Float32Array(n),z=new Float32Array(n),y=new Float32Array(n),f=new Float32Array(n),u=new Float32Array(n),w=new Float32Array(n);let cur=-1;const dt=1/fps;for(let i=0;i<n;i++)f[i]=i*2.4;
  for(let k=0;k<N;k++){const t=k*dt;let pi=0;plans.forEach((p,j)=>{if(t>=p.t0-1e-6)pi=j});const p=plans[pi];
    if(pi!=cur){cur=pi;for(let i=0;i<n;i++){const a=p.init?.(i);if(a){x[i]=a[0];z[i]=a[1];y[i]=a[2]||0;u[i]=(a[3]||0)*Math.sin(y[i]);w[i]=(a[3]||0)*Math.cos(y[i])}}}
    const e=p.ecart??.5;const bs=[];
    for(let i=0;i<n;i++){const b=p.but(i,t,x[i],z[i]);bs.push(b);let dx=b.x-x[i],dz=b.z-z[i],d=Math.hypot(dx,dz)+1e-6,v=Math.min(b.v,d*(b.k||4));let a=dx/d*v,c=dz/d*v;
      if(d>.25)for(let j=0;j<n;j++)if(j!=i){const ex=x[i]-x[j],ez=z[i]-z[j],q=ex*ex+ez*ez,R=e*1.7;if(q<R*R&&q>1e-6){const m=Math.sqrt(q),s=(1-m/R)*1.3*Math.min(v,3);a+=ex/m*s-ez/m*s*.35;c+=ez/m*s+ex/m*s*.35}}
      const g=Math.min(1,(b.a||8)*dt);u[i]+=(a-u[i])*g;w[i]+=(c-w[i])*g}
    for(let i=0;i<n;i++){x[i]+=u[i]*dt;z[i]+=w[i]*dt}
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const ex=x[i]-x[j],ez=z[i]-z[j],q=ex*ex+ez*ez;if(q<e*e&&q>1e-7){const m=Math.sqrt(q),s=(e-m)*.25;x[i]+=ex/m*s;z[i]+=ez/m*s;x[j]-=ex/m*s;z[j]-=ez/m*s}}
    for(let i=0;i<n;i++){const v=Math.hypot(u[i],w[i]),b=bs[i];let h=v>.35?Math.atan2(u[i],w[i]):(b.yaw??y[i]);let d=((h-y[i]+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;y[i]+=cl(d,-9*dt,9*dt);const A=allure(v);f[i]+=v*dt*Math.PI/(2*2*L*P[i].s*Math.sin(A));
      const o=k*n+i;X[o]=x[i];Z[o]=z[i];Y[o]=y[i];F[o]=f[i];V[o]=v}
    PL[k]=pi}
  return(i,t)=>{const g=Math.max(0,Math.min(N-1.001,t*fps)),k=Math.floor(g+1e-4);let a=g-k;if(a<0)a=0;if(PL[k+1]!=PL[k])a=0;const o=k*n+i,q=o+n,l=B=>B[o]+(B[q]-B[o])*a;return{x:l(X),z:l(Z),yaw:l(Y),phi:l(F),v:l(V)}}}
