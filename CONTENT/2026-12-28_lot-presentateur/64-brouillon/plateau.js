// Plateau d'animation image par image : décors photo, objets détourés, 12 poses par seconde. Tout est recalculé depuis t.
import {cl,mix,seg,io,out,alea} from '/libre/libre.js';
export const pas=t=>Math.floor(t*12+1e-6)/12;
export const $=s=>document.querySelector(s);
// objet : largeur w, centre (x,y) ; ombre du soleil en haut à gauche, h = hauteur au-dessus de la table
export const o=(id,src,w,extra='')=>`<div class="o" id="${id}" style="width:${w}px;${extra}"><img src="img/p_${src}.webp" style="width:100%;display:block"></div>`;
export const txt=(id,html,css)=>`<div class="o" id="${id}" style="${css}">${html}</div>`;
export function pl(id,{x=0,y=0,r=0,s=1,h=1,op=1,lum=1,sx=1,sy=1}={}){const e=typeof id=='string'?$('#'+id):id,j=e._j??=Math.random();
  e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r}deg) scale(${s*sx},${s*sy})`;e.style.visibility=op<=.01?'hidden':'visible';e.style.opacity=op;
  e.style.filter=`brightness(${lum}) drop-shadow(${(4*h+2).toFixed(1)}px ${(6*h+3).toFixed(1)}px ${(3*h+2).toFixed(1)}px rgba(40,22,18,${(.55/(.75+h*.25)).toFixed(2)}))`}
export const cam=(id,{x=0,y=0,s=1}={})=>{$('#'+id+' .cam').style.transform=`translate(${x}px,${y}px) scale(${s})`};
// chute puis petit rebond amorti : 0 → 1
export const tombe=(t,a,d=.3)=>{const u=(t-a)/d;return u<=0?0:u<1?u*u:1-.09*Math.abs(Math.sin((u-1)*5))*Math.exp(-(u-1)*3)};
export const glisse=(t,a,d=.4)=>io(seg(t,a,a+d));
export const tremble=(t,a,f=10,d=.5)=>{const u=t-a;return u<0||u>d?0:f*Math.exp(-u*6)*Math.sin(u*52)};
// position le long d'une suite de points, à vitesse constante, avec rotation d'une roue de rayon R
export function rail(P,u,R){const L=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),T=L.reduce((a,b)=>a+b);let d=cl(u)*T,rot=0;
  for(let i=0;i<L.length;i++){const k=Math.min(d,L[i])/L[i],s=Math.sign(P[i+1][0]-P[i][0]);rot+=s*Math.min(d,L[i])/R*57.3;if(d<=L[i]||i==L.length-1)return{x:mix(P[i][0],P[i+1][0],k),y:mix(P[i][1],P[i+1][1],k),r:rot};d-=L[i]}}
export function plans(S,cles,F){const D=cles.map((k,i)=>i?S[k]-.08:0);return t=>{let n=0;while(n<cles.length-1&&t>=D[n+1])n++;cles.forEach((k,i)=>$('#'+k).style.display=i==n?'block':'none');
  document.body.style.filter=`brightness(${1+.008*Math.sin(Math.floor(t*12)*2.4)})`;F[cles[n]](t-S[cles[n]],t)}}
export {cl,mix,seg,io,out,alea};
// Écran filmé à l'iPhone : dalle de trois quarts, grille de pixels, reflet ; plan fixe, le zoom seul bouge. Contenu dessiné sur 1400 × 1900.
export const ecran=(id,h)=>`<div class="dalle" id="${id}"><div class="ec">${h}<div class="px"></div><div class="rf"></div></div><div class="vg"></div></div>`;
export const filme=(id,{x=700,y=560,z=1,ry=-15,rx=5,rz=1.6}={})=>{$('#'+id+' .ec').style.transform=`translate(540px,680px) perspective(2600px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)`};
export const claude=(id,dit='Bonjour',joint='')=>`<div class="mb"><b>Claude</b><span>Fichier</span><span>Édition</span><span>Affichage</span></div><div class="fen"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><em>Claude</em></div>
<div class="bj"><img src="/papier/logo-claude.svg">${dit}</div><div class="ch">${joint}<div id="${id}"></div><span class="pl">+</span><span class="go" id="${id}g">↑</span></div>`;
export const ecrit=(id,texte,p)=>{const n=Math.round(cl(p)*texte.length);$('#'+id).innerHTML=texte.slice(0,n)+(n<texte.length?'<u></u>':'')+`<span style="visibility:hidden">${texte.slice(n)}</span>`};
export const ECRAN=`<style>.dalle{position:absolute;inset:0;background:#fff;display:none;overflow:hidden}.ec{position:absolute;left:0;top:0;width:1400px;height:1900px;transform-origin:0 0;background:#fff;font-family:Inter;color:#17161a;outline:900px solid #f7f9fc;filter:brightness(1.035) saturate(1.12)}
.px{position:absolute;inset:-900px;background:repeating-linear-gradient(0deg,rgba(0,0,0,.028) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(255,0,0,.02) 0 1px,rgba(0,190,0,.014) 1px 2px,rgba(0,0,255,.02) 2px 3px)}
.rf{position:absolute;inset:-900px;background:linear-gradient(115deg,transparent 38%,rgba(255,255,255,.35) 45%,rgba(255,255,255,.08) 52%,transparent 58%)}.vg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,transparent 62%,rgba(70,110,190,.09) 100%)}
.mb{position:absolute;left:0;right:0;top:0;height:58px;background:#eef1f5;font-size:27px;display:flex;gap:36px;align-items:center;padding:0 34px}.fen{position:absolute;left:0;right:0;top:58px;height:82px;background:#fafbfd;border-bottom:2px solid #e3e7ed;text-align:center;font:600 30px/82px Inter}.fen i{position:absolute;top:28px;width:26px;height:26px;border-radius:50%}.fen i:nth-child(1){left:32px}.fen i:nth-child(2){left:72px}.fen i:nth-child(3){left:112px}.fen em{font-style:normal}
.bj{position:absolute;left:0;right:0;top:225px;text-align:center;font:500 84px/1 NS;letter-spacing:-.02em}.bj img{height:86px;vertical-align:-14px;margin-right:26px}
.ch{position:absolute;left:180px;width:1040px;top:380px;height:510px;background:#fff;border:3px solid #dfe3ea;border-radius:44px;box-shadow:0 18px 50px #2a4a7a1f;padding:46px 50px;font:500 72px/1.24 Inter;letter-spacing:-.025em}.ch u{display:inline-block;width:5px;height:70px;background:#D97757;vertical-align:-10px;margin-left:4px}.pl{position:absolute;left:48px;bottom:32px;font:300 74px/1 Inter;color:#8a867a}.go{position:absolute;right:36px;bottom:34px;width:92px;height:92px;border-radius:26px;background:#D97757;color:#fff;text-align:center;font:700 58px/88px Inter}
.nav{position:absolute;inset:0;background:#fff}.nav>img{mix-blend-mode:multiply;filter:brightness(1.05)}.nav .b{height:112px;background:#eef1f5;position:relative}.nav .b i{position:absolute;top:42px;width:26px;height:26px;border-radius:50%}.nav .b span{position:absolute;left:210px;right:60px;top:24px;height:64px;border-radius:32px;background:#fff;font:500 30px/64px Inter;text-align:center;color:#67645c}.nav>img{position:absolute;left:73px;top:150px;width:1254px;display:none}
.cur{position:absolute;left:0;top:0;width:58px;filter:drop-shadow(0 6px 8px #0006)}.ch:has(.jt){height:760px}.jt{height:380px;border-radius:26px;border:3px solid #e2ddd0;display:block;margin-bottom:26px}
.rep{position:absolute;left:110px;right:110px;top:215px;font:500 50px/1.2 Inter;letter-spacing:-.02em}.rep h4{font:500 62px/1 NS;margin-bottom:40px}.rep h4 img{height:62px;vertical-align:-10px;margin-right:22px}.rep div{display:grid;grid-template-columns:300px 1fr 330px;gap:20px;padding:30px 24px;border-top:3px solid #dfdacc}.rep div.x{background:#f8dfd2;border-radius:20px;border-color:transparent;font-weight:800}.rep b{font-weight:700}
</style>`;
export const page=(imgs,titre)=>`<div class="nav"><div class="b"><i style="left:36px;background:#ff5f57"></i><i style="left:78px;background:#febc2e"></i><i style="left:120px;background:#28c840"></i><span>${titre}</span></div>${imgs.map(i=>`<img src="ecran/${i}.png" data-i="${i}">`).join('')}<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l15 12-7 .8L8.6 21z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg></div>`;
export const montre=(id,i)=>document.querySelectorAll(`#${id} [data-i]`).forEach(e=>e.style.display=e.dataset.i==i?'block':'none');
export const souris=(id,x,y,clic=0)=>{$('#'+id+' .cur').style.transform=`translate(${x}px,${y}px) scale(${1-.16*clic})`};
// Aides communes aux films d'écran : caméra par étapes [[instant, vue]], relais des scènes, écran de commentaire, surligneur
export const vues=(id,t,K,d=.6)=>{let v={x:700,y:640,z:.86,ry:-13,rx:5,rz:1.4,...K[0][1]};for(const[a,b,e]of K.slice(1)){const k=io(seg(t,a,a+(e||d)));for(const c in b)v[c]=mix(v[c],b[c],k)}filme(id,v)};
export const montrer=(id,k)=>{$('#'+id).style.display=k?'block':'none'};
export const relais=(S,F)=>{const K=Object.keys(F),D=K.map((k,i)=>i?S[k]-.08:0);return t=>{let n=0;while(n<K.length-1&&t>=D[n+1])n++;K.forEach((k,i)=>$('#'+k).style.display=i==n?'block':'none');const l=document.querySelectorAll('#'+K[n]+' .dalle');if(l.length==1)l[0].style.display='block';F[K[n]](t)}};
export const scene=(id,...h)=>`<section id="${id}">${h.join('')}</section>`;
export const sur=(id,k,c='#ffe45c')=>{$('#'+id).style.background=`linear-gradient(${c},${c}) no-repeat 0 60%/${(100*cl(k)).toFixed(1)}% 82%`};
export const apparait=(id,k,dy=60)=>{const e=$('#'+id);e.style.opacity=cl(k*1.6);e.style.transform=`translateY(${(1-out(cl(k)))*dy}px)`};
const CUR='<svg class="cur" viewBox="0 0 24 24"><path d="M4 2l15 12-7 .8L8.6 21z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>';
export const curseur=CUR;
export const commentaire=id=>`<div class="cm"><h3>Commentaires</h3><div class="li" style="top:260px">Ajoute un commentaire pour recevoir le système</div><div class="in" id="${id}"></div><div class="pu">Publier</div>${CUR}</div>`;
export const appel=(e,id,mot,t,a,v={})=>{ecrit(id,mot,seg(t,a+.15,a+.65));const m=glisse(t,a+.7,.5);souris(e,mix(900,1200,m),mix(900,570,m),seg(t,a+1.25,a+1.32)-seg(t,a+1.4,a+1.5));filme(e,{x:700,y:560,z:mix(.71,.75,glisse(t,a+.1,1.2)),ry:-12,...v})};
export const barre=t=>`<div class="bar"><i style="left:36px;background:#ff5f57"></i><i style="left:78px;background:#febc2e"></i><i style="left:120px;background:#28c840"></i><span>${t}</span></div>`;
export const COMMUN=ECRAN+`<style>.bar{position:absolute;left:0;right:0;top:0;height:112px;background:#eef1f5}.bar i{position:absolute;top:42px;width:26px;height:26px;border-radius:50%}.bar span{position:absolute;left:210px;right:60px;top:24px;height:64px;border-radius:32px;background:#fff;font:500 30px/64px Inter;text-align:center;color:#67645c}
.fe{position:absolute;inset:0;background:#fff}.cm{position:absolute;inset:0;background:#fff}.cm h3{font:700 54px/150px Inter;text-align:center;border-bottom:2px solid #e6e6e6}.cm .li{position:absolute;left:80px;font:500 44px/1.3 Inter;color:#8a8a8a}.cm .in{position:absolute;left:60px;right:60px;top:480px;height:190px;border:4px solid #dbdbdb;border-radius:95px;font:800 112px/182px 'Inter Display';padding-left:70px;color:#D97757;letter-spacing:-.02em}.cm .pu{position:absolute;right:120px;top:530px;font:700 52px/90px Inter;color:#0095f6}
.cm .in u{height:110px;width:6px;background:#D97757;display:inline-block;vertical-align:-14px}</style>`;
