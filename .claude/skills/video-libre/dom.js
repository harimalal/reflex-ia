// Aides pour un film en HTML (sections) avec présentateur en bas : tout ce qui compte reste au-dessus de y = 1230.
import {cl,mix,seg,io,out,pose,rebond} from './libre.js';
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// place un élément : {x,y décalage px, r degrés, s échelle, sx, sy, o opacité, p transformation en plus}
export const met=(e,{x=0,y=0,r=0,s=1,sx=1,sy=1,o=1,p=''}={})=>{if(typeof e=='string')e=$(e);e.style.transform=`${p} translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${(s*sx).toFixed(4)},${(s*sy).toFixed(4)})`;e.style.opacity=o;e.style.visibility=o<=.002?'hidden':'visible'};
export const flot=(t,k=0,a=6)=>a*Math.sin(t*1.7+k*2.1)+a*.4*Math.sin(t*2.9+k);
// entrée avec élan : 0 → 1, dépasse un peu
export const vient=(t,a,d=.42)=>pose(seg(t,a,a+d)),part=(t,a,d=.3)=>{const u=seg(t,a,a+d);return u*u*u};
export const secoue=(t,a,f=14,d=.45)=>{const u=t-a;return u<0||u>d?0:f*Math.exp(-u*8)*Math.sin(u*62)};
// frappe au clavier sans que la mise en page bouge : le reste du texte est là, invisible
export const tape=(e,texte,p,curseur=true)=>{if(typeof e=='string')e=$(e);const n=Math.round(cl(p)*texte.length);e.innerHTML=texte.slice(0,n)+(curseur?`<span style="color:#D97757;margin-right:-.3em">|</span>`:'')+`<span style="visibility:hidden">${texte.slice(n)}</span>`};
// titre : chaque ligne arrive par le bas dans un masque
export const lignes=(e,t,a,pas=.09)=>$$('.li',e).forEach((l,i)=>{const u=vient(t,a+i*pas,.4);l.firstChild.style.transform=`translateY(${((1-u)*110).toFixed(2)}%)`});
export const titre=h=>h.split('|').map(l=>`<span class="li" style="display:block;overflow:hidden;padding:.02em .1em .12em;margin-bottom:-.12em"><span style="display:inline-block">${l.replace(/\*(.+?)\*/g,'<b>$1</b>')}</span></span>`).join('');
// scènes : {cle:(u,t,section)=>…}, u = secondes depuis le début de la phrase ; <section id="cle"> affichée de sa phrase à la suivante
export function scenes(S,T,F,avance=.1){const K=Object.keys(F),D=K.map((k,i)=>i?S[k]-avance:0);$$('h1[data-t]').forEach(h=>h.innerHTML=titre(h.dataset.t));
  return t=>{let n=0;while(n<K.length-1&&t>=D[n+1])n++;K.forEach((k,i)=>{const e=document.getElementById(k);if(e)e.style.display=i==n?'block':'none'});const k=K[n],e=document.getElementById(k),h=e&&$('h1[data-t]',e);if(h)lignes(h,t,n?D[n]+.04:-9);F[k](t-S[k],t,e)}}
// instant où un mot est prononcé, estimé d'après sa place dans la phrase (« sous » d'un seul tenant)
export const quand=(S,T)=>(k,mot)=>{const s=T.SUB[T.V.findIndex(v=>v[0]==k)][2],i=s.indexOf(mot);if(i<0)throw Error(`« ${mot} » absent de ${k}`);return S[k]+(S[k+'_f']-S[k])*i/s.length};
export const LOGO='<img src="/papier/logo-claude.svg" style="width:1.15em;height:1.15em;vertical-align:-.2em;margin-right:.3em">';
