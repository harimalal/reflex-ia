// Socle des films « styles animés » : tout dépend de t seul.
import {cl,mix,seg,io,out,inn,pose,rebond,son,fr,alea,film} from '/libre/libre.js';import {met,quand,secoue,flot} from '/libre/dom.js';import {titres} from './titres.js';
export {cl,mix,seg,io,out,inn,pose,rebond,son,fr,alea,film,met,quand,secoue,flot,titres};
export const E=(h='',s='',p=document.body,c='a')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;e.style.cssText=s;p.append(e);return e},$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const fond=(a,c,e)=>E('',`background:radial-gradient(1100px 1100px at 50% 40%,${a},${c} 60%,${e})`,document.body,'fd'),scn=(s='')=>E('',s,document.body,'scn');
export const on=(e,v)=>{e.style.display=v?'block':'none';return v};
// arrivée avec élan / départ, bosse 0→1→0
export const vi=(t,a,d=.42)=>t<a?0:pose(seg(t,a,a+d)),fin=(t,b,d=.25)=>inn(seg(t,b-d,b)),bos=(t,a,d=.4)=>Math.sin(Math.PI*seg(t,a,a+d));
// trait qui se dessine (path avec pathLength=1)
export const trace=(e,p)=>{e.style.strokeDasharray='1 1.02';e.style.strokeDashoffset=1-cl(p);e.style.visibility=p<=.002?'hidden':'visible'};
export const lettres=e=>{e.innerHTML=[...e.textContent].map(c=>`<span style="display:inline-block;white-space:pre">${c}</span>`).join('');return[...e.children]};
export const txt=(e,h)=>{if(e.v!==h){e.v=h;e.innerHTML=h}};
export const nb=(n,d=0)=>n.toFixed(d).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
export const logo=(n,s=100)=>`<img src="/o/logos/${n}.svg" style="width:${s}px;height:${s}px;object-fit:contain;display:block">`;
export const pret=()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>console.error('image',i.src))));
