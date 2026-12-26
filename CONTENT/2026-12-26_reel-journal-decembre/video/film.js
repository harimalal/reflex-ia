import {rendre,DZ,trait,soleilY,voile,THREE,cl,mix,seg,io,out,inn,pose,X,Y,init,scene,camera,renderer,Feuille,encre,cam,tex,taille,matiere,idx} from './papier.js';
const noms=['machine','main_g','main_d','doigt','geste','tasse','cis_a','cis_b','une','c4','c3','c2','c1','c1v','bandeau4','annG','annD','tit4','annonce','essai4','essai3','essai2','essai1','off4','off3','off2','off1','off1b','titre','mode','patron','ext_face','ext','carte','plan','tit2','tel','bul1','bul2','fond1','fondP','tit1','mail','mailtxt','ruban','parles','coupon','scotch','cv3','past','uneC','rep','reptxt','tampon'];
const TOUCHES=[[6],[6],[6],[3]].flatMap(([n],i)=>Array.from({length:n},(_,j)=>`k${i}_${j}`));
import {S,SUB} from './temps.js';
const E={};let G={};
const F=(n,o)=>new Feuille(n,o);
function groupe(nom,fn){const g=new THREE.Group();scene.add(g);G[nom]=g;const P=o=>({...o,parent:g});fn(P,g)}
function lisse(f){f.m.castShadow=false;return f}


function monter(){
  groupe('une',(P,g)=>{
    E.une=voile(lisse(F('une',P({nx:40,ny:4,ajour:false}))),'#f6eedd',.565);E.ti=encre(F('titre',P({nx:40,ny:12,ajour:false,mat:{transparent:true,depthWrite:false}})),idx._ti);
    E.mach=F('machine',P({w:900,bombe:16}));E.mg=F('main_g',P({w:400,bombe:22}));E.md=F('main_d',P({w:400,bombe:22}));
    E.tasse=F('tasse',P({w:1120,bombe:22}));E.parles=F('parles',P({w:890,bombe:20}));E.coupon=F('coupon',P({w:880,bombe:14}));E.tr5=trait([[-330,-157],[-120,-149],[110,-154],[345,-146]],11,E.coupon,20);
    E.couv=null;
  });
  groupe('bureau',(P,g)=>{E.bureau=lisse(F('fond1',P({w:3000,nx:1,ny:1,ajour:false})));E.bureau.position.z=-30});
  groupe('quatre',(P,g)=>{
    E.q=['c4','c3','c2','c1'].map(n=>F(n,P({w:404,bombe:14,ajour:false})));E.r1=F('main_g',P({w:400,bombe:22}));E.r2=F('main_d',P({w:400,bombe:22}));E.vol=F('c1v',P({w:404,nx:30,ny:2,ajour:false}));E.b4=F('bandeau4',P({w:900,bombe:16}))});
  groupe('n4',(P,g)=>{
    E.gG=voile(F('annG',P({bombe:8,ajour:false})),'#f6eedd',1.5);E.gD=voile(F('annD',P({bombe:8,ajour:false})),'#ffd9c2',1.5);
    E.t4=F('tit4',P({w:880,bombe:14}));E.an=F('annonce',P({w:600,nx:20,ny:30}));E.e4=F('essai4',P({w:800,bombe:14}));E.o4=F('off4',P({w:560,bombe:9}));E.rep=F('rep',P({w:900,bombe:12,ajour:false}));E.rt=encre(F('reptxt',P({nx:1,ny:1,ajour:false,mat:{transparent:true,depthWrite:false}})),idx._rt);E.tp=F('tampon',P({w:524,nx:1,ny:1,ajour:false,mat:{transparent:true,depthWrite:false}}));E.tp.m.castShadow=false;
    const R=225;const lg=new THREE.CircleGeometry(R,72);E.lent=['annG','annD'].map(n=>{const m=new THREE.Mesh(lg.clone(),new THREE.MeshBasicMaterial({map:tex(n),color:'#fffdf8'}));
      m.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','if(vMapUv.x<0.||vMapUv.x>1.||vMapUv.y<0.||vMapUv.y>1.)discard;\n#include <map_fragment>')};g.add(m);return m});
    const sh=new THREE.Shape();sh.absarc(0,0,R+30,0,Math.PI*2);const tr=new THREE.Path();tr.absarc(0,0,R-2,0,Math.PI*2,true);sh.holes.push(tr);
    const mk=(s,c,z)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(s,72),matiere(null,{color:c,wh:[500,500],ajour:false}));m.position.z=z;m.castShadow=m.receiveShadow=true;return m};
    const s2=new THREE.Shape();s2.absarc(0,0,R+20,0,Math.PI*2);const t2=new THREE.Path();t2.absarc(0,0,R+4,0,Math.PI*2,true);s2.holes.push(t2);
    const man=new THREE.Shape();man.moveTo(-34,-R-20);man.lineTo(34,-R-20);man.lineTo(46,-R-330);man.lineTo(-46,-R-330);
    const ma2=new THREE.Shape();ma2.moveTo(-24,-R-28);ma2.lineTo(24,-R-28);ma2.lineTo(34,-R-320);ma2.lineTo(-34,-R-320);
    E.loupe=new THREE.Group();const an=new THREE.Group();an.add(mk(man,'#fbf6ea',-4),mk(ma2,'#d97757',-2));an.rotation.z=.62;E.loupe.add(an,mk(sh,'#fbf6ea',0),mk(s2,'#1e1a17',2));g.add(E.loupe);
  });
  E.tr4=trait([[-150,62],[-262,40],[-245,-18],[-20,-40],[230,-22],[262,34],[150,82],[-90,88],[-240,58]].map(q=>[q[0],q[1]+42]),9,E.an);
  groupe('n3',(P,g)=>{
    E.mode=lisse(F('mode',P({w:2400,nx:1,ny:1,ajour:false})));
    E.net=new THREE.Group();g.add(E.net);const W=300,D=170,Hf=150,Hb=290,B=Hb;
    const pw=W+2*B+8,ph=B+D+Hf+8;const uv=(x,y)=>[(x+pw/2)/pw,1-(y)/ph];
    const oy=B+4;const face=(pts,ext)=>{
      const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],-(p[1]-oy))));const ge=new THREE.ShapeGeometry(s);const u=ge.attributes.uv,p=ge.attributes.position;for(let i=0;i<p.count;i++){const q=uv(p.getX(i),oy-p.getY(i));u.setXY(i,q[0],q[1])}
      const a=new THREE.Mesh(ge,matiere('patron',{side:THREE.FrontSide,ajour:false,wh:[pw,ph]}));a.castShadow=a.receiveShadow=true;a.material.shadowSide=THREE.DoubleSide;
      const g2=ge.clone(),u2=g2.attributes.uv;const xs=pts.map(p=>p[0]),ys=pts.map(p=>oy-p[1]);const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
      for(let i=0;i<p.count;i++){const a=(p.getX(i)-x0)/(x1-x0),b=(p.getY(i)-y0)/(y1-y0);u2.setXY(i,...ext.uv(a,b))}
      const b=new THREE.Mesh(g2,matiere(ext.t,{side:THREE.BackSide,ajour:false,wh:[W,Hf]}));b.receiveShadow=true;const G=new THREE.Group();G.add(a,b);return G};
    const w2=W/2,id=(a,b)=>[a,b];
    E.net.add(face([[-w2,oy],[w2,oy],[w2,oy+D],[-w2,oy+D]],{t:'ext',uv:id}));
    const piv=(x,y,f)=>{const h=new THREE.Group();h.position.set(x,y,0);E.net.add(h);f.position.set(-x,-y,0);h.add(f);return h};
    E.pf=piv(0,-D,face([[-w2,oy+D],[w2,oy+D],[w2,oy+D+Hf],[-w2,oy+D+Hf]],{t:'ext_face',uv:(a,b)=>[a,1-b]}));
    E.pd=piv(0,0,face([[-w2,oy-Hb],[w2,oy-Hb],[w2,oy],[-w2,oy]],{t:'ext',uv:id}));
    E.pg=piv(-w2,0,face([[-w2,oy],[-w2,oy+D],[-w2-Hf,oy+D],[-w2-Hb,oy]],{t:'ext',uv:id}));
    E.pr=piv(w2,0,face([[w2,oy],[w2+Hb,oy],[w2+Hf,oy+D],[w2,oy+D]],{t:'ext',uv:id}));
    E.cartes=[0,1,2,3].map(i=>F(['fond1','fondP','fond1','carte'][i],{w:266,h:209,nx:2,ny:2,ajour:false,parent:E.net,mat:i===2?{color:'#e8d6d0'}:{}}));
    E.cis=new THREE.Group();g.add(E.cis);const pv=[(440-195)/514*560+27,(592-122)/514*560+27];
    E.ca=F('cis_a',{w:614,bombe:8,parent:E.cis});E.cb=F('cis_b',{w:614,bombe:8,parent:E.cis});
    for(const c of [E.ca,E.cb])c.children.forEach(m=>{m.position.set(614/2-pv[0],pv[1]-1094/2,0)});
    E.e3=F('essai3',P({w:800,bombe:14}));E.o3=F('off3',P({w:560,bombe:9}));E.tr3=sousl(E.e3,idx._car);
  });
  groupe('n2',(P,g)=>{E.f2=lisse(F('fondP',P({w:3000,nx:1,ny:1,ajour:false})));E.f2.position.z=-320;
    E.plan=F('plan',P({w:1240,nx:48,ny:2,ajour:false,mat:{flatShading:true}}));E.t2=F('tit2',P({w:880,bombe:14}));E.tel=F('tel',P({w:352,bombe:12}));
    E.b1=F('bul1',P({w:640,bombe:18}));E.b2=F('bul2',P({w:740,bombe:18}));E.h1=F('geste',P({w:400,bombe:24}));E.h2=F('geste',P({w:400,bombe:24}));E.e2=F('essai2',P({w:800,bombe:14}));E.o2=F('off2',P({w:690,bombe:9}));E.arcs=[0,1,2].map(i=>{const R=34+i*30;return trait([-.9,-.45,0,.45,.9].map(a=>[Math.cos(a)*R,Math.sin(a)*R]),11,g,300)})});
  groupe('n1',(P,g)=>{E.f1=F('fondP',P({w:1500,nx:1,ny:1,ajour:false}));E.f1.m.castShadow=true;
    E.k=TOUCHES.map(n=>F(n,P({w:taille(n)[0]*1.2,bombe:10,nx:10,ny:10})));E.t1=F('tit1',P({w:880,bombe:14}));E.doigt=F('doigt',P({w:480,bombe:24}));
    E.g1=F('main_g',P({w:400,bombe:22}));E.g2=F('main_d',P({w:400,bombe:22}));
    E.mail=F('mail',P({w:960,bombe:12,ajour:false}));E.mt=encre(F('mailtxt',P({nx:1,ny:1,ajour:false,mat:{transparent:true,depthWrite:false}})),idx._mt);E.cur=new THREE.Mesh(new THREE.PlaneGeometry(8,64),new THREE.MeshBasicMaterial({color:'#d97757'}));g.add(E.cur);
    E.rub=F('ruban',P({w:1900,nx:150,ny:1,ajour:false}));E.o1=F('off1',P({w:500,bombe:9}));E.o1b=F('off1b',P({w:496,bombe:9}));E.e1=F('essai1',P({w:900,bombe:14}));E.tr1=sousl(E.e1,idx._dic)});
}
// trait orange juste sous les mots, aux bornes mesurées dans la page
function sousl(f,b){const x0=b[0]*f.w,x1=b[1]*f.w,y=b[2]*f.h+3;return trait([[x0,y-2],[mix(x0,x1,.35),y+2],[mix(x0,x1,.7),y-1],[x1,y+3]],6,f,18)}
const RANGS={une:0,ti:1,mach:2,parles:3,tasse:4,mg:4,md:4,coupon:5,couv:9, q:1,b4:2,vol:3,r1:4,r2:4, gG:0,gD:0,lent:2,loupe:3,t4:1,o4:1,an:4,e4:6,rep:5,rt:5.5,tp:7, mode:0,o3:1,e3:1,net:2,cis:3,
  f2:0,plan:1,o2:2,t2:3,tel:4,h1:5,h2:5,b1:6,b2:6,arcs:7,e2:7, f1:0,t1:1,k:2,g1:3,g2:3,o1b:3,o1:3,mail:4,mt:5,cur:5,rub:6,doigt:7,e1:8};
const PLAN=['bureau','une','quatre','n4','n3','n2','n1'];
function ranger(){for(const k in RANGS)for(const o of [E[k]].flat())if(o)o.userData.rang=RANGS[k]*10}
const vis=(o,v)=>{o.visible=v;return v};
function jete(f,t,t0,x,y,z,r,d=.42,dx=0,dy=0){const p=seg(t,t0,t0+d);if(!vis(f,p>0))return;const e=out(p);f.a(mix(x+dx,x,e),mix(y+dy,y,e),z+(1-e)*620,mix(r+9*Math.sign(dx||1),r,pose(p)),1)}
// une page neuve recouvre la précédente : elle glisse, puis se pose. Le plan d'avant reste dessous tant qu'il n'est pas couvert.
const TR=.42;
function glisse(nom,l,dx,dy,avant,t){const e=out(seg(l,0,TR));G[nom].visible=true;G[nom].position.set((1-e)*dx,(1-e)*dy,340*(1-io(seg(l,TR,TR+.28))));if(l<TR)avant(t)}

const NT=16,CAD=.07;                      // 16 frappes, une lettre par coup
function mains(t,x,am){const k=Math.floor(t/CAD),f=(t/CAD)%1,h=Math.sin((1-f)*Math.PI*.5),pair=k%2;return [am*(pair?h:.12),am*(pair?.12:h)]}
function scA(t){
  vis(G.une,true);E.une.a(540,960,0);E.une.forme((x,y)=>[x,y,0]);E.une.pale(0);
  const k=Math.min(NT,Math.floor(t/CAD)+2),en=t<CAD*(NT-1),am=en?1:0;const [d,g]=mains(t,0,am);
  E.ti.position.set(0,0,0);E.ti.a(538,600,2);E.ti.forme((x,y)=>[x,y,0]);E.ti.encre(k/NT+1e-4,en);
  const lv=out(seg(t,CAD*(NT-1),1.5));
  E.mach.a(520+(en?(k%2?1.5:-1.5):0),1255+4*(g+d),26,0);
  E.mg.a(300+((k*37)%3-1)*14*am,1700-(1-g)*46-lv*36,95+(1-g)*46+lv*60,-5+(1-g)*2-lv*5);E.md.a(745+((k*53)%3-1)*14*am,1700-(1-d)*46-lv*36,95+(1-d)*46+lv*60,5-(1-d)*2+lv*5);
  E.tasse.visible=E.parles.visible=E.coupon.visible=false;
  if(E.couv&&vis(E.couv,t<.42)){const e=inn(seg(t,0,.40))*.94+.06*seg(t,0,.40);E.couv.a(540,960,400,e*5);E.couv.scale.setScalar(1-400/DZ);E.couv.position.y+=e*2350;E.couv.forme((x,y)=>{const u=(960-y)/1920;return[x,y,e*620*u*u+110*Math.sin(u*3.1)*e*2]})}
  cam(540,960,1+.02*seg(t,0,S.B));
}
function scB(t){
  const l=t-S.B;vis(G.bureau,true);const p=seg(l,0,.7);vis(G.une,p<1);
  if(E.couv)E.couv.visible=false;if(p<1){const e=inn(p),fl=(x,y)=>{const u=(960-y)/2100;return[x,y+e*2500*(1-.25*u),e*900*(1-u)+90*Math.sin(e*3.1+u*3)*e]};E.une.forme(fl);E.ti.a(540,960,2);E.ti.forme((x,y)=>fl(x-2,y+360));E.ti.encre(1);
    const lv=1-seg(p,0,.4);E.mach.a(520,1255+e*1700,26+e*300,e*8);E.mg.a(300-e*300,1664+e*1100,155,-10);E.md.a(745+e*300,1664+e*1100,155,10);E.tasse.visible=E.parles.visible=E.coupon.visible=false}
  vis(G.quatre,true);G.quatre.position.z=0;const xs=[302,730,302,730],ys=[632,632,1150,1150];
  E.q.forEach((c,i)=>jete(c,l,.62+i*.42,xs[i],ys[i],6,[-1.4,1.1,.9,-1][i],.42,[-700,700,-700,700][i],0));
  jete(E.b4,l,.66,515,282,14,-.8,.36,0,-420);
  const tv=.62+3*.42,D=S.B1-S.B;if(vis(E.vol,l>tv)){const e=out(seg(l,tv,tv+.42));E.vol.a(mix(1430,730,e),1150,36+(1-e)*620,mix(8,-1,e));E.vol.tourne(.5*io(seg(l,D-.05,D+.5))+.03*Math.sin(l*4)*seg(l,D+.5,D+.8),1)}
  const mm=pose(seg(l,D+.1,D+.7)),b=8*Math.sin(l*5);if(vis(E.r1,l>D+.1)){E.r1.a(205,mix(2500,1800,mm)+b,70,6+b*.2);E.r2.a(850,mix(2500,1800,mm)-b,70,-6+b*.2)}E.r2.visible=E.r1.visible;
  cam(540,960,(1+.02*(1-seg(l,0,.7)))*(1+.035*io(seg(l,2,4.5))));
}
function lentille(x,y,mag,z){E.loupe.position.set(X(x),Y(y),z);E.lent.forEach((m,i)=>{const f=i?E.gD:E.gG;m.position.set(X(x),Y(y),z-1+i*.2);const p=m.geometry.attributes.position,u=m.geometry.attributes.uv;for(let k=0;k<p.count;k++){const wx=X(x)+p.getX(k)/mag-f.position.x,wy=Y(y)+p.getY(k)/mag-f.position.y;u.setXY(k,wx/f.w+.5,wy/f.h+.5)}u.needsUpdate=true})}
function sc4(t){const l=t-S.N4;const e=out(seg(l,0,.6));if(l<.6)scB(t);vis(G.bureau,true);vis(G.n4,true);const zz=220*(1-io(seg(l,.6,.85)));
  E.gG.a(160-(1-e)*900,1056,4+zz);E.gD.a(920+(1-e)*900,1056,8+zz);
  const T=S.N4b-S.N4-.22,v=io(seg(l,T,T+.45));E.gG.pale(.94*v);E.gD.pale(.94*v);
  jete(E.t4,l,.76,500,352,34,-.7,.42,-400,-100);jete(E.o4,l,1.45,344,546,46,.6,.35,-400,0);
  const q=seg(l,1.45,T-.35),lx=[230,340,300,700,642],ly=[950,1210,1010,1210,1010];const k=q*4,i=Math.min(3,Math.floor(k)),f=io(k-i);
  const pr=out(seg(l,1.25,1.7)),so=inn(seg(l,T+.02,T+.42));const x=mix(lx[i],lx[i+1],f)+(1-pr)*900+so*1000,y=mix(ly[i],ly[i+1],f)+(1-pr)*500;const on=pr>0&&so<1;E.loupe.visible=on;E.lent.forEach(m=>m.visible=on);if(on)lentille(x,y,1.55,110);
  const d=seg(l,T,T+.6);if(vis(E.an,d>0)){const a=pose(d);E.an.a(mix(690,497,a),mix(1010,808,a),mix(165,60,io(seg(l,T+.46,T+.8))),mix(0,-1,a)+.4*Math.sin(l*2.4)*seg(l,T+.6,T+1),mix(.5,1.42,a));E.an.bombe(14+40*(1-d))}
  E.tr4.trace(io(seg(l,T+.62,T+1.0)));jete(E.e4,l,T+.95,497,1092,80,.6,.36,-900,0);
  // Claude répond : la lettre glisse sous la question, se tape, puis le tampon
  if(vis(E.rep,l>T+1.35)){const p=out(seg(l,T+1.35,T+1.72));E.rep.a(500,mix(2500,1512,p),40,.4);vis(E.rt,l>T+1.7);E.rt.a(500,1326,54,.4);E.rt.encre(seg(l,T+1.7,T+2.4))}else E.rt.visible=false;
  if(vis(E.tp,l>T+2.42)){const s=seg(l,T+2.42,T+2.54);E.tp.a(655,926,110,-4,mix(1.9,1,inn(s)));E.tp.m.material.opacity=.35+.65*s}
  cam(540,960,1+.045*io(seg(l,.2,7.5)));
}
function sc3(t){const l=t-S.N3;glisse('n3',l,0,2300,sc4,t);E.mode.a(540,960,0);
  // 1 = plié. Fini à l'arrivée, il s'ouvre en patron, puis se replie
  const ouv=io(seg(l,1.15,1.85)),re=io(seg(l,2.85,3.85)),a=1-ouv+re,c=io(seg(l,1.7,2.75));
  E.pf.rotation.x=-a*1.52;E.pd.rotation.x=a*1.52;E.pg.rotation.y=a*1.52;E.pr.rotation.y=-a*1.52;
  const br=Math.sin(Math.PI*seg(l,2.55,3.3));
  E.net.scale.setScalar(mix(1.2,1.72,a));E.net.position.set(X(mix(510,520,a)),Y(mix(925,1062,a)),5+60*br);E.net.rotation.z=a*mix(-.30,-.22,seg(l,0,1.2))+.14*io(seg(l,4.2,7.0));
  E.cartes.forEach((k,i)=>{const o=inn(seg(l,.86+(3-i)*.05,1.2+(3-i)*.05)),q=out(seg(l,3.75+i*.13,4.15+i*.13));const z=l<2?mix(178-i*17,900,o):mix(560,178-i*17,q);if(vis(k,l<2?o<1:q>0)){k.position.set(3*(i%2),-38-i*30,z);k.rotation.set(Math.PI/2-.10,0,0)}});
  const on=l>1.55&&l<3.1;vis(E.cis,on);const ang=.13+.13*Math.cos(l*15);E.ca.rotation.z=ang-.16;E.cb.rotation.z=.16-ang;E.ca.position.z=8;
  const so=inn(seg(l,2.6,3.0)),en=out(seg(l,1.55,1.9));E.cis.position.set(X(mix(800,905,c)+(1-en)*700+so*900),Y(mix(1560,1290,c)+so*500),70);E.cis.rotation.z=mix(.10,.32,c);E.cis.scale.setScalar(.88);
  jete(E.o3,l,1.75,365,1356,30,.5,.32,-600,0);if(l>2.9){const q=inn(seg(l,2.9,3.2));E.o3.position.x-=q*1000;if(q>=1)E.o3.visible=false}
  jete(E.e3,l,4.65,500,1512,14,-.5,.4,-1100,0);E.tr3.trace(io(seg(l,5.45,5.9)));
  const v=incl(l);soleilY(mix(1900,-1300,v));cam(mix(540,520,v),mix(960,1100,v),1+.03*seg(l,.5,1.2)*(1-ouv)+.045*seg(l,3.7,7),v*.66,v*-.1);soleilY(1900);
}
// inclinaison de la table : on voit l'objet, on se redresse pour le patron, on se penche à nouveau
const incl=l=>io(seg(l,.06,.55))*(1-.94*io(seg(l,1.15,1.85)))+.94*io(seg(l,2.75,3.85));
function sc2(t){const l=t-S.N2;glisse('n2',l,0,-2500,sc3,t);if(l<.7)G.n2.position.z+=620*(1-io(seg(l,TR,.7)));
  const o=seg(l,.28,1.3),e=io(o);const a=mix(1.36,.13,e);
  E.f2.a(540,960,-320);E.plan.accordeon(4,a,'x');E.plan.a(540,960,-40);
  jete(E.t2,l,1.05,500,345,150,.6,.42,300,-200);jete(E.o2,l,1.5,424,520,165,-.5,.35,-400,0);
  const b=S.N2b-S.N2,c=S.N2c-S.N2;
  jete(E.tel,l,b-.05,515,985,150,0,.45,0,700);
  const s1=pose(seg(l,1.35,1.75)),w=k=>5*Math.sin(l*4+k);
  if(vis(E.h1,l>1.35))E.h1.a(mix(1500,985,s1),905,175,86+w(0),.84);
  if(vis(E.b1,l>1.65)){const p=pose(seg(l,1.65,1.95));E.b1.a(610,650,210,-1.4,Math.max(.01,p))}
  if(vis(E.h2,l>b+.3)){const p=out(seg(l,b+.3,b+.7));E.h2.a(mix(-500,18,p),1120,185,-86+w(2),.84)}
  if(vis(E.b2,l>c)){const p=pose(seg(l,c,c+.32));E.b2.a(480,1312,215,1.1,Math.max(.01,p)*(1+.012*Math.sin(l*9)*seg(l,c+.4,c+.6)))}
  E.arcs.forEach((m,i)=>{const q=((l-c-.35)%.95)/.95;m.position.x=X(872);m.position.y=Y(1296);m.trace(l>c+.35&&q>i*.18&&q<.86?1:0)});
  E.e2.visible=false;
  const ca=1-io(seg(l,0,TR));soleilY(mix(1900,-1300,ca));cam(mix(540,520,ca),mix(960,1100,ca),mix(1/(1.03)*(1+.035*seg(l,.5,6)),1.045,ca),ca*.66,ca*-.1);soleilY(1900);
}
function sc1(t){const l=t-S.N1;glisse('n1',l,1500,0,sc2,t);E.f1.a(540,960,0);const m=t-S.N1b,D=S.N1a-S.N1-.1;
  let n=0;const y0=640;[6,6,6,3].forEach((nb,i)=>{let x=[-90,-52,-160,-200][i];for(let j=0;j<nb;j++){const f=E.k[n++],cx=x+f.w/2,cy=y0+i*206;x+=f.w+14;const ct=i===3&&j===2;
    if(!ct){const d=D+((i*7+j*11)%17)*.04,p=seg(l,d,d+.75);if(vis(f,p<1)){const e=inn(p),s=((i*5+j*3)%7-3)/3;const ap=(l<D)?-6*Math.max(0,Math.sin((l*3.1+i*.7+j*.37)*6.28))**8:0;f.a(cx+e*s*700,cy+e*1700-Math.sin(p*3.1)*160,12+ap+Math.sin(p*3.1)*500,s*e*150);f.rotation.x=s*e*2.4;f.rotation.y=e*1.7}}
    else{const g=io(seg(l,D+.55,D+1.15)),ap=seg(l,D+1.3,D+1.42),h=io(seg(m,-.1,.4));f.visible=true;f.a(mix(mix(cx,478,g),690,h),mix(mix(cy,1130,g),628,h),mix(14+60*g,14,Math.max(ap,0)),0,mix(mix(1,2.1,g),.92,h)*(1-.03*ap))}}});
  const gq=pose(seg(l,.5,.9)),gs=inn(seg(l,D+.1,D+.6)),bb=8*Math.sin(l*7);if(vis(E.g1,l>.5&&gs<1)){E.g1.a(215,mix(2500,1810,gq)+bb+gs*800,560,5);E.g2.a(845,mix(2500,1810,gq)-bb+gs*800,560,-5)}E.g2.visible=E.g1.visible;
  jete(E.t1,l,.42,500,385,120,-.6,.42,0,-400);const q=inn(seg(l,D+.75,D+1.1));if(q>0){E.t1.position.x-=q*1300;if(q>=1)E.t1.visible=false}
  const d=out(seg(l,D+1.0,D+1.35)),h=io(seg(m,-.1,.4));if(vis(E.doigt,d>0))E.doigt.a(mix(862,808,h),mix(-300,mix(680,150,h),d),mix(420,110,seg(l,D+1.28,D+1.42)),mix(4,3,h),mix(1,.82,h));
  jete(E.o1b,l,D+1.5,292,300,40,-.8,.32,-500,0);jete(E.o1,l,D+1.62,292,428,46,.5,.32,-500,0);
  if(vis(E.rub,m>.1)){const p=out(seg(m,.1,1.0)),so=inn(seg(m,3.95,4.4));E.rub.a(mix(2200,700-seg(m,1.0,3.9)*430,p)-so*2000,800,60);E.rub.forme((x,y)=>{const u=(x+950)/1900;const A=62*Math.sin(u*3.14159);return[x,y+A*.35*Math.sin(x/56-m*9),70+A*Math.sin(x/94-m*7)]});if(so>=1)E.rub.visible=false}
  if(vis(E.mail,m>.3)){const p=out(seg(m,.3,.8));E.mail.a(505,mix(2600,1330,p),30,-.4);vis(E.mt,m>.85);E.mt.a(505,1225,48,-.4);const v=seg(m,.95,2.95),q=E.mt.encre(v);E.cur.position.set(X(505)+q[0]+10,Y(1225)+q[1]+7,54);E.cur.visible=m>.85&&(v<1||m%.6<.36)}
  else E.mt.visible=E.cur.visible=false;
  // la touche est relâchée : la main sort, la consigne prend toute la largeur
  const rl=io(seg(m,2.2,2.6));E.doigt.position.y+=1150*rl;if(rl>=1)E.doigt.visible=false;if(rl>0){E.o1.position.x-=rl*900;E.o1b.position.x-=rl*900;if(rl>=1)E.o1.visible=E.o1b.visible=false}
  jete(E.e1,m,2.32,497,350,110,-.6,.36,0,-500);E.tr1.trace(io(seg(m,3.35,3.8)));
  cam(540,960,1+.03*seg(l,.6,8.4));
}
function scF(t){const l=t-S.FIN;if(E.couv)E.couv.visible=false;if(l<.62)sc1(t);vis(G.une,true);vis(G.bureau,l>=.62);const zz=420*(1-io(seg(l,.62,.9)));G.une.position.z=0;
  const p=seg(l,0,.62);const e=1-out(p),cv=x=>{const u=(x+620)/1240;return[e*1500*u*.6+e*1000,e*900*u+60*Math.sin(u*3+e*3)*e]};
  E.une.a(540,960,zz);E.une.forme((x,y)=>{const q=cv(x);return[x+q[0],y,q[1]]});E.ti.a(538,600,zz+2);E.ti.forme((x,y)=>{const q=cv(x-2);return[x+q[0],y,q[1]]});E.ti.encre(1);
  const k=t-S.CTA,sm=inn(seg(k,0,.5)),dc=io(seg(k,.05,.6));E.une.pale(io(seg(k,.1,.6)));
  jete(E.mach,l,.86,520,1255,26,0,.38,0,900);if(k>0){E.mach.position.y-=sm*1500;E.mach.rotation.z=-sm*.2;if(sm>=1)E.mach.visible=false}
  E.mg.visible=E.md.visible=false;
  const c=out(seg(l,1.12,1.52));if(vis(E.tasse,c>0))E.tasse.a(515,mix(2400,1520,c)-46*Math.sin(3.1416*seg(l,1.5,2.9))+6*Math.sin(l*2.2)+dc*345-26*Math.sin(3.1416*seg(l,4.25,5.75)),110,.5*Math.sin(l*1.7));
  const T=S.TP-S.FIN-.05,s=pose(seg(l,T,T+.2));if(vis(E.parles,l>T))E.parles.a(500,934,60+Math.max(0,1-s)*500,-2.2+(1-s)*4,1);
  jete(E.coupon,k,.1,500,1188,170,.5,.45,1100,0);E.coupon.scale.setScalar(.92);if(k>.55)E.coupon.rotation.z+=.004*Math.sin(l*2.1);
  cam(540,960,1+.022*seg(l,1.2,6.2));E.tr5.trace(io(seg(k,.95,1.5)));
}
function couvre(t){const f=F('fondP',{w:1080,h:1920,nx:4,ny:30,ajour:false,parent:G.une});f.m.material=new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide});return f}
let der='';
function sous(t){const s=t<.3?null:SUB.find(s=>t>=s[0]&&t<s[1]);const h=s?s[2].split('|').map(l=>`<span class="l">${l.replace(/ ([?!:])/g,'\u202f$1').replace(/\*(.+?)\*/g,'<b>$1</b>')}</span>`).join('<br>'):'';if(h!==der){document.getElementById('sub').innerHTML=h;der=h}}
const ORD=[['B',scA],['N4',scB],['N3',sc4],['N2',sc3],['N1',sc2],['FIN',sc1],['total',scF]];
export function seek(t){for(const k in G){G[k].visible=false}
  PLAN.forEach((k,i)=>{G[k].userData.plan=i});if(t>=S.FIN)G.une.userData.plan=9;
  (ORD.find(o=>t<S[o[0]])||ORD[6])[1](t);sous(t);rendre(Object.values(G))}
await document.fonts.load('50px Frappe');
await init(document.getElementById('c'),[...noms,...TOUCHES]);monter();ranger();
window.REEL={total:S.total};window.__setTime=seek;window.__ready=true;
// trois couvertures, avec les mêmes papiers
window.__couv=n=>{for(const k in G)G[k].visible=false;der='x';sous(-1);if(!G.cv)groupe('cv',()=>{});G.cv.visible=true;G.cv.userData.plan=20;E.cv??={};for(const k in E.cv)E.cv[k].visible=false;
  const T=(k,w,rg,x,y,z,r)=>{const o=E.cv[k]??=F(k,{w,bombe:12,parent:G.cv});o.userData.rang=rg;o.visible=true;return o.a(x,y,z,r)};
  if(n===1){scA(1.45);G.une.visible=false;G.bureau.visible=true;T('uneC',990,0,540,1000,20,0);T('machine',930,10,535,1462,70,0);T('main_g',420,20,290,1835,150,-5);T('main_d',420,20,790,1835,150,5);T('past',330,30,232,1606,190,-1)}
  if(n===3){scB(S.B1+1.2);E.b4.visible=false;T('cv3',930,0,515,350,60,-.8);E.q.forEach((c,i)=>c.a([302,730,302,730][i],[740,740,1262,1262][i],6,[-1.4,1.1,.9,-1][i]));E.vol.a(730,1262,36,-1);E.r1.a(195,1800,90,6);E.r2.a(860,1800,90,-6);T('past',330,1,530,1640,120,-1)}
  if(n===2){sc1(S.N1a+1.35);E.o1.visible=E.o1b.visible=false;T('cv3',930,0,515,420,60,-.8);E.doigt.a(808,1010,110,4);T('past',330,1,250,1590,120,-1)}
  soleilY(1900);cam(540,960,1);rendre(Object.values(G))};
if(!new URLSearchParams(location.search).has('nu'))await new Promise(r=>new THREE.TextureLoader().load('tex/couverture.png',t=>{t.anisotropy=8;t.colorSpace=THREE.SRGBColorSpace;E.couv=couvre(t);E.couv.userData.rang=90;r()},0,()=>r()));
seek(+(new URLSearchParams(location.search).get('t')||0));window.READY=true;
