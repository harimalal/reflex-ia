// Le bureau du matin : matières, papier qui plie, lumière à moyenne d'échantillons (ombres douces, flou de mise au point et de mouvement réels).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
export { THREE, RoundedBoxGeometry };
export const OR='#ea5a22', ENCRE='#1f1c18', IVO='#fbf8f0';
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,k)=>a+(b-a)*k, seg=(t,a,b)=>cl((t-a)/(b-a));
export const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2, out=k=>1-Math.pow(1-k,3), inn=k=>k*k*k, back=k=>1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
export const h=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)}, hs=n=>h(n)*2-1;
export const load=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(new Error(src));i.src=src});
const W=1080,H=1920;
export const renderer=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:false,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.NoToneMapping;renderer.localClippingEnabled=true;
export const scene=new THREE.Scene();scene.background=new THREE.Color('#cbb99c');
export const cam=new THREE.PerspectiveCamera(36,W/H,.05,80);
// soleil du matin, à travers les croisillons d'une fenêtre
export const SUN={dir:new THREE.Vector3(-.62,.62,-.5).normalize(),force:3.3,rayon:.030,cible:new THREE.Vector3(),taille:7.5,croisee:1,decal:[0,0]};
const sun=new THREE.DirectionalLight('#fff3e2',1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.012;sun.shadow.radius=1.5;scene.add(sun,sun.target);
export const CIEL={force:1.9,col:'#f4f5f8',haut:null};
const sky=new THREE.DirectionalLight('#e9eefb',1);sky.castShadow=true;sky.shadow.mapSize.set(1024,1024);sky.shadow.bias=-.001;sky.shadow.normalBias=.03;sky.shadow.radius=4;scene.add(sky,sky.target);
export const amb=new THREE.HemisphereLight('#fffdf8','#e4d8c6',.62);scene.add(amb);
const croisee=new THREE.Group();{const m=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
 const bar=(x,y,w,hh)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,hh,.1),m);o.position.set(x,y,0);o.castShadow=true;croisee.add(o)};
 for(const x of[-1.75,0,1.75])bar(x,0,.2,9);for(const y of[-2.6,-.2,2.2])bar(0,y,3.6,.17);bar(-6.8,0,10,16);bar(6.8,0,10,16);bar(0,8.6,24,10);bar(0,-9,24,12)}scene.add(croisee);
// environnement discret pour les reflets
{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#fff8ea');gr.addColorStop(.55,'#d9c7a6');gr.addColorStop(1,'#a8845a');g.fillStyle=gr;g.fillRect(0,0,256,128);g.fillStyle='#fff';g.fillRect(30,18,22,44);g.fillRect(56,18,22,44);
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;scene.environment=new THREE.PMREMGenerator(renderer).fromEquirectangular(t).texture;scene.environmentIntensity=.22}
// --- accumulation
const opt={type:THREE.HalfFloatType,depthBuffer:true};const A=new THREE.WebGLRenderTarget(W,H,opt),B=new THREE.WebGLRenderTarget(W,H,{type:THREE.FloatType,depthBuffer:false,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
const qs=new THREE.Scene(),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qv='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const add=new THREE.ShaderMaterial({uniforms:{a:{value:A.texture},k:{value:1}},vertexShader:qv,fragmentShader:'uniform sampler2D a;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(min(texture2D(a,u).rgb,vec3(6.))*k,1.);}',blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,depthTest:false,depthWrite:false});
export const POST={exp:{value:1.30},vig:{value:.09},f:{value:0}};
const fin=new THREE.ShaderMaterial({uniforms:{a:{value:B.texture},exp:POST.exp,vig:POST.vig,f:POST.f},vertexShader:qv,fragmentShader:`uniform sampler2D a;uniform float exp,vig,f;varying vec2 u;
 float r(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+f)*43758.5453);}
 vec3 neu(vec3 c){float s=.76,d=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<s)return c;float D=1.-s;float n=1.-D*D/(p+D-s);c*=n/p;float g=1.-1./(d*(p-n)+1.);return mix(c,vec3(n),g);}
 void main(){vec3 c=texture2D(a,u).rgb*exp;vec2 q=(u-.5)*vec2(1.,1.15);c*=1.-vig*smoothstep(.25,.75,length(q))*1.4;c*=vec3(.965,1.,1.085);float l=dot(c,vec3(.25,.65,.1));c=max(mix(vec3(l),c,1.10),0.);c=neu(c);c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));c+=(r(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(c,1.);}`,depthTest:false,depthWrite:false});
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),add);quad.frustumCulled=false;qs.add(quad);
const vdc=(i,b)=>{let r=0,f=1/b;while(i>0){r+=f*(i%b);i=Math.floor(i/b);f/=b}return r};
export const vue={pos:new THREE.Vector3(),cible:new THREE.Vector3(),fov:36,ouv:.04,roll:0};
export function image(t,maj,N,obt=1/85){renderer.autoClear=true;
 for(let i=0;i<N;i++){const a=vdc(i+1,2),b=vdc(i+1,3),c=vdc(i+1,5),d=vdc(i+1,7);
  maj(t+obt*(i+.5)/N-obt/2);
  cam.fov=vue.fov;cam.updateProjectionMatrix();cam.position.copy(vue.pos);cam.up.set(0,1,0);cam.lookAt(vue.cible);cam.rotateZ(vue.roll);cam.updateMatrixWorld();
  const R=vue.ouv*Math.sqrt(a),th=b*6.2832,dx=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),dy=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1);
  // décalage de lentille : translation + cisaillement (le plan net reste net)
  const D=vue.pos.distanceTo(vue.cible),lx=R*Math.cos(th),ly=R*Math.sin(th);cam.position.addScaledVector(dx,lx).addScaledVector(dy,ly);cam.updateMatrixWorld();
  const hh=2*D*Math.tan(vue.fov*Math.PI/360);cam.setViewOffset(W,H,-lx/hh*H+(c-.5),ly/hh*H+(d-.5),W,H);
  const s=SUN,u=new THREE.Vector3(-s.dir.z,0,s.dir.x).normalize(),v=new THREE.Vector3().crossVectors(s.dir,u);const rr=s.rayon*Math.sqrt(c),ph=d*6.2832;
  const dir=s.dir.clone().addScaledVector(u,rr*Math.cos(ph)).addScaledVector(v,rr*Math.sin(ph)).normalize();
  sun.target.position.copy(s.cible);sun.position.copy(s.cible).addScaledVector(dir,18);sun.intensity=s.force;Object.assign(sun.shadow.camera,{left:-s.taille,right:s.taille,top:s.taille,bottom:-s.taille,near:.5,far:40});sun.shadow.camera.updateProjectionMatrix();
  croisee.visible=!!s.croisee;croisee.position.copy(s.cible).addScaledVector(s.dir,11).addScaledVector(u,s.decal[0]).addScaledVector(v,s.decal[1]);croisee.lookAt(s.cible);
  const z=Math.sqrt(1-a*.86),q=Math.sqrt(1-z*z),e=b*6.2832+.4;let sd=new THREE.Vector3(q*Math.cos(e),z,q*Math.sin(e));if(CIEL.haut)sd.applyQuaternion(CIEL.haut);
  sky.target.position.copy(s.cible);sky.position.copy(s.cible).addScaledVector(sd,18);sky.color.set(CIEL.col);sky.intensity=CIEL.force;Object.assign(sky.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:40});sky.shadow.camera.updateProjectionMatrix();
  renderer.setRenderTarget(A);renderer.clear();renderer.render(scene,cam);cam.clearViewOffset();
  renderer.setRenderTarget(B);renderer.autoClear=false;if(!i){renderer.setClearColor(0,0);renderer.clear()}quad.material=add;add.uniforms.k.value=1/N;renderer.render(qs,qc);renderer.autoClear=true}
 renderer.setRenderTarget(null);quad.material=fin;POST.f.value=(t*37)%10;renderer.render(qs,qc)}
// --- matières
export const T={};
export async function matieres(){const [ch,ma]=await Promise.all([load('tex/chene.jpg'),load('tex/matin.jpg')]);T.matinImg=ma;
 const tx=(im,rx=1,ry=1)=>{const t=new THREE.Texture(im);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;t.needsUpdate=true;return t};T.chene=tx(ch,2.2,2.2);T.chene1=tx(ch,.8,.8);T.chene2=tx(ch,.5,.25);T.matin=tx(ma);
 // plis et grain du papier, en relief
 const c=document.createElement('canvas');c.width=700;c.height=990;const g=c.getContext('2d');const im=g.createImageData(700,990);const P=[];for(let i=0;i<46;i++)P.push([h(i)*700,h(i+50)*990,hs(i+99)*.13,hs(i+133)*.13]);
 for(let y=0;y<990;y++)for(let x=0;x<700;x++){let b=1e9,k=0;for(let i=0;i<46;i++){const e=(x-P[i][0])**2+(y-P[i][1])**2;if(e<b){b=e;k=i}}
  let v=128+(x-P[k][0])*P[k][2]+(y-P[k][1])*P[k][3]+(Math.random()-.5)*7;for(const f of[330,660]){v-=26*Math.exp(-Math.abs(y-f)/3.2)}const o=(y*700+x)*4;im.data[o]=im.data[o+1]=im.data[o+2]=v;im.data[o+3]=255}
 g.putImageData(im,0,0);const g2=document.createElement('canvas');g2.width=700;g2.height=990;const q=g2.getContext('2d');q.filter='blur(1.6px)';q.drawImage(c,0,0);T.plis=new THREE.CanvasTexture(g2)}
export const bois=(t=T.chene,c='#ffffff',o={})=>new THREE.MeshStandardMaterial({map:t,color:c,roughness:.62,bumpMap:t,bumpScale:.6,...o});
export const maille=(g,m,o)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=true;if(o)o.add(x);return x};
// --- papier : le verso laisse deviner l'encre
export function papier(tex,w,hh,o={}){const m=new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide,roughness:.86,bumpMap:T.plis,bumpScale:o.relief??1.6,envMapIntensity:.5});
 m.onBeforeCompile=s=>{s.uniforms.tr=m.userData.tr={value:o.trans||0};s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float tr;\nvoid main() {').replace('#include <map_fragment>',`vec4 tc=texture2D(map,vMapUv);vec3 pa=vec3(.99,.985,.965);if(gl_FrontFacing)diffuseColor.rgb=tc.rgb*pa;else diffuseColor.rgb=mix(pa,tc.rgb*pa,.16);`).replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=mix(pa,tc.rgb*pa,.9)*vec3(1.,.93,.8)*tr;`)};
 const geo=new THREE.PlaneGeometry(w,hh,o.nx||18,o.ny||26);const me=maille(geo,m);me.userData.base=geo.attributes.position.array.slice();me.userData.w=w;me.userData.h=hh;return me}
export function plier(me,f){const p=me.geometry.attributes.position,b=me.userData.base;for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1];p.setZ(i,f(x/me.userData.w,y/me.userData.h))}p.needsUpdate=true;me.geometry.computeVertexNormals()}
// --- textures de feuille : page + étiquette d'ancien nom + surligneur + tampon orange
export function toile(w,hh,dess){const c=document.createElement('canvas');c.width=w;c.height=hh;const g=c.getContext('2d');dess(g,w,hh);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.userData={g,c};return t}
export function etiquette(g,txt,x,y,s=64,rot=0,inv=false){g.save();g.translate(x,y);g.rotate(rot+(inv?Math.PI:0));g.font=`500 ${s}px DM`;const w=g.measureText(txt).width+s*.9,H=s*1.6;g.shadowColor='#0006';g.shadowBlur=9;g.shadowOffsetY=inv?-4:4;g.fillStyle='#fffdf6';g.fillRect(-w/2,-H/2,w,H);g.shadowColor='transparent';g.fillStyle='#8d887c';g.fillRect(-w/2,-H/2,s*.16,H);g.fillStyle=ENCRE;g.textBaseline='middle';g.textAlign='center';g.fillText(txt,s*.08,s*.04);g.restore()}
export function encre(g,x,y,rot,lignes,s,al=1){const L=document.createElement('canvas');L.width=900;L.height=640;const q=L.getContext('2d');q.translate(450,320);q.font=`500 ${s}px DM`;const w=Math.max(...lignes.map(l=>q.measureText(l).width))+s*1.1,H=lignes.length*s*1.26+s*.9;q.strokeStyle=q.fillStyle=OR;q.lineWidth=s*.13;q.strokeRect(-w/2,-H/2,w,H);q.textBaseline='middle';q.textAlign='left';lignes.forEach((l,i)=>{q.fillText(l,-w/2+s*.55,(i-(lignes.length-1)/2)*s*1.26);q.lineWidth=s*.035;q.strokeText(l,-w/2+s*.55,(i-(lignes.length-1)/2)*s*1.26)});
 q.globalCompositeOperation='destination-out';for(let i=0;i<900;i++){q.globalAlpha=h(i+7)*.5;q.beginPath();q.arc(hs(i*3)*w/2,hs(i*3+1)*H/2,h(i*3+2)*2.2,0,7);q.fill()}
 g.save();g.globalAlpha=al;g.globalCompositeOperation='multiply';g.translate(x,y);g.rotate(rot);g.drawImage(L,-450,-320);g.restore()}
export const nom=d=>d.lignes;
// --- le tampon
export function tampon(){const g=new THREE.Group();const lac=new THREE.MeshPhysicalMaterial({map:T.chene2,color:'#7a4a30',roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),lai=new THREE.MeshStandardMaterial({color:'#c79a4b',metalness:.95,roughness:.3,envMapIntensity:3}),gom=new THREE.MeshStandardMaterial({color:'#3a2b26',roughness:.9});
 const p=[[0,0],[.21,0],[.2,.07],[.14,.16],[.115,.34],[.15,.5],[.235,.68],[.255,.85],[.2,1.02],[.1,1.1],[0,1.115]].map(a=>new THREE.Vector2(...a));const c=new THREE.SplineCurve(p).getPoints(50);
 const ma=maille(new THREE.LatheGeometry(c,48),lac,g);ma.position.y=.42;const co=maille(new THREE.CylinderGeometry(.23,.25,.09,40),lai,g);co.position.y=.4;const b=maille(new RoundedBoxGeometry(1.5,.27,.66,4,.05),bois(T.chene2,'#cdb497'),g);b.position.y=.22;const r=maille(new THREE.BoxGeometry(1.44,.09,.6),gom,g);r.position.y=.045;return g}
export function bureau(){const m=maille(new THREE.PlaneGeometry(26,26),bois(T.chene,'#f3efea'));m.rotation.x=-Math.PI/2;m.castShadow=false;scene.add(m);return m}
export function decor(){const m=new THREE.Mesh(new THREE.PlaneGeometry(9.2,9.2*1040/768),new THREE.MeshBasicMaterial({color:new THREE.Color(1.34,1.34,1.40)}));const t=T.matin.clone();t.repeat.set(1,1010/1376);t.offset.set(0,1-1010/1376);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.needsUpdate=true;m.material.map=t;scene.add(m);return m}
