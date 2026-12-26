// Moteur du n°42 : une page de contrat géante, des lettres en relief, de l'encre et du surligneur, profondeur de champ.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
export { THREE, RoundedBoxGeometry };
export const W=+(new URLSearchParams(location.search).get('w')||1080),H=W*16/9,INK='#151a33',BLEU='#1b36c4',FLUO=[1.02,.93,.02];
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), k01=(t,a,b)=>cl((t-a)/(b-a)), mix=(a,b,k)=>a+(b-a)*k;
export const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, out=x=>1-Math.pow(1-x,3), inn=x=>x*x*x;
export const spring=(x,f=3.2,d=6)=>x<=0?0:1-Math.exp(-d*x)*Math.cos(f*2*Math.PI*x);
export function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
let G,R,env,cookie,fibre,flou; const IM={};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const img=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s});
export async function init(canvas){
  for(const [n,u] of [['FrBody','FrBody'],['FrBold','FrBold'],['FrBlack','FrBlack'],['Main','caveat-latin-wght-normal'],['Grot','schibsted-grotesk-latin-wght-normal']]){
    const f=new FontFace(n,`url(fonts/${u}.woff2)`,(n==='Main'||n==='Grot')?{weight:'400 900'}:{});await f.load();document.fonts.add(f)}
  G=await (await fetch('glyphs.json')).json();
  for(const n of ['stylo','surligneur','doigt'])IM[n]=await img(`tex/${n}.png`);
  R=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(W,H,false);
  R.toneMapping=THREE.NoToneMapping;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.VSMShadowMap;
  env=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
  // lumière du jour à travers une fenêtre : montants + feuillage, flous
  {const a=cv(1024,1024),g=a.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1024,1024);g.fillStyle='#000';
   g.save();g.translate(512,512);g.rotate(.32);for(const x of[-430,-60,310])g.fillRect(x,-900,46,1800);g.fillRect(-900,-330,1800,40);g.fillRect(-900,300,1800,40);g.restore();
   const r=rng(7);for(let i=0;i<46;i++){const x=640+r()*420,y=20+r()*420,s=22+r()*46;g.save();g.translate(x,y);g.rotate(r()*6);g.beginPath();g.ellipse(0,0,s,s*.36,0,0,7);g.fill();g.restore()}
   const b=cv(1024,1024),h=b.getContext('2d');h.filter='blur(13px)';h.drawImage(a,0,0);h.filter='none';h.globalAlpha=.5;h.fillStyle='#fff';h.fillRect(0,0,1024,1024);
   cookie=new THREE.CanvasTexture(b);cookie.colorSpace=THREE.NoColorSpace}
  {const n=512,c=cv(n,n),g=c.getContext('2d'),d=g.createImageData(n,n),r=rng(5);for(let i=0;i<n*n;i++){const v=118+r()*20;d.data.set([v,v,v,255],i*4)}g.putImageData(d,0,0);
   g.globalAlpha=.16;for(let i=0;i<1500;i++){g.strokeStyle=r()>.5?'#fff':'#000';g.lineWidth=.6+r()*1.2;const x=r()*n,y=r()*n,a=r()*7,l=8+r()*26;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+r()*6,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
   fibre=new THREE.CanvasTexture(c);fibre.wrapS=fibre.wrapT=THREE.RepeatWrapping}
  post();
}
// ---------- page : surface plate qui se relève au fond comme une falaise de papier
export class Page{
  constructor(sc,o={}){Object.assign(this,{x0:-13,x1:13,s0:-15,s1:26,sc:9,R:5,th:62*Math.PI/180,ppu:128,onde:.0},o);this.scene=sc;
    this.c=cv((this.x1-this.x0)*this.ppu,(this.s1-this.s0)*this.ppu);const g=this.g=this.c.getContext('2d');
    g.fillStyle='#fbfaf5';g.fillRect(0,0,this.c.width,this.c.height);
    const r=rng(11);for(let i=0;i<90;i++){const x=r()*this.c.width,y=r()*this.c.height,s=200+r()*700,q=g.createRadialGradient(x,y,0,x,y,s);const w=r()>.5;q.addColorStop(0,w?'rgba(255,253,246,.10)':'rgba(214,205,186,.07)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-s,y-s,2*s,2*s)}}
  fr(s){const{sc,R,th}=this;if(s<sc)return[0,s,0];const L=R*th;if(s<sc+L){const a=(s-sc)/R;return[R*(1-Math.cos(a)),sc+R*Math.sin(a),a]}
    const e=s-sc-L;return[R*(1-Math.cos(th))+e*Math.sin(th),sc+R*Math.sin(th)+e*Math.cos(th),th]}
  X(x){return(x-this.x0)*this.ppu} Y(s){return(this.s1-s)*this.ppu}
  place(o,x,s,lift=0){const[y,z,a]=this.fr(s);const n=new THREE.Group();n.position.set(x,y+Math.cos(a)*lift,-z+Math.sin(a)*lift);n.rotation.x=-Math.PI/2+a;n.add(o);this.scene.add(n);return n}
  // texte imprimé, justifié, qui contourne les trous [x0,x1,s0,s1]
  corps(o={}){const{x0=-8.6,x1=8.6,s0=this.s0,s1=this.s1,t=.46,pas=.74,trous=[],coul='#23273d',debut=0}=o,g=this.g;const mots=(o.texte||CONTRAT).split(' '),lignes=[];let i=debut;
    g.fillStyle=coul;g.textBaseline='alphabetic';
    for(let s=s1;s>s0;s-=pas){if(trous.some(h=>s>h[2]-.1&&s<h[3]+.1&&h[0]<=x0&&h[1]>=x1))continue;const h=trous.find(h=>s>h[2]-.1&&s<h[3]+.1);const segs=h?[[x0,h[0]-.3],[h[1]+.3,x1]].filter(a=>a[1]-a[0]>1.6):[[x0,x1]];
      for(const[a,b]of segs){if(mots[i%mots.length]==='¶'){i++;if(mots[i%mots.length].startsWith('Article')){let ti='';while(mots[i%mots.length]!=='¶')ti+=mots[i++%mots.length]+' ';i++;g.font=`${t*1.12*this.ppu}px FrBold`;g.fillText(ti,this.X(a),this.Y(s));continue}}
        g.font=`${t*this.ppu}px FrBody`;const l=[];let w=0;const sp=g.measureText(' ').width,W=(b-a)*this.ppu;let fin=false;
        while(true){const m=mots[i%mots.length];if(m==='¶'){fin=true;break}const mw=g.measureText(m).width;if(w+mw+(l.length?sp:0)>W)break;w+=mw+(l.length?sp:0);l.push([m,mw]);i++}
        const ex=fin||l.length<2?0:(W-w)/(l.length-1);let x=this.X(a);const mm=[];for(const[m,mw]of l){g.fillText(m,x,this.Y(s));mm.push([m,x/this.ppu+this.x0,(x+mw)/this.ppu+this.x0]);x+=mw+sp+ex}lignes.push([s,mm]);if(o.une&&i>=mots.length)return lignes}}return lignes}
  // rectangles à surligner pour une phrase imprimée
  phrase(lignes,ph){const q=ph.split(' '),w=[];lignes.forEach(([s,mm])=>mm.forEach(m=>w.push([s,...m])));for(let i=0;i<w.length;i++)if(q.every((m,k)=>w[i+k]&&w[i+k][1]===m)){const r=[];for(let k=0;k<q.length;k++){const[s,,a,b]=w[i+k],d=r[r.length-1];if(d&&d[0]===s)d[2]=b;else r.push([s,a,b])}return r}console.error('phrase absente',ph);return[]}
  ecrit(txt,x,s,t,o={}){const g=this.g;g.font=`${o.gr||''} ${t*this.ppu}px ${o.f||'FrBold'}`;g.fillStyle=o.c||INK;g.textAlign=o.al||'left';g.textBaseline='alphabetic';g.fillText(txt,this.X(x),this.Y(s));const w=g.measureText(txt).width/this.ppu;g.textAlign='left';return w}
  trait(x0,x1,s,e=.03,c=INK,d){const g=this.g;g.strokeStyle=c;g.lineWidth=e*this.ppu;g.setLineDash(d?d.map(v=>v*this.ppu):[]);g.beginPath();g.moveTo(this.X(x0),this.Y(s));g.lineTo(this.X(x1),this.Y(s));g.stroke();g.setLineDash([])}
  pose(){const n=150,ge=new THREE.PlaneGeometry(1,1,1,n),p=ge.attributes.position,u=ge.attributes.uv;
    for(let i=0;i<p.count;i++){const v=u.getY(i),s=mix(this.s0,this.s1,v),x=mix(this.x0,this.x1,u.getX(i)),[y,z]=this.fr(s);p.setXYZ(i,x,y,-z)}ge.computeVertexNormals();
    const t=new THREE.CanvasTexture(this.c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
    const f=fibre.clone();f.repeat.set(9,9*(this.s1-this.s0)/(this.x1-this.x0));f.needsUpdate=true;
    const m=new THREE.Mesh(ge,new THREE.MeshStandardMaterial({map:t,bumpMap:f,bumpScale:1.1,roughness:.94,metalness:0,envMapIntensity:.55,side:THREE.DoubleSide}));m.receiveShadow=true;this.scene.add(m);this.mesh=m;return m}
}
// ---------- scène et lumière du jour
export function monde(o={}){const s=new THREE.Scene();s.environment=env;s.environmentIntensity=o.env??.2;s.background=new THREE.Color(o.fond||'#cfd8e2');
  const l=new THREE.SpotLight('#fffaf2',o.soleil??3.15,0,o.ouv??.66,.3,0);l.position.set(...(o.lum||[-20,25,-9]));l.target.position.set(...(o.vers||[0,0,-3]));l.castShadow=true;l.map=cookie;
  l.shadow.mapSize.set(2048,2048);l.shadow.camera.near=8;l.shadow.camera.far=70;l.shadow.radius=o.rad??5;l.shadow.blurSamples=14;l.shadow.bias=-.0004;s.add(l,l.target);
  s.add(new THREE.HemisphereLight('#e6eeff','#fff7ec',o.ciel??.86));s.userData.l=l;return s}
export const encre=(c=INK,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.4,metalness:0,envMap:env,envMapIntensity:.62,...o});
export const panneau=()=>encre('#0b1a96',{roughness:.7,envMapIntensity:.12});
export const acier=()=>new THREE.MeshStandardMaterial({color:'#c9ced6',roughness:.22,metalness:1,envMap:env,envMapIntensity:1.1});
// ---------- lettres en relief : cap = hauteur de capitale, origine = milieu de la ligne de base
const geo={};
function lettre(c,cap,ep,bis){const k=[c,cap,ep,bis].join();if(geo[k])return geo[k];const q=cap/.7,sp=new THREE.ShapePath();
  for(const[o,a]of G[c].c){const p=a.map(v=>v.map(z=>z*q));if(o==='m')sp.moveTo(...p[0]);else if(o==='l')sp.lineTo(...p[0]);else if(o==='q')sp.quadraticCurveTo(...p[0],...p[1]);else if(o==='c')sp.bezierCurveTo(...p[0],...p[1],...p[2])}
  const ge=new THREE.ExtrudeGeometry(sp.toShapes(false),{depth:ep,bevelEnabled:bis>0,bevelThickness:bis,bevelSize:bis*.7,bevelOffset:-bis*.7,bevelSegments:2,curveSegments:7});return geo[k]=ge}
export function largeur(t,cap,ser=0){return[...t].reduce((a,c)=>a+(c===' '?.24:G[c].w)*cap/.7+ser,0)-ser}
export function rang(t,cap,mat,o={}){const{ep=cap*.16,bis=cap*.022,ser=.02*cap,al='c'}=o,g=new THREE.Group();let x=al==='c'?-largeur(t,cap,ser)/2:0;const deb=x;g.L=[];
  for(const c of t){const w=(c===' '?.24:G[c].w)*cap/.7;if(c!==' '){const m=new THREE.Mesh(lettre(c,cap,ep,bis),mat);m.castShadow=m.receiveShadow=true;const p=new THREE.Group();p.position.x=x;p.add(m);g.add(p);p.m=m;p.w=w;p.x0=x;g.L.push(p)}x+=w+ser}g.larg=x-ser-deb;return g}
// tige d'acier et ressorts : la charnière du piège
export function charniere(l,r=.045){const g=new THREE.Group(),a=acier(),t=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l+1.1,14),a);t.rotation.z=Math.PI/2;g.add(t);
  for(const s of[-1,1]){const p=[];for(let i=0;i<=150;i++){const u=i/150;p.push(new THREE.Vector3(s*(l/2+.06+u*.44),Math.cos(u*Math.PI*14)*.15,Math.sin(u*Math.PI*14)*.15))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),260,.024,7),a);g.add(m)}
  g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.position.z=.07;return g}
// ---------- encre et surligneur : multiplient le papier, se dévoilent de gauche à droite
const VS='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
function decalque(w,h,map,coul,feutre){const m=new THREE.ShaderMaterial({uniforms:{map:{value:map},c:{value:new THREE.Color().setRGB(...coul)},p:{value:1},w:{value:w},h:{value:h}},vertexShader:VS,
  fragmentShader:feutre?`uniform vec3 c;uniform float p,w,h;varying vec2 v;float n(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}float s(float x,float k){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(n(vec2(i,k)),n(vec2(i+1.,k)),f);}
   void main(){float X=v.x*w,Y=v.y;float e=.045*(s(X*1.7,1.)-.5)+.02*(s(X*7.,2.)-.5);float b=smoothstep(.02,.035,Y+e)*smoothstep(.02,.035,1.-Y+e);float d=p*w-X+.16*(s(Y*5.,4.)-.5)+(Y-.5)*.25*h;float a=b*smoothstep(0.,.03,d)*smoothstep(.0,.03,X-.1*s(Y*5.,9.)-(Y)*.12*h);
   float st=.90+.10*s(Y*26.,3.)+.05*(s(X*2.,6.)-.5);float bord=1.-.10*(smoothstep(.14,.0,Y)+smoothstep(.86,1.,Y))-.07*smoothstep(.22,.0,d);vec3 k=mix(vec3(1.),c*bord,st);gl_FragColor=vec4(mix(vec3(1.),k,a),1.);}`
  :`uniform sampler2D map;uniform vec3 c;uniform float p,w;varying vec2 v;void main(){float a=texture2D(map,v).a*smoothstep(0.,.05,p*w*1.02-v.x*w);gl_FragColor=vec4(mix(vec3(1.),c,a*.96),1.);}`,
  blending:THREE.MultiplyBlending,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);q.set=p=>{m.uniforms.p.value=p;q.visible=p>.001};q.w=w;q.h=h;return q}
export const surligne=(w,h)=>decalque(w,h,null,FLUO,true);
export function manuscrit(t,taille,coul=BLEU,gr=700){const q=150,c=cv(8,8);let g=c.getContext('2d');const f=`${gr} ${taille*q}px Main`;g.font=f;const w=g.measureText(t).width/q+taille*.3;c.width=Math.min(4096,w*q);c.height=taille*1.5*q;g=c.getContext('2d');g.font=f;g.textBaseline='alphabetic';g.fillText(t,taille*.12*q,taille*1.02*q);
  const x=new THREE.CanvasTexture(c);x.anisotropy=8;return decalque(w,taille*1.5,x,new THREE.Color(coul).toArray(),false)}
// ---------- mains photographiées, ancrées à leur pointe
const PT={stylo:[211,728],surligneur:[268,681],doigt:[200,902]};
export function main(n,larg,teinte=1){const i=IM[n],t=new THREE.Texture(i);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;const w=larg,h=larg*i.height/i.width,ge=new THREE.PlaneGeometry(w,h);ge.translate(w/2-PT[n][0]/i.width*w,-h/2+PT[n][1]/i.height*h,0);
  const m=new THREE.Mesh(ge,new THREE.MeshBasicMaterial({map:t,alphaTest:.42,side:THREE.DoubleSide,color:new THREE.Color(teinte,teinte*.985,teinte*.96)}));m.castShadow=true;const g=new THREE.Group();g.add(m);g.m=m;
  g.vise=(cam,rot=0)=>{g.quaternion.copy(cam.quaternion);m.rotation.z=rot};return g}
// ---------- rendu final : profondeur de champ, courbe douce, grain
let rt,qs,qm,qc;
function post(){rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:4,depthTexture:new THREE.DepthTexture(W,H,THREE.UnsignedIntType)});qs=new THREE.Scene();qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  qm=new THREE.ShaderMaterial({uniforms:{c:{value:rt.texture},d:{value:rt.depthTexture},n:{value:1},f:{value:100},foc:{value:20},ap:{value:20},sd:{value:0},voile:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`#define K ${(W/1080).toFixed(4)}
  uniform sampler2D c,d;uniform float n,f,foc,ap,sd,voile;varying vec2 v;
  float z(vec2 u){float x=texture2D(d,u).x;return n*f/(f-x*(f-n));}float coc(float q){return min(ap*K*max(0.,abs(q-foc)-foc*.045)/q,24.*K);}
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+sd)*43758.5453);}
  void main(){vec2 px=1./vec2(${W}.,${H}.);float z0=z(v),r0=coc(z0);vec3 a=texture2D(c,v).rgb;float w=1.;float an=h(v*917.)*6.283;
   for(int i=1;i<=40;i++){float r=sqrt(float(i)/40.)*24.*K;an+=2.39996;vec2 u=v+vec2(cos(an),sin(an))*r*px;float zs=z(u),rs=coc(zs);float R=zs<z0?rs:min(rs,r0);float k=smoothstep(r-1.8*K,r+1.8*K,R)*(576.*K*K/max(R*R,30.*K*K))*.09;a+=texture2D(c,u).rgb*k;w+=k;}
   a/=w;a=mix(a,vec3(1.),voile);
   a=max(a,0.);vec3 q=vec3(.82);a=mix(a,q+.18*(1.-exp(-(a-q)/.18)),step(q,a));
   vec2 e=v-.5;a*=1.-.16*dot(e,e)*dot(vec2(1.,.8),vec2(1.));
   a=mix(12.92*a,1.055*pow(a,vec3(1./2.4))-.055,step(.0031308,a));a=(a-.5)*1.1+.5;a+=(h(v*331.)-.5)*.022;gl_FragColor=vec4(a,1.);}`,depthTest:false,depthWrite:false});
  qs.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),qm))}
export function rend(s,cam,o){R.setRenderTarget(rt);R.render(s,cam);const u=qm.uniforms;u.n.value=cam.near;u.f.value=cam.far;u.foc.value=o.foc;u.ap.value=o.ap??26;u.sd.value=(o.t*30%97)*.37;u.voile.value=o.voile||0;R.setRenderTarget(null);R.render(qs,qc)}
export function jette(s){s.traverse(m=>{if(m.isMesh){if(m.material.map)m.material.map.dispose?.();if(m.material.bumpMap)m.material.bumpMap.dispose();if(m.material.uniforms?.map?.value)m.material.uniforms.map.value.dispose();m.material.dispose()}});s.userData.l?.shadow.map?.dispose()}
export const camera=()=>new THREE.PerspectiveCamera(36,W/H,1,140);
// caméra en orbite : cible, distance, hauteur (°), cap (°)
export function orb(c,x,y,z,d,p,a=0,roul=0){p*=Math.PI/180;a*=Math.PI/180;c.position.set(x+d*Math.cos(p)*Math.sin(a),y+d*Math.sin(p),z+d*Math.cos(p)*Math.cos(a));c.lookAt(x,y,z);c.rotateZ(roul*Math.PI/180);c.updateMatrixWorld();return d}
export const COURT=`¶ Article 1. Objet ¶ L’entretien du local. ¶ Article 2. Durée ¶ Douze mois, dès la signature. ¶ Article 3. Prix ¶ Vingt-neuf euros par mois. ¶ Article 4. Reconduction ¶ À la fin de la période, le contrat repart pour un an de plus, aux mêmes conditions. ¶ Article 5. Arrêt ¶ Le client écrit trois mois avant la fin de la période. ¶ Article 6. Somme due ¶ En cas d’arrêt, les mois qui restent sont dus en entier par le client. ¶ Article 7. Évolution ¶ Le prix peut évoluer, le client en est informé sur la page des conditions générales. ¶`;
export const CONTRAT=`¶ Article 1. Objet ¶ Le présent contrat fixe les conditions dans lesquelles la société Belvédère, dénommée « le prestataire », met à la disposition du client un service d’entretien mensuel. Le client reconnaît avoir reçu un exemplaire des présentes conditions. ¶ Article 2. Durée ¶ Le contrat est conclu pour une première période de douze mois, à compter de la date de signature portée au bas de la dernière page. ¶ Article 3. Prix et paiement ¶ Le prix de l’abonnement est de vingt-neuf euros par mois. Il est prélevé le cinq de chaque mois sur le compte indiqué par le client. Tout mois commencé est dû en entier. ¶ Article 4. Reconduction ¶ Sans lettre reçue trois mois avant la fin de la période en cours, le contrat repart pour une nouvelle période de douze mois, aux mêmes conditions. ¶ Article 5. Arrêt du contrat ¶ Le client qui met fin au contrat avant son terme reste redevable des mensualités restantes jusqu’à la fin de la période en cours. ¶ Article 6. Évolution du service ¶ Le prestataire peut faire évoluer ses prix et ses services. Le client en est informé sur la page des conditions générales. ¶ Article 7. Interventions ¶ Les interventions ont lieu du lundi au vendredi, de neuf heures à dix-huit heures, sur rendez-vous pris au moins quarante-huit heures à l’avance. ¶ Article 8. Matériel ¶ Le matériel prêté au client reste la propriété du prestataire. Il est rendu en bon état dans les quinze jours qui suivent la fin du contrat. ¶ Article 9. Communication ¶ Les échanges se font par écrit, aux adresses indiquées en première page. Le client signale tout changement d’adresse.`;
