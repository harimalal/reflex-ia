// Briques du lot « systèmes » : lignes d'un système qui se construit, gros chiffres, fiches de classement.
import {son} from '/libre/libre.js';
export const V='#5B4BD6',O='#D97757',G='#0E9F6E',R='#E5383B',N='#0F1020';
export const ligne=(k,t,c=V,h=150)=>`<div class="c" style="height:${h}px;display:flex;align-items:center;gap:28px;padding:0 30px;border-radius:30px"><b style="flex:none;width:${k.length>3?250:110}px;text-align:center;background:${c};color:#fff;border-radius:20px;padding:20px 0;font:900 ${k.length>7?34:44}px Inter;letter-spacing:-.02em">${k}</b><span style="font:700 42px/1.22 Inter;letter-spacing:-.035em">${t}</span></div>`;
// pile(P,[[clé,texte,moment,couleur?]…],{y,h,pas,b}) : chaque ligne arrive à son moment et reste
export const pile=(P,l,{y=400,h=150,pas,b=99,x=60,w=960,bruit='pop'}={})=>l.map(([k,t,a,c],i)=>{son(a,bruit,.45);return P.add(ligne(k,t,c,h),{x,y:y+i*(pas||h+22),w,a,b,de:'d'})});
export const gros=(n,t,c=N,s=250)=>`<div class="c" style="text-align:center;padding:40px 20px 46px"><div class="n" style="font-size:${s}px;color:${c}">${n}</div><div style="font:800 52px/1.2 Inter;letter-spacing:-.04em;margin-top:24px">${t}</div></div>`;
export const pil=(P,t,o,c=N)=>{const{a}=o;son(a,'tac',.5);return P.add(`<div class="pil" style="background:${c}">${t}</div>`,{w:0,z:8,de:'z',...o,s:'width:max-content;left:540px;translate:-50% 0'})};
