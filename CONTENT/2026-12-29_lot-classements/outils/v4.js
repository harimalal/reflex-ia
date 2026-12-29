// Lot « classements » v4 (retour de Hari, 29/12/2026 soir : « trop de graphiques, jauges pas top. Fais comme sur le site :
// prends les comparatifs, fais des zooms et des explications. Vraies interfaces, mises en situation, hook visuel dense
// dans les 2 premières secondes, fais varier le fond, inspire-toi des carrousels »).
// Briques : fonds pastel qui changent par partie, fenêtre du vrai comparatif avec caméra et projecteur, ordinateur portable,
// cartes + / − façon carrousel, note qui tombe comme un tampon, podium, rafale d'ouverture.
import {son,cl,mix,seg,io,out,pose,rebond} from '/libre/libre.js';
import {OUTILS,logo} from './rank.js';
export const INK='#0F1020',GRIS='#6A6B80',ACC='#D97757',OR='#E9A92B';
// valeur au temps t : K=[[t,{…},durée?],…], chaque clé part de la valeur atteinte avant elle
export const kf=(t,K,d0=.7)=>{const v={...K[0][1]};for(const[a,b,d=d0]of K.slice(1)){if(t<a)break;const u=io(seg(t,a,a+d));for(const c in b)v[c]=mix(v[c]??(c=='z'||c=='s'?1:0),b[c],u)}return v};
// fonds pâles des carrousels Reflex IA (lavande, rose, menthe, ciel, pêche) : jamais saturés, toujours flous
const G=(a,b,c)=>`radial-gradient(980px 860px at 4% 12%,${a} 0%,rgba(255,255,255,0) 72%),radial-gradient(900px 980px at 106% 60%,${b} 0%,rgba(255,255,255,0) 74%),radial-gradient(760px 700px at 8% 92%,${b} 0%,rgba(255,255,255,0) 70%),${c}`;
export const PAL={lavande:G('#E3DAFA','#DAE4FA','#F7F4FD'),rose:G('#F9D8E5','#ECDDF7','#FDF5F8'),menthe:G('#D2EFE2','#D8EBF7','#F4FBF8'),ciel:G('#D4E5FA','#E3DEF9','#F4F8FD'),peche:G('#F9DAC6','#F7E0EA','#FEF8F3'),
 clair:'radial-gradient(900px 760px at 4% 17%,#F8D9C5 0%,rgba(248,217,197,0) 72%),radial-gradient(860px 900px at 104% 62%,#D6E3FA 0%,rgba(214,227,250,0) 74%),radial-gradient(820px 760px at 6% 80%,#EFD6E8 0%,rgba(239,214,232,0) 72%),#FCF5F3'};
export function fonds(P,L){L.forEach(([t,n],i)=>{const e=P.add('',{x:0,y:0,w:1080,ht:1920,a:-1,de:'o',z:0,s:`background:${PAL[n]}`});if(i)e.ex=u=>({o:io(seg(u,t-.35,t+.35))})})}
// fenêtre du vrai comparatif : cam=[[t,{cx,cy,z},durée]] (centre en pixels de l'image, z = échelle) ; hl=[[a,b,x,y,w,h]] projecteur
export function nav(P,src,{x=40,y=330,w=1000,h=880,a,b,cam,hl=[],z=10,titre='Le comparatif complet',fy}){
 const vh=h-72,FY=fy??vh/2;son(a,'souffle',.4);hl.forEach(([t])=>son(t,'tac',.35));
 const e=P.add(`<div class="nv" style="width:100%;height:100%;border-radius:38px;background:#fff;border:2px solid #ECE9F8;box-shadow:0 50px 90px -24px rgba(50,40,110,.34),0 10px 24px rgba(50,40,110,.08);overflow:hidden;transform-origin:50% 0">
 <header style="height:72px;display:flex;align-items:center;gap:12px;padding:0 26px;background:#F7F6FC;border-bottom:2px solid #ECE9F8"><i style="width:18px;height:18px;border-radius:50%;background:#FF5F57"></i><i style="width:18px;height:18px;border-radius:50%;background:#FEBC2E"></i><i style="width:18px;height:18px;border-radius:50%;background:#28C840"></i>
 <span style="margin-left:16px;flex:1;height:44px;border-radius:22px;background:#fff;border:2px solid #ECE9F8;display:flex;align-items:center;gap:12px;padding:0 22px;font:600 25px Inter;color:#8A8AA0"><svg width="18" height="20" viewBox="0 0 18 20"><rect x="1" y="8" width="16" height="11" rx="3" fill="#8A8AA0"/><path d="M5 8V6a4 4 0 0 1 8 0v2" stroke="#8A8AA0" stroke-width="2.4" fill="none"/></svg>${titre}</span></header>
 <div style="position:relative;overflow:hidden;height:${vh}px;background:#fff"><div class="in" style="position:absolute;left:0;top:0;transform-origin:0 0"><img src="${src}" style="display:block;max-width:none">${hl.map(()=>'<div class="hl" style="position:absolute;border-radius:22px;border:solid rgba(217,119,87,1)"></div>').join('')}</div></div></div>`,{x,y,w,ht:h,a,b,z,de:'o'});
 const inn=e.querySelector('.in'),H=[...e.querySelectorAll('.hl')],nv=e.firstChild;
 H.forEach((m,i)=>{const[,,X,Y,W,HH]=hl[i];Object.assign(m.style,{left:X-12+'px',top:Y-12+'px',width:W+24+'px',height:HH+24+'px'})});
 e.ex=t=>{const c=kf(t,cam);inn.style.transform=`translate(${(w/2-c.cx*c.z).toFixed(1)}px,${(FY-c.cy*c.z).toFixed(1)}px) scale(${c.z.toFixed(4)})`;
  H.forEach((m,i)=>{const[ha,hb]=hl[i];const p=out(seg(t,ha,ha+.35))*(1-seg(t,hb-.25,hb));m.style.display=p>0?'block':'none';m.style.borderWidth=(7/c.z).toFixed(1)+'px';m.style.borderColor=`rgba(217,119,87,${p.toFixed(3)})`;m.style.boxShadow=`0 0 0 9000px rgba(26,22,52,${(.32*p).toFixed(3)}),0 0 ${(40/c.z).toFixed(0)}px rgba(217,119,87,${(.45*p).toFixed(3)})`});
  const en=out(seg(t,a,a+.65));nv.style.transform=`perspective(1900px) rotateX(${((1-en)*16).toFixed(2)}deg) translateY(${((1-en)*140).toFixed(1)}px) scale(${(.92+.08*en).toFixed(4)})`;return{}};
 return e}
// ordinateur portable ; l'écran fait (w-36) × (0,62·w-36)
export const portable=(inner,w=900)=>`<div style="width:${w}px"><div style="height:${Math.round(w*.62)}px;border-radius:30px;background:linear-gradient(160deg,#2A2B33,#121318);padding:18px;box-shadow:0 60px 90px -26px rgba(40,30,90,.42)"><div style="width:100%;height:100%;border-radius:14px;overflow:hidden;background:#fff;position:relative">${inner}<span style="position:absolute;left:10px;bottom:8px;z-index:9;font:600 17px Inter;color:#4A4B60;background:rgba(255,255,255,.9);border-radius:8px;padding:2px 10px">Écran illustratif</span></div></div><div style="height:30px;margin:0 -46px;border-radius:4px 4px 40px 40px;background:linear-gradient(#ECEBF1,#B7B6C3);box-shadow:0 30px 40px -18px rgba(40,30,90,.45)"></div></div>`;
// carte + / − à la manière des carrousels : pastille carrée, texte en gras
export const pm=(sg,txt)=>`<div class="c" style="display:flex;align-items:center;gap:26px;padding:22px 34px 22px 22px;border-radius:34px"><b style="flex:none;width:86px;height:86px;border-radius:26px;background:${sg=='+'?'#FBE1D4':'#ECEAF3'};color:${sg=='+'?ACC:INK};display:grid;place-items:center;font:900 64px/1 Inter">${sg=='+'?'+':'−'}</b><span style="font:800 46px/1.14 Inter;letter-spacing:-.035em">${txt}</span></div>`;
export function avis(P,{plus,moins,ap,am,b,y=1000,x=50,w=980,pas=152}){const r=[];if(plus){son(ap,'pop',.5);r.push(P.add(pm('+',plus),{x,y,w,a:ap,b,de:'g',z:40}))}if(moins){son(am,'pop',.5);r.push(P.add(pm('−',moins),{x,y:y+(plus?pas:0),w,a:am,b,de:'d',z:40}))}return r}
// la note tombe comme un tampon et compte
export function note(P,n,{a,b,x,y,z=42,k,sur=20,c=INK}){son(a+.32,'boum',.45);const e=P.add(`<div class="c" style="display:inline-flex;align-items:center;gap:20px;padding:18px 34px 18px ${k?20:34}px;border-radius:40px">${k?logo(k,92):''}<b class="v" style="font:900 108px/1 'Inter Display',Inter;letter-spacing:-.05em;color:${c}">${n}</b><span style="font:800 48px Inter;color:#8A8AA0">/${sur}</span></div>`,{x,y,a,b,z,de:'o'}),v=e.querySelector('.v');
 e.ex=t=>{const u=seg(t,a,a+.42);v.textContent=Math.round(n*cl(seg(t,a+.1,a+.5)));return{s:1+1.1*(1-out(u))-.06*Math.sin(Math.PI*seg(t,a+.42,a+.62)),r:-7*(1-out(u))}};return e}
// rafale : des objets jaillissent d'un point et se posent, puis repartent d'un coup
export function rafale(P,L,{cx=540,cy=760,a=0,b,pas=.06}){return L.map(([h,x,y,r=0,s=1,z=20],i)=>{const t0=a+i*pas,e=P.add(h,{x,y,a:-1,b,z,de:'o'});e.style.transformOrigin='50% 50%';if(i%2==0)son(t0+.1,'pop',.3);
 e.ex=t=>{const u=out(seg(t,t0,t0+.55)),w=b?inn(seg(t,b-.55,b)):0,dx=(cx-x)*(1-u),dy=(cy-y)*(1-u)-160*Math.sin(Math.PI*u)*(i%3?1:-.4);
  return{x:dx+(x-cx)*.5*w+5*Math.sin(t*1.5+i),y:dy+(y-cy)*.5*w+6*Math.cos(t*1.3+i*2),r:r*u+(1-u)*(i%2?40:-40),s:(.2+.8*u)*s*(1+.4*w),o:u>0?1-w:0}}});}
const inn=x=>x*x*x;
// podium : places=[[outil,note,rang,colonne]], colonne 0 1 2 ; deux rangs 1 = égalité
export function podium(P,places,{a,b,y=1180,z=20}){const X=[100,400,700],W=280,C={1:['#F6D36B','#E2A93A'],2:['#E6E8EF','#B8BDCB'],3:['#F1C6A6','#CF8B5E']},Hh={1:300,2:220,3:170};
 places.forEach(([k,n,r,col],i)=>{const h=Hh[r],t0=a+i*.25,[c1,c2]=C[r];son(t0+.2,'boum',.35);
  const m=P.add(`<div style="position:relative;height:${h}px"><div style="position:absolute;inset:0;border-radius:22px 22px 10px 10px;background:linear-gradient(180deg,${c1},${c2});box-shadow:inset 0 10px 0 rgba(255,255,255,.55),0 30px 50px -20px rgba(80,60,30,.45)"></div><b style="position:absolute;left:0;right:0;top:${h/2-70}px;text-align:center;font:900 130px/1 'Inter Display',Inter;color:rgba(255,255,255,.95);text-shadow:0 6px 14px rgba(120,80,20,.35)">${r}</b></div>`,{x:X[col],y:y-h,w:W,ht:h,a:t0,b,z,de:'o'});m.style.transformOrigin='50% 100%';m.ex=t=>({s:.2+.8*pose(seg(t,t0,t0+.5))});
  const g=P.add(`<div style="display:flex;flex-direction:column;align-items:center;gap:12px">${logo(k,140)}<b style="font:900 46px Inter;letter-spacing:-.04em;white-space:nowrap">${OUTILS[k][0]}</b><span class="pil" style="font-size:40px;padding:12px 26px;background:#fff;color:${INK};border:2px solid #ECE9F8">${n}/20</span></div>`,{x:X[col],y:y-h-330,w:W,a:t0+.3,b,z:z+1,de:'o'});
  g.ex=t=>{const u=seg(t,t0+.3,t0+.9);return{y:-300*(1-rebond(u)),s:1+.05*Math.sin(t*2+i)*0}}})}
// ligne de bulles de conversation / transcription (pour les interfaces)
export const typo=(e,sel,a,pas=.35)=>{const l=[...e.querySelectorAll(sel)];return t=>l.forEach((x,i)=>{const p=out(seg(t,a+i*pas,a+i*pas+.4));x.style.opacity=p;x.style.transform=`translateY(${(1-p)*24}px)`})};
// coche qui se remplit
export const coche=(e,sel,a,pas=.45)=>{const l=[...e.querySelectorAll(sel)];l.forEach((x,i)=>son(a+i*pas,'tac',.4));return t=>l.forEach((x,i)=>{const p=seg(t,a+i*pas,a+i*pas+.2);x.style.background=p>.5?'#0E9F6E':'#fff';x.style.borderColor=p>.5?'#0E9F6E':'#C9C7D6';x.innerHTML=p>.5?'<svg viewBox="0 0 24 24" width="80%"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':'';x.style.transform=`scale(${1+.35*Math.sin(Math.PI*p)})`})};
// portable posé dans la scène : il arrive en se redressant, flotte doucement ; f(t) = animation de l'écran
export function pc(P,inner,{x=90,y=380,w=900,a,b,s=1,z=15,f}){son(a,'souffle',.35);const e=P.add(portable(inner,w),{x,y,w,a,b,z,de:'o'});e.style.transformOrigin='50% 100%';
 e.ex=t=>{f?.(t,e);const u=pose(seg(t,a,a+.6));return{s:s*(.82+.18*u),y:(1-u)*90+4*Math.sin(t*1.2),r:(1-u)*-3}};return e}
// nav : point de mire plus haut dans la fenêtre (fy) quand des cartes viennent en bas
