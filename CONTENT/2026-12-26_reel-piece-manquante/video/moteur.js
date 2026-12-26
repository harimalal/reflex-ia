/* Moteur image par image : tout est posé à 12 i/s, avec un léger tremblement d'une pose à l'autre. */
const cv=document.getElementById('c'),g=cv.getContext('2d');const W=1080,HT=1920,IM={};let F=0,T=0;
const FONDS=['bureau_a','bureau_b','bureau_c','boite','boite_b','boite_c','oeil','oeil_b','oeil_c','carte','carte_b','nuage','nuage_b','nuage_vide','micro','micro_nu','coffret','coffret_plein','gros','gros_b','gros_c','trois','trois_b','trois_c','mur_plein','mur_trou','mur_nu','mur_jaune','mur_eau','mur_lilas'];
const SPR=['tourA','tourB','tourC','tourD','tourF','saut','applaud','pas1','pas2','fier','curieux','montre','surpris','marche','env','envO','tel','bonbon','vol0','vol1','vol2','vol3','vol4','envN','ondeG0','ondeG1','ondeG2','ondeD0','ondeD1','ondeD2'];
function charge(n,src){return new Promise((ok,ko)=>{const i=new Image();i.onload=()=>{IM[n]=i;ok()};i.onerror=()=>ko(new Error(src));i.src=src})}
const L=[];FONDS.forEach(n=>{for(let v=0;v<3;v++)L.push(charge('f_'+n+'_'+v,`assets/f_${n}_${v}.jpg`))});SPR.forEach(n=>L.push(charge('s_'+n,`assets/s_${n}.png`)));
PZ.pieces.forEach(p=>L.push(charge(`p_${p.c}${p.r}`,`assets/p_${p.c}${p.r}.png`)));L.push(charge('cadre','assets/cadre.png'));
for(const k in LT)LT[k].let.forEach(l=>{for(let v=0;v<LT[k].var;v++)L.push(charge(`t_${k}_${l.i}_${v}`,`assets/t_${k}_${l.i}_${v}.png`))});
window.__ready=Promise.all(L.concat([document.fonts.ready]));
const h01=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7+17.3)*43758.5453;return x-Math.floor(x)};
const j=(s,a=1)=>(h01(F,s)*2-1)*a;                      // tremblement : change à chaque pose
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k;
const seg=(t,a,d)=>cl((t-a)/d),out3=x=>1-(1-x)**3,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2;
const chute=x=>x<=0?0:x>=1?1:(x<.62?(x/.62)**2:1-.10*Math.sin((x-.62)/.38*Math.PI));     // tombe, petit rebond de pâte
const K=PZ.W/1080,PH=1080*PZ.H/PZ.W;                    // repère « plateau » : 1080 de large
function cam(z,fx,fy,tx=540,ty=960){g.save();g.translate(tx,ty);g.scale(z,z);g.translate(-fx,-fy)}
const fin=()=>g.restore();
function fond(n){const im=IM[`f_${n}_${Math.floor(h01(F,3)*3)%3}`];g.drawImage(im,-4+j(1,.7),-4+j(2,.7),1088,1088*im.height/im.width)}
/* x = milieu des pieds, y = sol, h = hauteur visible (ou o.k = échelle commune à plusieurs poses) */
function sprite(n,x,y,h,o={}){const im=IM['s_'+n],[ax,ay,sh]=ANC[n],k=o.k||h/sh,w=im.width*k,H=im.height*k,v=sh*k,hop=o.hop||0;
  g.save();if(o.sol!==0){g.save();g.filter='blur(9px)';g.fillStyle=`rgba(96,52,40,${.34-.0015*hop})`;g.beginPath();g.ellipse(x+v*.05,y-v*.004,v*(o.sol||.17)*(1-hop*.002),v*.030,0,0,7);g.fill();g.restore()}
  g.translate(x+j(11+(o.s||0),1.1),y-hop+j(12+(o.s||0),.8));g.rotate((o.r||0)+j(13+(o.s||0),.007));g.scale((o.sx||1)*(o.fx||1),o.sy||1);
  g.shadowColor=`rgba(70,36,30,${o.omb??.26})`;g.shadowBlur=26;g.shadowOffsetX=20;g.shadowOffsetY=14;g.drawImage(im,-w*ax,-H*ay,w,H);g.restore()}
const PM=PZ.pieces.find(p=>p.c==1&&p.r==1);const PX=PM.x/K,PY=PM.y/K,PW=PM.w/K,PCX=PX+PW/2,PCY=PY+PW/2;
function piece(cx,cy,s=1,r=0,k='11'){const im=IM['p_'+k],w=im.width/K*s;g.save();g.translate(cx+j(21,.9),cy+j(22,.9));g.rotate(r+j(23,.006));g.drawImage(im,-w/2,-w/2*im.height/im.width,w,w*im.height/im.width);g.restore()}
/* ligne de lettres en pâte, posées une à une ; x = centre */
function lettres(k,x,y,t,t0,o={}){const d=LT[k],s=o.s||1,pas=o.pas??.045;d.let.forEach((l,n)=>{const u=(t-t0-n*pas)/.25;if(u<0)return;const c=u>=1?1:chute(u),dy=o.dy??-150,v=Math.floor(h01(Math.floor(F/2),n+k.length*7)*d.var)%d.var;
  g.save();g.translate(x+(l.x+l.w/2-d.l/2)*s+(h01(n,5)-.5)*4*s,y+(h01(n,6)-.5)*7*s+(1-c)*dy);g.rotate((h01(n,7)-.5)*.085+j(30+n,.008)+(1-c)*(h01(n,8)-.5)*.9);const q=s*(u<1?1.18-.18*c:1);g.scale(q*(u>=1&&u<1.7?1.05:1),q*(u>=1&&u<1.7?.94:1));
  g.drawImage(IM[`t_${k}_${l.i}_${v}`],-l.w/2,-l.h/2,l.w,l.h);g.restore()})}
/* papier découpé : bord irrégulier, ombre courte */
function papier(cx,cy,w,h,o={}){const sd=o.seed||1,n=Math.max(4,Math.round(w/70)),m=Math.max(2,Math.round(h/60)),a=o.a??4.5,P=[];const b=(i,q)=>(h01(i+sd*13,q+Math.floor(F/3)%2*.13)-.5)*2*a;
  for(let i=0;i<=n;i++)P.push([-w/2+w*i/n,-h/2+b(i,1)]);for(let i=1;i<=m;i++)P.push([w/2+b(i,2),-h/2+h*i/m]);for(let i=1;i<=n;i++)P.push([w/2-w*i/n,h/2+b(i,3)]);for(let i=1;i<m;i++)P.push([-w/2+b(i,4),h/2-h*i/m]);
  g.save();g.translate(cx,cy);g.rotate((o.r||0)+j(40+sd,.0025));g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();
  g.shadowColor='rgba(70,36,30,.34)';g.shadowBlur=14;g.shadowOffsetX=6;g.shadowOffsetY=9;g.fillStyle=o.c||'#FFF8EA';g.fill();g.shadowColor='transparent';
  if(!o.c){g.save();g.clip();g.globalAlpha=.055;g.strokeStyle='#7A4A34';for(let i=0;i<w/16;i++){const x=(h01(i,sd)-.5)*w,y=(h01(i,sd+1)-.5)*h,q=h01(i,sd+2)*6;g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+14*Math.cos(q),y+14*Math.sin(q));g.stroke()}g.restore()}
  g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.75)';g.stroke();if(o.dans)o.dans();g.restore()}
const ENC='#4A2A24';
function txt(s,x,y,t,c=ENC,al='center',f='Baloo'){g.font=`${t}px ${f}`;g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y)}
function etiquette(lignes,cx,cy,t,t0,o={}){const u=(t-t0)/.25;if(u<0)return;const c=out3(cl(u));const tl=o.t||54,ih=tl*1.12;g.font=`${tl}px Baloo`;const w=Math.max(...lignes.map((l,i)=>{g.font=`${o.tt?.[i]||tl}px Baloo`;return g.measureText(l).width}))+tl*1.3,h=ih*lignes.length+tl*.62;
  papier(cx,cy+(1-c)*70,w,h,{seed:o.seed||3,r:(o.r||0)+(1-c)*.08,c:o.c,dans:()=>lignes.forEach((l,i)=>txt(l,0,-h/2+tl*.31+ih*(i+.80),o.tt?.[i]||tl,o.cc?.[i]||ENC))})}
/* minutage */
const PHR={};TL.p.forEach(p=>PHR[p.id]=p);const S=id=>PHR[id].start,E=id=>PHR[id].end;
const M=(id,w,n=0)=>{const x=PHR[id].words.filter(q=>q.w.replace(/[.,«»:]/g,'')==w)[n];if(!x)throw Error('mot absent '+id+' '+w);return x.t0};
/* sous-titres : bandelette de papier, un mot surligné à la fois */
const SANS=new Set(['s1','s1b']);
function sousTitre(t){const p=TL.p.filter(p=>t>=p.start-.05).pop();if(!p||SANS.has(p.id)||t>p.end+.22||(p.id=='s7'&&(t>=M('s7','La')-.06||t<p.start+.24)))return;const nx=TL.p[TL.p.indexOf(p)+1];
  let c=0;p.words.forEach(w=>{if(t>=w.t0-.05)c=w.c});const W_=p.words.filter(w=>w.c==c);let sz=62;const lar=()=>{g.font=`${sz}px Baloo`;const e=g.measureText(' ').width;return W_.reduce((a,w)=>a+g.measureText(w.w).width,0)+e*(W_.length-1)};while(lar()>760)sz-=2;
  const w=lar(),h=sz*1.62,e=g.measureText(' ').width;papier(512,window.SY||1505,w+70,h,{seed:c+p.id.length*3+2,r:0,dans:()=>{let x=-w/2;const act=W_.filter(q=>t>=q.t0&&!/^[«»:]$/.test(q.w)).pop();W_.forEach(q=>{g.font=`${sz}px Baloo`;const a=g.measureText(q.w).width;
    if(q===act){g.save();g.translate(x+a/2,0);g.fillStyle='#FFD3BF';g.beginPath();g.roundRect(-a/2-9,-sz*.52,a+18,sz*1.06,16);g.fill();g.restore()}
    txt(q.w,x,sz*.33,sz,q===act?'#B5431F':ENC,'left');x+=a+e})}})}
