import * as M from './monde.js';import {T,ST} from './temps.js';
const {THREE,cl,k01,mix,io,out,inn,spring,INK,BLEU}=M;const rad=Math.PI/180;
const P={};
// écrit une question à la main, ligne par ligne, au rythme de la voix
function question(pg,lignes,x,s,t,pas,sc){const q=lignes.map((l,i)=>{const m=M.manuscrit(l,t);pg.place(m,x+m.w/2,s-i*pas,.02);return m});const n=lignes.map(l=>l.length),tot=n.reduce((a,b)=>a+b,0);
  return(k)=>{let c=k*tot;q.forEach((m,i)=>{m.set(cl(c/n[i]));c-=n[i]})}}
const tremble=(t,t0,a=.12)=>t<t0?0:a*Math.exp(-9*(t-t0))*Math.sin((t-t0)*70);
function eclats(sc,n=26){const r=M.rng(23),g=new THREE.Group(),ge=new THREE.PlaneGeometry(.12,.08),m=new THREE.MeshStandardMaterial({color:'#f6f2e6',side:THREE.DoubleSide});const L=[];
  for(let i=0;i<n;i++){const q=new THREE.Mesh(ge,m);q.castShadow=true;g.add(q);L.push([q,(r()-.5)*7,r()*3+2.2,(r()-.5)*3,r()*6,r()*9])}sc.add(g);
  return(t,x,z)=>{g.visible=t>0&&t<1.6;for(const[q,vx,vy,vz,a,w]of L){q.position.set(x+vx*t*.8,Math.max(.03,.25+vy*t-4.6*t*t),z+vz*t);q.rotation.set(a+w*t,a*2,w*t)}}}

// le décor commun à l'accroche, à la chute et à l'appel : la ligne de signature devant, le piège au milieu, la question debout au fond
function scenePiege(fin){const sc=M.monde({lum:[-17,23,2],vers:[0,1,-4],ouv:.56}),pg=new M.Page(sc,{sc:6.2,R:3.6,th:66*rad});
  pg.corps({s0:4.1,s1:8.2,debut:92,trous:[]});pg.corps({s0:-15,s1:-4.7,debut:190});
  pg.ecrit('Sans lettre de ta part, ce contrat repart pour',0,3.32,.44,{al:'center',f:'FrBody'});
  pg.ecrit(fin?'Commente :':'Signature :',fin?-5.0:-4.6,-2.75,.5,{f:'FrBold'});pg.trait(fin?-1.2:-1.7,4.7,-2.88,.045,INK,[.05,.13]);
  pg.pose();const e=M.encre();
  const a=M.rang('TU SIGNES',1.5,M.panneau()),b=M.rang('SANS LIRE ?',1.36,M.panneau());pg.place(a,-.2,12.7);const nb=pg.place(b,-.2,10.55);
  const j1=M.rang('UN  AN',1.75,e),j2=M.rang('DE PLUS',1.42,e);pg.place(j1,-.2,1.28);pg.place(j2,-.2,-1.35);
  j1.add(M.charniere(j1.larg));j2.add(M.charniere(j2.larg));
  return{sc,pg,a,b,nb,j1,j2}}
P.accroche=()=>{const S=scenePiege(false),{sc,pg,j1,j2}=S,mn=M.main('stylo',16);sc.add(mn);const cam=M.camera(),ec=eclats(sc);const TC=1.22;
  return(t)=>{const sh=tremble(t,TC,.16),k=spring((t-TC)*1.35,2.4,7.5),fr=.10*k01(t,.5,1.1)*(1+.3*Math.sin(t*60));
    M.orb(cam,-.1+sh*.5,0.7+sh,-3.0,mix(31.5,29.8,io(k01(t,0,3.2))),35,mix(-3,1.5,k01(t,0,3.2)));
    const ch=t<TC?0:Math.exp(-6.5*(t-TC))*cl((t-TC)*14);j1.rotation.x=(t<TC?fr:mix(.1,97*rad,k)+.3*ch);j2.rotation.x=(t<TC?fr:mix(.1,23*rad,k)+.75*ch);
    const d=io(k01(t,-.5,1.18)),r=t>TC?Math.exp(-5*(t-TC))*Math.sin((t-TC)*38)*.05:0;mn.position.set(mix(.9,-.12,d)+r,mix(1.75,.12,d)+Math.max(0,sh)*1.2,mix(.1,-.42,d));mn.vise(cam,mix(.16,.05,d)+r*1.6);
    ec(t-TC,.3,-.2);return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(.2,.6,-.2)),ap:15}}};
P.resume=()=>{const sc=M.monde({lum:[-16,24,-12],vers:[0,0,-2]}),pg=new M.Page(sc,{sc:9.5,R:4,th:58*rad});
  pg.corps({s0:6.4,s1:9.8,debut:30});pg.corps({s0:-9,s1:-4.6,debut:140});
  const L=[['29 € PAR MOIS',4.3],['ENTRETIEN COMPRIS',2.2],['REPART POUR UN AN',.1],['ZÉRO FRAIS CACHÉS',-2.4]],cap=.76;
  L.forEach(([t,s],i)=>{if(i!==2){pg.ecrit(t,-5.9,s,cap/.7,{f:'FrBlack'})}});pg.pose();
  const tr=M.rang('REPART POUR UN AN',cap,M.encre('#151a33'),{al:'g'});pg.place(tr,-5.9,.1);const ch=M.charniere(tr.larg);ch.position.x=tr.larg/2;tr.add(ch);
  const hl=[0,1,3].map(i=>{const w=M.largeur(L[i][0],cap,.0)+.9,q=M.surligne(w,1.25);pg.place(q,-6.3+w/2,L[i][1]+.38,.015);q.x0=-6.3;q.s=L[i][1];return q});
  const ti=M.manuscrit('Le résumé',2.5);pg.place(ti,-.9,15.6,.02);const mn=M.main('surligneur',24);sc.add(mn);const cam=M.camera(),ec=eclats(sc);
  const X=[[.12,.62],[.74,1.25],[1.95,2.6]],TC=3.13;
  return(t)=>{ti.set(k01(t,-.15,.45));hl.forEach((q,i)=>q.set(io(k01(t,...X[i]))));
    let x,s,y=.05;const pos=i=>[q0(i),hl[i].s+.25];const q0=i=>hl[i].x0+hl[i].w*hl[i].material.uniforms.p.value;
    if(t<.62){[x,s]=pos(0)}else if(t<.74){const k=io(k01(t,.62,.74));x=mix(q0(0),hl[1].x0,k);s=mix(hl[0].s,hl[1].s,k)+.25;y=.05+Math.sin(k*3.14)*.6}
    else if(t<1.25)[x,s]=pos(1);else if(t<1.95){const k=io(k01(t,1.25,1.95));x=mix(q0(1),hl[2].x0,k);s=mix(hl[1].s,hl[2].s,k)+.25;y=.05+Math.sin(k*3.14)*3.1}else[x,s]=pos(2);
    const go=inn(k01(t,2.6,3.05));mn.position.set(x+go*9,y+go*3,-s);
    const sh=tremble(t,TC,.14),fr=t<TC?(.16+.42*k01(t,1.3,2.0))*k01(t,1.1,1.6)*(1+.07*Math.sin(t*26)):0;tr.rotation.x=t<TC?fr:mix(.55,100*rad,spring((t-TC)*1.3,2.4,7));
    const b=io(k01(t,2.4,3.9));M.orb(cam,mix(.1,.12,b)+sh*.4,mix(.2,.3,b)+sh,mix(-3.0,-2.0,b),mix(37.5,35,b),mix(44,33,b),mix(-8,-13,b),mix(-3,1,b));mn.vise(cam,.06+.05*Math.sin(t*9)*(y<.1));
    ec(t-TC,2,-.4);return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,.3,-.8)),ap:15}}};
P.carnet=()=>{const sc=M.monde({lum:[-18,24,4],vers:[0,3,-3],fond:'#dfe5ea'}),pg=new M.Page(sc,{sc:12,R:6,th:80*rad,s1:32});pg.corps({s0:-9,s1:17,debut:60,coul:'#8f93a6',trous:[[-3.3,3.3,-10,8]]});pg.pose();
  // le téléphone, dressé comme un monolithe
  const ph=new THREE.Group(),w=6.6,h=13.2;const co=new THREE.Mesh(new M.RoundedBoxGeometry(w+.36,h+.36,.62,8,.3),new THREE.MeshStandardMaterial({color:'#1b2036',roughness:.25,metalness:.7,envMapIntensity:1.3}));co.castShadow=true;co.position.y=h/2+.1;ph.add(co);
  const c=document.createElement('canvas');c.width=1056;c.height=2112;const g=c.getContext('2d'),tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const shp=new THREE.Shape(),r=.72;shp.moveTo(-w/2+r,-h/2);shp.lineTo(w/2-r,-h/2);shp.absarc(w/2-r,-h/2+r,r,-Math.PI/2,0);shp.lineTo(w/2,h/2-r);shp.absarc(w/2-r,h/2-r,r,0,Math.PI/2);shp.lineTo(-w/2+r,h/2);shp.absarc(-w/2+r,h/2-r,r,Math.PI/2,Math.PI);shp.lineTo(-w/2,-h/2+r);shp.absarc(-w/2+r,-h/2+r,r,Math.PI,Math.PI*1.5);
  const sg=new THREE.ShapeGeometry(shp,12),uv=sg.attributes.uv,po=sg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/w+.5,po.getY(i)/h+.5);
  const ec=new THREE.Mesh(sg,new THREE.MeshBasicMaterial({map:tx}));ec.position.set(0,h/2+.1,.33);ph.add(ec);ph.position.set(0,0,-8.6);ph.rotation.x=-.07;sc.add(ph);
  const ecran=(t)=>{g.fillStyle='#f4f6fd';g.fillRect(0,0,1056,2112);g.fillStyle='#151a33';g.textAlign='center';g.font='800 118px Grot';g.fillText('Gemini',528,300);g.fillText('Notebook',528,420);
    g.font='600 58px Grot';g.fillStyle='#5a6180';g.fillText('avant : NotebookLM',528,505);
    const k=out(k01(t,2.25,2.6));if(k>0){g.save();g.translate(528,625);g.scale(k,k);g.fillStyle='#1b36c4';g.beginPath();g.roundRect(-210,-62,420,124,62);g.fill();g.fillStyle='#fff';g.font='800 72px Grot';g.fillText('Gratuit',0,25);g.fillStyle='#5a6180';g.font='650 54px Grot';g.fillText('avec des limites',0,128);g.restore()}
    const q=out(k01(t,3.4,3.8));g.globalAlpha=q;g.fillStyle='#fff';g.beginPath();g.roundRect(70,822,916,170,44);g.fill();g.fillStyle='#151a33';g.font='700 62px Grot';g.fillText('1 source : ton contrat',528,928);g.globalAlpha=1;
    g.fillStyle='#dde3f8';g.fillRect(0,1090,1056,1022);g.fillStyle='#151a33';g.fillRect(150,1078,756,26);tx.needsUpdate=true};
  // la feuille avalée par le téléphone : à plat, puis elle grimpe jusqu'à la fente
  const lw=4.5,L=26,n=220,sg2=new THREE.PlaneGeometry(1,1,1,n),q=sg2.attributes.position,u2=sg2.attributes.uv,zP=-8.05,Rr=2.2,hf=6.62;const prof=s=>{const plat=-(zP+Rr)+12;if(s<plat)return[.05,12-s];const a=(s-plat)/Rr,am=Math.PI/2;if(a<am)return[.05+Rr*(1-Math.cos(a)),zP+Rr-Rr*Math.sin(a)];return[.05+Rr+(s-plat-Rr*am),zP-(s-plat-Rr*am)*.07]};
  let sm=0;{const plat=-(zP+Rr)+12;sm=plat+Rr*Math.PI/2+(hf-Rr)}for(let i=0;i<q.count;i++){const s=u2.getY(i)*sm,[y,z]=prof(s);q.setXYZ(i,(u2.getX(i)-.5)*lw,y,z);u2.setY(i,s/16.25)}sg2.computeVertexNormals();
  const p2=new M.Page(sc,{x0:-3.6,x1:3.6,s0:0,s1:26,ppu:120});p2.g.fillStyle='#fffdf6';p2.g.fillRect(0,0,p2.c.width,p2.c.height);
  p2.ecrit('ABONNEMENT',0,24.5,.9,{al:'center',f:'FrBlack'});p2.ecrit('exemple inventé',0,23.7,.54,{al:'center',f:'FrBody'});p2.corps({x0:-3.1,x1:3.1,s0:0,s1:22.8,t:.44,pas:.68,debut:58});
  const fe2=new THREE.Mesh(new M.RoundedBoxGeometry(5.3,.34,.42,4,.12),new THREE.MeshStandardMaterial({color:'#1b36c4',roughness:.3}));fe2.castShadow=true;fe2.position.set(0,6.62,.5);ph.add(fe2);
  const t2=new THREE.CanvasTexture(p2.c);t2.colorSpace=THREE.SRGBColorSpace;t2.wrapT=THREE.RepeatWrapping;t2.anisotropy=8;const fe=new THREE.Mesh(sg2,new THREE.MeshStandardMaterial({map:t2,roughness:.92,side:THREE.DoubleSide,envMapIntensity:.6}));fe.castShadow=fe.receiveShadow=true;sc.add(fe);
  const cam=M.camera();return(t)=>{ecran(t);t2.offset.y=.42-(io(k01(t,.1,5.6))*.95+t*.012);const b=io(k01(t,0,6));M.orb(cam,mix(-.3,.1,b),mix(5.6,6.2,b),-8,mix(27,24.5,b),mix(13,9,b),mix(24,-9,b));
    return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,6,-8)),ap:20}}};
P.q1=()=>{const sc=M.monde({lum:[-15,22,6],vers:[0,1,-2]}),pg=new M.Page(sc,{sc:6.5,R:4,th:68*rad});pg.corps({s0:-9,s1:-3.2,debut:20});
  pg.ecrit('Ce contrat repart tout seul',0,.75,.72,{al:'center',f:'FrBlack'});pg.ecrit('pour douze mois.',0,-1.3,.72,{al:'center',f:'FrBlack'});pg.pose();
  const Q=question(pg,['Qu’est-ce qui','se renouvelle','tout seul ?'],-5.0,16.4,2.5,2.2);
  // roue des douze mois
  const ro=new THREE.Group(),R=2.75,e=M.encre('#1a2bb0'),ms=[...'JFMAMJJASOND'];
  for(const r of[R,R-1.02]){const m=new THREE.Mesh(new THREE.TorusGeometry(r,.075,14,110),M.acier());m.castShadow=true;ro.add(m)}
  ms.forEach((m,i)=>{const l=M.rang(m,.68,e,{ep:.3,bis:.015}),a=-i/12*Math.PI*2;const p=new THREE.Group();p.rotation.z=a;l.position.set(0,R-.85,-.15);p.add(l);ro.add(p);const s=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,R-1.02,8),M.acier());s.castShadow=true;const p2=new THREE.Group();p2.rotation.z=a+Math.PI/12;s.position.y=(R-1.02)/2;p2.add(s);ro.add(p2)});
  const mo=new THREE.Mesh(new THREE.CylinderGeometry(.98,.98,.34,48),M.encre('#ffe000',{roughness:.45}));mo.rotation.x=Math.PI/2;mo.castShadow=true;const cx=new THREE.Group();cx.add(ro,mo);const un=M.rang('1 AN',.52,M.encre('#151a33'),{ep:.1,bis:.01});un.position.set(0,-.26,.17);cx.add(un);sc.add(cx);
  const h1=M.surligne(10.2,1.2);pg.place(h1,0,1.0,.015);const h2=M.surligne(6.6,1.2);pg.place(h2,0,-1.05,.015);const cam=M.camera();
  return(t)=>{Q(k01(t,.02,1.15));const k=k01(t,-.25,2.2),x=mix(-6.6,2.0,out(k)*.55+k*.45);cx.position.set(x,R+.09,-2.15);ro.rotation.z=-x/R+.2;h1.set(cl((x+5.1)/10.2+.1*k));h2.set(io(k01(t,1.0,1.7)));
    M.orb(cam,mix(-.4,0,k),3.4,-4,mix(29,28,k),mix(17,22,k),mix(9,2,k));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(x*.4,2.4,-2)),ap:9}}};
P.q2=()=>{const sc=M.monde({lum:[19,27,3],vers:[0,2,-15],ouv:.85}),pg=new M.Page(sc,{sc:24,R:5,th:60*rad,s0:-8,s1:46,ppu:104});const mo=['JANV','FÉVR','MARS','AVR','MAI','JUIN','JUIL','AOÛT','SEPT','OCT','NOV','DÉC'];
  pg.corps({x0:-12.4,x1:-4.6,s1:24.5,debut:10});pg.corps({x0:4.6,x1:12.4,s1:24.5,debut:150});
  const g=pg.g;g.fillStyle='#dfe4f6';g.fillRect(pg.X(-3.9),pg.Y(26.6),7.8*pg.ppu,36*pg.ppu);g.fillStyle='#ffd9d0';g.fillRect(pg.X(-3.9),pg.Y(24),7.8*pg.ppu,7.5*pg.ppu);
  mo.forEach((m,i)=>{const s=-4.6+i*2.35;pg.trait(-3.9,3.9,s-.55,.05,'#1b36c4');pg.ecrit(m,-3.5,s,1.0,{f:'FrBlack',c:i>8?'#c02a1c':'#1a2bb0'})});pg.ecrit('FIN',0,24.4,1.5,{f:'FrBlack',c:'#c02a1c',al:'center'});pg.pose();
  const Q=question(pg,['Comment j’arrête,','et combien','de temps avant ?'],-6.0,35.4,2.35,2.1);
  const ga=M.rang('3 MOIS AVANT',.86,M.encre('#c02a1c'));pg.place(ga,0,16.35);ga.add(M.charniere(ga.larg));
  // l'enveloppe
  const en=new THREE.Group(),pa=new THREE.MeshStandardMaterial({color:'#fffdf5',roughness:.85,envMapIntensity:.7});const bo=new THREE.Mesh(new M.RoundedBoxGeometry(3.3,.2,2.1,3,.06),pa);bo.castShadow=true;en.add(bo);
  {const c=document.createElement('canvas');c.width=1056;c.height=672;const h=c.getContext('2d');h.fillStyle='#fffdf5';h.fillRect(0,0,1056,672);h.strokeStyle='#b9b4a4';h.lineWidth=7;h.beginPath();h.moveTo(0,0);h.lineTo(528,372);h.lineTo(1056,0);h.moveTo(0,672);h.lineTo(410,290);h.moveTo(1056,672);h.lineTo(646,290);h.stroke();h.fillStyle='#1a2bb0';h.font='900 150px FrBlack';h.textAlign='center';h.fillText('J’ARRÊTE',528,590);const x=new THREE.CanvasTexture(c);x.colorSpace=THREE.SRGBColorSpace;x.anisotropy=8;const f=new THREE.Mesh(new THREE.PlaneGeometry(3.26,2.06),new THREE.MeshStandardMaterial({map:x,roughness:.85,envMapIntensity:.7}));f.rotation.x=-Math.PI/2;f.position.y=.105;en.add(f)}
  sc.add(en);const cam=M.camera(),TC=1.78;return(t)=>{Q(k01(t,.05,1.75));const k=io(k01(t,-.45,1.95)),s=mix(-3.4,18.6,k);en.position.set(.9*Math.sin(s*.33),.22+.12*Math.sin(t*7),-s);en.rotation.set(.1*Math.cos(t*7),.22*Math.cos(s*.33),.06*Math.sin(t*5));en.scale.setScalar(1.15);
    ga.rotation.x=t<TC?.06:mix(.06,84*rad,spring((t-TC)*1.3,2.4,7));const sh=tremble(t,TC);M.orb(cam,.75+sh*.4,4.4+sh,mix(-7.5,-16.2,k),mix(26,30,k),mix(31,25,k),mix(-4,4,k));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,.5,-Math.min(s,16))),ap:12}}};
P.q3=()=>{const sc=M.monde({lum:[-16,18,-10],vers:[0,0,-4],ouv:.85}),pg=new M.Page(sc,{sc:40,s0:-14,s1:22,ppu:120});pg.corps({s0:-14,s1:22,debut:60,x0:-12.6,x1:12.6,trous:[[-14,14,-4.4,9.4]]});
  pg.ecrit('Les 11 mois qui restent,',0,-2.4,.92,{al:'center',f:'FrBold'});pg.ecrit('à 29 € par mois',0,-3.85,.92,{al:'center',f:'FrBold'});pg.pose();
  const Q=question(pg,['Qu’est-ce que je paie,','si j’arrête ?'],-6.7,8.4,1.75,1.75);
  const to=M.rang('319 €',2.9,M.encre('#1a2bb0',{roughness:.34}),{ep:1,bis:.05,ser:.22});pg.place(to,.35,-.9);const cam=M.camera();
  return(t)=>{Q(k01(t,.05,1.1));to.L.forEach((l,i)=>{l.m.scale.z=Math.max(.02,(i===3?1.3:[1.8,2.4,3.0][i])*spring((t-.35-i*.13)*.95,1.1,4.6))});const k=io(k01(t,-.3,2.6));M.orb(cam,mix(.1,.6,k),.6,mix(-1.9,-1.5,k),mix(37.5,36,k),mix(66,57,k),mix(-16,13,k),mix(3,-2,k));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,1.6,-1)),ap:11}}};
P.q4=()=>{const sc=M.monde({lum:[-16,20,7],vers:[0,1,-2]}),pg=new M.Page(sc,{sc:5.2,R:3.4,th:74*rad});pg.corps({s0:-9,s1:-3.7,debut:130});pg.ecrit('Le prix peut évoluer.',0,-2.3,.84,{al:'center',f:'FrBlack'});pg.pose();
  const Q=question(pg,['Qu’est-ce qu’ils','peuvent changer','sans me demander ?'],-5.0,14.7,1.78,1.7);
  const e=M.encre('#151a33'),r=M.encre('#c02a1c'),ran=M.rang('29 €',2.6,e,{ep:.75,bis:.04,ser:.12}),tr=M.rang('3',2.6,r,{ep:.75,bis:.04});const n=pg.place(ran,0,.6);ran.rotation.x=Math.PI/2;ran.position.z=.05;const n3=pg.place(tr,0,.6);tr.rotation.x=Math.PI/2;tr.position.z=.05;
  const d=ran.L[0],x2=d.position.x;const h=M.surligne(9.6,1.4);pg.place(h,0,-2.0,.015);const cam=M.camera();
  return(t)=>{Q(k01(t,.05,1.5));const a=inn(k01(t,.62,.95)),b=spring((t-.88)*1.25,2.2,6.5);
    d.rotation.x=-86*rad*a;d.position.y=-1.1*io(k01(t,.9,1.2));tr.position.set(x2+tr.larg/2+.02,0,.05);tr.rotation.x=mix(.05,Math.PI/2,b);tr.visible=t>.88;h.set(io(k01(t,1.45,2.0)));
    const k=k01(t,0,2.6);M.orb(cam,mix(.1,.55,io(k)),2.5,-3.4,mix(32.5,31,k),15,mix(-15,-7,k));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,1.8,-.6)),ap:8}}};
P.clic=()=>{const sc=M.monde({lum:[-13,24,-9],vers:[0,0,0]}),pg=new M.Page(sc,{sc:40,s0:-14,s1:22,ppu:110});pg.corps({s0:-14,s1:22,x0:-12.6,x1:12.6,debut:40});pg.pose();
  const w=8.4,h=16.4,c=document.createElement('canvas');c.width=1092;c.height=2132;const g=c.getContext('2d'),tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const ph=new THREE.Group(),co=new THREE.Mesh(new M.RoundedBoxGeometry(w+.4,h+.4,.6,8,.29),new THREE.MeshStandardMaterial({color:'#1b2036',roughness:.25,metalness:.7}));co.castShadow=true;ph.add(co);const ec=new THREE.Mesh(new M.RoundedBoxGeometry(w,h,.02,6,.009),new THREE.MeshBasicMaterial({color:'#f4f6fd'}));ec.position.z=.3;const sc2=new THREE.Mesh(new THREE.PlaneGeometry(w-.5,h-.7),new THREE.MeshBasicMaterial({map:tx}));sc2.position.z=.32;ph.add(ec,sc2);
  g.fillStyle='#f4f6fd';g.fillRect(0,0,1092,2132);g.fillStyle='#5a6180';g.font='700 56px Grot';g.fillText('Gemini Notebook',60,120);
  g.fillStyle='#1b36c4';g.beginPath();g.roundRect(180,200,850,250,60);g.fill();g.fillStyle='#fff';g.font='650 70px Grot';g.fillText('Qu’est-ce qui se',240,305);g.fillText('renouvelle tout seul ?',240,393);
  g.fillStyle='#151a33';g.font='750 96px Grot';['Le contrat repart','pour un an, sauf','si tu écris trois','mois avant.'].forEach((l,i)=>g.fillText(l,60,640+i*124));g.fillStyle='#e3e8fb';g.beginPath();g.roundRect(60,1290,970,150,40);g.fill();g.fillStyle='#1b36c4';g.font='750 62px Grot';g.fillText('1',110,1387);g.fillStyle='#151a33';g.fillText('Contrat, article 4',190,1387);g.fillStyle='#8a90a8';g.font='600 62px Grot';g.fillText('interface simplifiée',60,1570);
  ph.position.y=.32;ph.rotation.x=-Math.PI/2;const G=new THREE.Group();G.add(ph);sc.add(G);
  const bt=new THREE.Group(),dq=new THREE.Mesh(new THREE.CylinderGeometry(.98,1.02,.5,56),new THREE.MeshStandardMaterial({color:'#1b36c4',roughness:.3,envMapIntensity:1.2}));dq.castShadow=true;bt.add(dq);const u=M.rang('1',.95,new THREE.MeshStandardMaterial({color:'#fff',roughness:.5}),{ep:.05,bis:.01});u.rotation.x=-Math.PI/2;u.position.set(0,.25,.47);bt.add(u);bt.scale.setScalar(.8);bt.position.set(1.75,.7,-.1);G.add(bt);
  const mn=M.main('doigt',10);sc.add(mn);const cam=M.camera(),TC=2.25;
  return(t)=>{const k=io(k01(t,0,3.4)),d=inn(k01(t,1.55,TC)),p=t<TC?0:Math.exp(-7*(t-TC))*.9+.1;bt.position.y=.72-.3*(t<TC?0:cl(p+.25));u.parent.scale.setScalar(1+.05*Math.sin(t*9)*(t<TC));
    const o=new THREE.Vector3(1.75,.9,-.2);G.rotation.y=.07;o.applyAxisAngle(new THREE.Vector3(0,1,0),.07);const av=out(k01(t,.5,1.4));mn.position.set(o.x+mix(6,1.2,av)-1.2*d,mix(6,2.6,av)*(1-d)+o.y-(t<TC?0:.28*cl(p+.25)),o.z-mix(5,.9,av)*(1-d));
    const z=t>2.6?inn(k01(t,2.6,3.45)):0;M.orb(cam,mix(.1,2,z),0,mix(-.8,1.2,z),mix(34,16,z),mix(72,80,z),mix(9,-3,k),mix(-3,1,k));mn.vise(cam,.0);return{sc,cam,foc:cam.position.distanceTo(o),ap:12}}};
P.ligne=()=>{const sc=M.monde({lum:[-20,17,-7],vers:[0,0,-3]}),pg=new M.Page(sc,{sc:15,R:5,th:60*rad});pg.corps({s1:20,s0:-9,debut:60,t:.5,pas:.8,trous:[[-14,14,-2.0,3.5]]});
  pg.ecrit('Sans lettre de ta part, ce contrat repart pour',.2,2.75,.46,{al:'center',f:'FrBody'});pg.pose();const e=M.encre(),j=M.rang('UN AN',1.5,e),k=M.rang('DE PLUS',1.5,e);pg.place(j,.45,.65);pg.place(k,.45,-1.45);j.add(M.charniere(j.larg));k.add(M.charniere(k.larg));
  const h=M.surligne(j.larg+1.3,1.95),h2=M.surligne(k.larg+1.3,1.95);pg.place(h,.45,1.4,.32);pg.place(h2,.45,-.7,.32);const bt=new THREE.Group(),dq=new THREE.Mesh(new THREE.CylinderGeometry(.95,.99,.5,48),new THREE.MeshStandardMaterial({color:'#1b36c4',roughness:.3}));dq.castShadow=true;bt.add(dq);const u=M.rang('1',.95,new THREE.MeshStandardMaterial({color:'#fff'}),{ep:.05,bis:.01});u.rotation.x=-Math.PI/2;u.position.set(0,.25,.47);bt.add(u);sc.add(bt);const cam=M.camera();
  return(t)=>{const a=out(k01(t,0,.75));const b=spring((t-.45)*1.1,1.6,6);bt.position.set(-4.55,mix(5,.27,cl(b,0,1.2)),-1.4);const l=.5*k01(t,.2,.5)*(1+.15*Math.sin(t*50));j.rotation.x=l*(1-out(k01(t,.75,1.0)));k.rotation.x=l*(1-out(k01(t,1.05,1.35)));h.set(io(k01(t,.75,1.15)));h2.set(io(k01(t,1.1,1.55)));
    M.orb(cam,mix(6,.1,a),.4,mix(-13,.2,a),mix(26,31,a)-k01(t,.7,2.4)*1.5,mix(14,42,a),mix(30,14,a)-k01(t,.7,2.4)*7,mix(9,-3,a));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,.3,-.2)),ap:mix(26,17,a)}}};
P.page=()=>{const sc=M.monde({lum:[-14,26,-8],vers:[0,0,0],ouv:.62,fond:'#2c3f9a'}),ta=new THREE.Mesh(new THREE.PlaneGeometry(90,90),new THREE.MeshStandardMaterial({color:'#2f49b8',roughness:.8,envMapIntensity:.5}));ta.rotation.x=-Math.PI/2;ta.position.y=-.35;ta.receiveShadow=true;sc.add(ta);
  const pg=new M.Page(sc,{sc:60,x0:-8,x1:8,s0:-9.6,s1:12.6,ppu:170});pg.ecrit('Contrat d’abonnement',-7,10.6,1.25,{f:'FrBlack'});pg.ecrit('exemple inventé',-7,9.75,.62,{f:'FrBody'});pg.trait(-7,7,9.35,.06);
  const L=pg.corps({x0:-7,x1:2.1,s1:8.4,s0:-9.4,t:.56,pas:.87,texte:M.COURT,une:true});const pl=pg.pose();pl.castShadow=true;
  const S=['repart pour un an de plus,|ça|repart ?','trois mois avant la fin|arrêter,|quand ?','les mois qui restent sont dus|je paie|quoi ?','Le prix peut évoluer,|ils changent|quoi ?'].map(x=>x.split('|'));const hs=[],ms=[];
  S.forEach(([p,u,v])=>{const R=pg.phrase(L,p),s=R[0][0];hs.push(R.map(([s,a,b])=>{const q=M.surligne(b-a+.5,.86);pg.place(q,(a+b)/2,s+.15,.02);return q}));ms.push([u,v].map((x,i)=>{const m=M.manuscrit(x,1.15);pg.place(m,2.5+m.w/2,s+.45-i*1.0,.02);return m}))});
  const cam=M.camera();return(t)=>{hs.forEach((l,i)=>l.forEach((q,j)=>q.set(io(k01(t,.05+i*.2+j*.18,.3+i*.2+j*.18)))));ms.forEach(([a,b],i)=>{a.set(k01(t,.15+i*.2,.4+i*.2));b.set(k01(t,.35+i*.2,.65+i*.2))});const k=out(k01(t,0,2.7));M.orb(cam,mix(.3,.95,k),0,mix(-1,1.9,k),mix(38,48,k),mix(82,76,k),0,mix(-9,-4,k));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,0,0)),ap:8}}};
P.chute=()=>{const S=scenePiege(false),{sc,pg,j1,j2,b,nb}=S,mn=M.main('stylo',16);sc.add(mn);const cam=M.camera();const v=M.rang('EN AYANT LU',1.24,M.panneau());nb.add(v);
  const ax=.68;[b,v].forEach(r=>{r.L.forEach(l=>{l.m.position.y=-ax;l.position.y=ax})});const h1=M.surligne(j1.larg+1.5,2.3),h2=M.surligne(j2.larg+1.3,1.9);pg.place(h1,-.2,2.12,.34);pg.place(h2,-.2,-.66,.3);
  return(t)=>{h1.set(io(k01(t,-.3,.35)));h2.set(io(k01(t,.1,.7)));const tw=(t>.8&&t<1.7)?Math.abs(Math.sin((t-.8)*14))*.07*(1-k01(t,.8,1.7)):0;j1.rotation.x=tw;j2.rotation.x=tw*.8;
    const f=(r,s)=>r.L.forEach((l,i)=>{const k=io(k01(t,1.0+l.x0*.045+.25,1.35+l.x0*.045+.25));l.rotation.x=s?-Math.PI*(1-k):Math.PI*k;l.visible=s?k>.5:k<=.5});f(b,0);f(v,1);
    const d=io(k01(t,.6,2.6));mn.position.set(mix(6.5,1.9,d),mix(5,1.5,d),mix(-1,1.2,d));M.orb(cam,-.1,.35,-3,mix(28.5,30.5,k01(t,0,2.8)),35,mix(3,-2,k01(t,0,2.8)));mn.vise(cam,.1);return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(0,.3,-1)),ap:12}}};
P.appel=()=>{const S=scenePiege(true),{sc,pg,b,nb,j1,j2}=S,mn=M.main('stylo',16);sc.add(mn);const cam=M.camera();b.visible=false;const v=M.rang('EN AYANT LU',1.24,M.panneau());nb.add(v);
  const h1=M.surligne(j1.larg+1.5,2.3),h2=M.surligne(j2.larg+1.3,1.9);pg.place(h1,-.2,2.12,.34);pg.place(h2,-.2,-.66,.3);const m=M.manuscrit('CLAUSE',1.8,BLEU,800);pg.place(m,1.3,-2.75,.02);
  return(t)=>{const w=k01(t,.15,1.25);m.set(w);const x0=1.3-m.w/2+.3,x=mix(x0,1.3+m.w/2-.3,w),go=io(k01(t,1.45,2.9)),wr=w>0&&w<1?Math.sin(t*34):0;mn.position.set(mix(x,.9,go),mix(.1+.12*Math.max(0,wr),1.75,go),mix(2.75-.35*wr,.1,go));
    const b=io(k01(t,0,.8)),c=io(k01(t,1.5,2.9));M.orb(cam,mix(mix(-.1,.0,b),-.1,c),mix(mix(.35,.2,b),.7,c),mix(mix(-3,1.2,b),-3,c),mix(mix(30.5,24.5,b),31.5,c),mix(mix(35,39,b),35,c),mix(-2,-3,c));mn.vise(cam,mix(.06,.16,go));return{sc,cam,foc:cam.position.distanceTo(new THREE.Vector3(.4,.2,1.4*(1-c))),ap:14}}};

const noms=Object.keys(T).filter(n=>n!=='fin');let cour=null,f=null,sc=null;const st=document.getElementById('st');
window.__setTime=t=>{let n=noms[0];for(const k of noms)if(t>=T[k]-1e-6)n=k;if(n!==cour){if(sc)M.jette(sc);f=P[n]();cour=n}const o=f(t-T[n]);sc=o.sc;o.t=t;M.rend(o.sc,o.cam,o);
  const s=ST.find(s=>t>=s[0]&&t<s[1]);const h=s?s.slice(2).map(l=>`<span>${l.replace(/\*(.+?)\*/g,'<b>$1</b>')}</span>`).join('<br>'):'';if(st.innerHTML!==h)st.innerHTML=h};
await M.init(document.getElementById('c'));await document.fonts.load('760 50px Grot');window.TOTAL=T.fin;window.READY=true;
