/* Reel n°36 v2 — une mise en scène différente par plan (retour de Hari : « nul », visuel répétitif, hook faible).
   Règles et chiffres : FAITS.md (playbook « Carrousels Instagram », d'après la masterclass de Chris Do, The Futur).
   Slides d'exemple = compte fictif « atelier.meubles », signalées « exemple fictif ». Aucun halo, flash, badge flottant, rien d'incliné. */
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), P=(t,a,d)=>cl((t-a)/d), ios=x=>-(Math.cos(Math.PI*x)-1)/2, eo=x=>1-Math.pow(1-x,3);
const back=x=>{const c1=1.4,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const lerp=(a,b,k)=>a+(b-a)*k, f1=x=>(+x).toFixed(1), f3=x=>(+x).toFixed(3);
const TYPE=(s,t,a,b)=>s.slice(0,Math.round(s.length*cl((t-a)/(b-a))));
const IMG='../img/';
const CLAUDE='../../2026-12-18_reel-notion-claude/src/assets/claude.png';
const TL=window.TIMELINE, SE={}; TL.scenes.forEach(sc=>sc.sent.forEach(s=>SE[s.id]=s));
const S=id=>SE[id].start, EN=id=>SE[id].end;
const WT=(id,w)=>{ const x=SE[id].words.find(z=>z.w.replace(/[.,?!:]/g,'').toLowerCase()===w.toLowerCase()); return x?x.t0:SE[id].start; };
const SC={}; TL.scenes.forEach(sc=>SC[sc.id]=sc);
const TOTAL=TL.total;
const CAR=t=>(Math.floor(t*2.2)%2?'':'<span class="caret"></span>');
const FL={o:'#D97757',v:'#7461D8',b:'#3D72D9',g:'#4C9A73',s:'#B48A4E',k:'#1F1E26'};
const TN={o:'#FBEDE7',v:'#EFECFB',b:'#E9F0FC',g:'#E7F3EC',s:'#F6EFE3',k:'#F1F0F4'};
const SOFT={o:'#FFCDBD',v:'#E2D8FF',b:'#CFE1FB',g:'#CDEFD9',s:'#F1E1C4'};
const INK='#1F1E26', MUTE='#7A7887';
const ICO={
 bulb:['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5','M9 18h6','M10 22h4'],
 grid:['r3,3,7,7,1','r14,3,7,7,1','r3,14,7,7,1','r14,14,7,7,1'],
 check:['M20 6 9 17l-5-5'], x:['M18 6 6 18','M6 6l12 12'],
 repeat:['M17 2l4 4-4 4','M3 11v-1a4 4 0 0 1 4-4h14','M7 22l-4-4 4-4','M21 13v1a4 4 0 0 1-4 4H3'],
 heart:['M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z'],
 chat:['M7.9 20A9 9 0 1 0 4 16.1L2 22z'], send:['M22 2 11 13','M22 2l-7 20-4-9-9-4z'],
 link:['M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71','M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
 arrow:['M5 12h14','M12 5l7 7-7 7'], down:['M12 5v14','M19 12l-7 7-7-7'],
 play:['c12,12,10','M10 8l6 4-6 4z'], book:['M4 19.5A2.5 2.5 0 0 1 6.5 17H20','M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z'],
 eye:['M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z','c12,12,3'], target:['c12,12,10','c12,12,6','c12,12,2'],
 sofa:['M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3','M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z','M4 18v2','M20 18v2'],
 ruler:['M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0z','M14.5 12.5l2-2','M11.5 9.5l2-2','M8.5 6.5l2-2','M17.5 15.5l2-2'],
 coffee:['M10 2v2','M14 2v2','M6 2v2','M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1'],
 alert:['M12 9v4','M12 17h.01','M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z'],
 camera:['M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z','c12,13,3'],
 home:['M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z','M9 22V12h6v10'],
 list:['M8 6h13','M8 12h13','M8 18h13','M3 6h.01','M3 12h.01','M3 18h.01'],
 bookmark:['M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'], dots:['c5,12,1','c12,12,1','c19,12,1'],
};
function IC(n,s=24,c=INK,sw=2,fill='none'){ const el=(ICO[n]||[]).map(p=>{ const b=p.slice(1).split(',');
  if(/^c[\d.]/.test(p)) return `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}"/>`;
  if(/^r[\d.]/.test(p)) return `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="${b[4]}"/>`;
  return `<path d="${p}"/>`; }).join('');
 return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="flex:none;display:block">${el}</svg>`; }
const DOT=(c,ic,s=46)=>`<span class="chip" style="width:${s}px;height:${s}px;border-radius:${s*.3}px;background:${TN[c]}">${IC(ic,s*.52,FL[c],2.2)}</span>`;
const fx=(k,dy=18)=>`opacity:${f3(cl(k*1.6))};transform:translateY(${f1(dy*(1-eo(cl(k))))}px)`;
const FIC=(x,y)=>`<div class="fic" style="left:${x}px;top:${y}px">exemple fictif</div>`;

/* ---------- les slides d'exemple (compte fictif atelier.meubles), dessinées à 300×375 puis mises à l'échelle ---------- */
const WORDY='Comment bien choisir la hauteur de sa table basse en 2026 : nos conseils pour un salon harmonieux, pratique, élégant, adapté à ton canapé, à tes habitudes, à ta pièce et à ton budget, sans te tromper…';
function SLD(i,w,extra=''){ // i : 0 = slide « pavé » (ratée), 1..10 = le bon carrousel
 const z=w/300; let c='';
 const num=n=>`<div style="position:absolute;right:14px;top:12px;font:700 15px Inter;color:#A39E92">${n}/10</div>`;
 const brand=`<div style="position:absolute;left:18px;bottom:16px;display:flex;align-items:center;gap:7px;font:700 14px Inter;color:#9C8F7C"><span style="width:20px;height:20px;border-radius:6px;background:#E9D7C7;display:flex;align-items:center;justify-content:center">${IC('home',12,'#9C6A55',2.4)}</span>atelier.meubles</div>`;
 const H=(k,t)=>`<div style="position:absolute;left:22px;top:30px;font:800 13px Inter;letter-spacing:1.6px;text-transform:uppercase;color:${FL.o}">${k}</div><div style="position:absolute;left:22px;right:22px;top:56px;font:800 30px/1.1 Inter;letter-spacing:-.8px;color:${INK}">${t}</div>`;
 const bg=i===0?'#F2EFE8':i===1?'#FFF8EF':i===10?'#FBEDE7':'#FFFDF8';
 if(i===0) c=`<div style="position:absolute;left:22px;right:22px;top:40px;font:500 19px/1.5 Inter;color:#9A968C">${WORDY}</div>${num(1)}`;
 else if(i===1) c=`<div style="position:absolute;left:22px;right:20px;top:92px;font:900 82px/.95 Inter;letter-spacing:-3px;color:${INK}"><span style="position:relative;z-index:0">TROP<br>BAS.<span class="mk1" style="position:absolute;z-index:-1;left:-8px;top:.58em;height:.4em;width:calc((100% + 16px) * var(--m,1));background:#FFCDBD;border-radius:6px"></span></span></div>
   <div style="position:absolute;left:22px;right:22px;top:276px;font:700 16px/1.3 Inter;color:${MUTE}">3 critères pour la bonne hauteur&nbsp;→</div>${num(1)}${brand}`;
 else if(i===2) c=H('le problème','Jolie.<br>Mais trop basse.')+`<div style="position:absolute;left:22px;top:178px;display:flex;gap:12px">${DOT('o','coffee',58)}${DOT('o','alert',58)}</div>${num(2)}${brand}`;
 else if(i===3) c=H('critère 1','Ton canapé')+`<div style="position:absolute;left:22px;right:22px;top:150px;height:110px;border-radius:16px;background:${TN.v};display:flex;align-items:center;justify-content:center">${IC('sofa',64,FL.v,1.8)}</div>${num(3)}${brand}`;
 else if(i===4) c=H('critère 2','Ton usage')+`<div style="position:absolute;left:22px;top:160px;display:flex;flex-direction:column;gap:10px">${['Café','Repas','Travail'].map((q,k)=>`<div style="display:flex;align-items:center;gap:10px;font:700 18px Inter;color:${INK}"><span style="width:26px;height:26px;border-radius:8px;border:2px solid ${FL.b};display:flex;align-items:center;justify-content:center">${k===0?IC('check',16,FL.b,3):''}</span>${q}</div>`).join('')}</div>${num(4)}${brand}`;
 else if(i===5) c=H('critère 3','Ta pièce')+`<div style="position:absolute;left:22px;right:22px;top:150px;height:110px;border-radius:16px;background:${TN.g};display:flex;align-items:center;justify-content:center">${IC('home',60,FL.g,1.8)}</div>${num(5)}${brand}`;
 else if(i===6) c=H('erreur n°1','Acheter<br>sur photo.')+`<div style="position:absolute;left:22px;top:180px">${DOT('o','camera',62)}</div>${num(6)}${brand}`;
 else if(i===7) c=H('erreur n°2','Oublier<br>de mesurer.')+`<div style="position:absolute;left:22px;top:180px">${DOT('o','x',62)}</div>${num(7)}${brand}`;
 else if(i===8) c=H('le bon réflexe','Mesure<br>avant.')+`<div style="position:absolute;left:22px;right:22px;top:180px;height:70px;border-radius:14px;background:${TN.s};display:flex;align-items:center;gap:12px;padding:0 14px">${IC('ruler',36,FL.s,2)}<div style="flex:1;height:6px;border-radius:3px;background:repeating-linear-gradient(90deg,${FL.s} 0 2px,transparent 2px 14px)"></div></div>${num(8)}${brand}`;
 else if(i===9) c=H('récap','Les 3 critères')+`<div style="position:absolute;left:22px;top:150px;display:flex;flex-direction:column;gap:12px">${['Le canapé','L\'usage','La pièce'].map(q=>`<div style="display:flex;align-items:center;gap:10px;font:700 18px Inter;color:${INK}"><span style="width:26px;height:26px;border-radius:50%;background:${FL.g};display:flex;align-items:center;justify-content:center">${IC('check',15,'#fff',3)}</span>${q}</div>`).join('')}</div>${num(9)}${brand}`;
 else if(i===10) c=`<div style="position:absolute;left:22px;right:22px;top:92px;font:800 32px/1.15 Inter;color:${INK}">Ça t'a servi&nbsp;?</div>
   <div style="position:absolute;left:22px;right:22px;top:190px;height:72px;border-radius:999px;background:${FL.o};display:flex;align-items:center;justify-content:center;gap:10px;font:800 24px Inter;color:#fff">${IC('link',22,'#fff',2.4)}Lien en bio</div>${num(10)}${brand}`;
 return `<div class="sld" style="width:300px;height:375px;background:${bg};transform:scale(${f3(z)});${extra}">${c}</div>`; }
const SLDW=(i,w,css='')=>`<div style="position:absolute;${css};width:${w}px;height:${f1(w*1.25)}px">${SLD(i,w)}</div>`;

/* ---------- plans (début de chaque scène) ---------- */
const A0=0, A1=SC.s1.start, R1=SC.s2.start, R2=SC.s3.start, R3=SC.s5.start, R4=SC.s6.start, R5=SC.s8.start, PB=SC.s9.start, P10=SC.s10.start, CS0=SC.s11.start+.05;
const T13=WT('s10','13'), TSC=WT('s10','Des')-.05, T10=WT('s10','10')-.05;
/* visibilité d'un plan : entrée (montée courte) et sortie (vers le haut) ; rien ne traîne */
function VIS(t,a,b){ const i=eo(P(t,a-.08,.32)), o=ios(P(t,b-.16,.26)); return {o:i*(1-o), y:40*(1-i)-60*o, on:t>=a-.1&&t<b+.12}; }
const wrap=(v,h)=>v.on?`<div class="lay" style="opacity:${f3(v.o)};transform:translateY(${f1(v.y)}px)">${h}</div>`:'';

/* ---------- titre fixe en haut ---------- */
const TT=[[A0,'Bloqué à <span class="hl">20 j\'aime</span>&nbsp;?'],[A1,'<span class="hl">5 règles</span> de carrousel'],[R1,'<span class="hl">Teste</span> en 1 phrase'],[R2,'Fixe un <span class="hl">seuil</span>'],
 [R3,'<span class="hl">3 mots</span> en slide 1'],[R4,'<span class="hl">8 slides</span> au milieu'],[R5,'<span class="hl">Un seul</span> appel'],[PB,'Claude en a fait un <span class="hl">playbook</span>'],[CS0,'Commente <span class="hl">CARROUSEL</span>']];
function TOP(t){
 let i=0; TT.forEach((x,j)=>{ if(t>=x[0]-.12) i=j; });
 const a=TT[i][0]-.12, k=back(P(t,a,.34)); let h=`<div class="ttl" style="opacity:${f3(cl(k*1.4))};transform:scale(${f3(lerp(.92,1,k))})">${TT[i][1]}</div>`;
 if(t>=A1+.2&&t<PB-.1){ const kk=eo(P(t,A1+.2,.35)), o=1-P(t,PB-.3,.2); const ri=t>=R5-.1?5:t>=R4-.1?4:t>=R3-.1?3:t>=R2-.1?2:t>=R1-.1?1:0;
  h+=`<div class="credit" style="opacity:${f3(kk*o)}"><span class="d">${IC('play',16,'#fff',2)}</span>d'après la masterclass de Chris Do · The Futur${ri?`<span class="prog">${[1,2,3,4,5].map(n=>`<i class="${n<=ri?'on':''}"></i>`).join('')}</span>`:''}</div>`; }
 return h; }

/* ---------- 0. hook : le carrousel bloqué à 20 j'aime ---------- */
function HOOK(t){
 const v=VIS(t,A0,A1); if(!v.on) return '';
 const n=Math.round(20*eo(P(t,.12,.78))); const stuck=P(t,.95,.3);
 const sw=Math.sin(P(t,1.05,.55)*Math.PI);                 // le pouce tente de glisser… la slide revient
 const W=840, X=120, Y=360;
 let h=`<div class="post2" style="left:${X}px;top:${Y-86}px;width:${W}px"><div class="hd"><div class="ava">${IC('home',26,'#9C6A55',2)}</div>atelier.meubles<span style="margin-left:auto">${IC('dots',26,'#B3B0BD',2.4)}</span></div></div>`;
 h+=`<div style="position:absolute;left:${X}px;top:${Y}px;width:${W}px;height:${W*1.25}px;overflow:hidden;border-radius:0 0 4px 4px">
   <div style="position:absolute;left:${f1(-sw*150)}px;top:0">${SLDW(0,W,'left:0;top:0')}</div>
   <div style="position:absolute;left:${f1(W-sw*150+8)}px;top:0;opacity:.9">${SLDW(2,W,'left:0;top:0')}</div></div>`;
 // rangée sous le post : cœur + compteur, points du carrousel
 h+=`<div style="position:absolute;left:${X}px;top:${Y+W*1.25+10}px;width:${W}px;height:150px;background:#fff;border-radius:0 0 28px 28px;border:1px solid rgba(20,20,40,.07);border-top:0;box-shadow:0 30px 60px -24px rgba(40,40,90,.3);display:flex;align-items:center;padding:0 30px;gap:22px">
   ${IC('heart',56,INK,2.2)}${IC('chat',52,INK,2.2)}${IC('send',50,INK,2.2)}
   <div style="margin-left:auto;display:flex;align-items:baseline;gap:12px"><span class="num" style="font-size:96px;color:${INK};position:relative;z-index:0">${n}<span style="position:absolute;z-index:-1;left:-8px;right:-8px;top:.52em;height:.42em;background:#FFCDBD;border-radius:8px;transform-origin:0 50%;transform:scaleX(${f3(ios(stuck))})"></span></span><span style="font:800 38px Inter;color:${MUTE}">j'aime</span></div></div>`;
 h+=`<div class="dots10" style="left:${X}px;top:${Y+W*1.25-46}px;width:${W}px">${[...Array(10)].map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div>`;
 if(t>1.0&&t<1.75){ const k=P(t,1.05,.55); h+=`<div class="touch" style="left:${f1(X+W*.78-W*.42*Math.sin(k*Math.PI*.5))}px;top:${Y+W*.62}px;opacity:${f3(Math.sin(k*Math.PI))}"></div>`; }
 h+=FIC(X+20,Y+20);
 return wrap(v,h); }

/* ---------- 1. « 5 règles » + la source (vraie capture) ---------- */
function FIVE(t){
 const v=VIS(t,A1,R1); if(!v.on) return '';
 const tt=t-A1, k=back(P(tt,0,.45));
 let h=`<div style="position:absolute;left:0;right:0;top:330px;text-align:center;opacity:${f3(cl(k*1.4))};transform:scale(${f3(lerp(.7,1,k))})"><span class="num" style="font-size:470px;letter-spacing:-20px;color:${INK}">5</span></div>`;
 [0,1,2,3,4].forEach(i=>{ const kk=back(P(tt,.35+i*.1,.35)); h+=`<div style="position:absolute;left:${130+i*170}px;top:830px;width:140px;height:175px;opacity:${f3(cl(kk*1.5))};transform:translateY(${f1(30*(1-cl(kk)))}px)">${SLD(i+1===1?1:[0,3,6,8,10][i],140)}</div>`; });
 const w=eo(P(tt,1.1,.45));
 h+=`<div class="win" style="left:110px;top:1060px;width:860px;height:500px;opacity:${f3(w)};transform:translateY(${f1(50*(1-w))}px)"><div class="bar"><i style="background:#EC6A5E"></i><i style="background:#F4BF4F"></i><i style="background:#61C554"></i><span style="margin-left:8px">Playbook · Carrousels Instagram</span></div>
   <div class="vp"><img src="${IMG}cap-hero.png" style="width:860px;transform:scale(${f3(lerp(1,1.05,P(tt,1.1,2.6)))})"></div></div>
   <div class="real" style="left:134px;top:1500px;opacity:${f3(w)}">${IC('eye',18,'#fff',2.2)}vraie capture du playbook</div>`;
 return wrap(v,h); }

/* ---------- 2. tester en une phrase : la phrase géante devient un carrousel ---------- */
const PHR='Ta table basse est trop basse ?';
function R1S(t){
 const v=VIS(t,R1,R2); if(!v.on) return '';
 const tt=t-R1, m=ios(P(tt,2.05,.55));               // métamorphose phrase → carrousel
 const typed=TYPE(PHR,t,R1+.25,R1+1.25);
 let h='';
 if(m<1) h+=`<div class="card" style="left:${f1(lerp(70,130,m))}px;top:${f1(lerp(420,560,m))}px;width:${f1(lerp(940,180,m))}px;height:${f1(lerp(760,225,m))}px;opacity:${f3(1-m)}">
   <div style="position:absolute;left:60px;right:60px;top:150px;font:900 104px/1.02 Inter;letter-spacing:-4px;color:${INK}">${typed}${tt<1.4?CAR(t):''}</div>
   <div style="position:absolute;left:60px;bottom:60px;display:flex;gap:14px">${['1 phrase','sans image','quelques minutes'].map((q,i)=>`<span class="tg" style="${fx(P(tt,1.35+i*.15,.3),10)}">${q}</span>`).join('')}</div></div>`;
 if(m>0){ for(let i=0;i<10;i++){ const r=Math.floor(i/5), c=i%5; const kk=back(P(tt,2.25+i*.07,.32));
   h+=`<div style="position:absolute;left:${70+c*190}px;top:${560+r*262}px;width:180px;height:225px;opacity:${f3(cl(kk*1.5))};transform:translateY(${f1(26*(1-cl(kk)))}px)">${SLD(i+1,180)}</div>`; }
  const q=eo(P(tt,2.9,.4));
  h+=`<div class="fb" style="left:150px;top:1120px;width:780px;height:120px;font-size:34px;justify-content:center;${fx(q)}">${DOT('g','check',62)}Elle prend&nbsp;? Alors, le carrousel.</div>`+FIC(70,1260); }
 return wrap(v,h); }

/* ---------- 3. le seuil : compteur géant 20 → 40 et jauge ---------- */
function R2S(t){
 const v=VIS(t,R2,R3); if(!v.on) return '';
 const tt=t-R2, c=ios(P(tt,1.55,.8)), n=Math.round(20+20*c), x2=back(P(tt,1.25,.35));
 const col=c>0?FL.v:INK;
 let h=`<div style="position:absolute;left:0;right:0;top:360px;text-align:center;${fx(P(tt,.05,.35),30)}"><span class="sc" style="color:${MUTE};font-size:24px">ta moyenne sur tes 10 derniers posts</span></div>
  <div style="position:absolute;left:0;right:0;top:420px;display:flex;align-items:center;justify-content:center;gap:34px;${fx(P(tt,.1,.4),40)}">${IC('heart',150,col,2)}<span class="num" style="font-size:330px;letter-spacing:-14px;color:${col}">${n}</span></div>
  <div style="position:absolute;left:770px;top:400px;opacity:${f3(cl(x2*1.4)*(1-P(tt,2.6,.3)))};transform:scale(${f3(lerp(.6,1,x2))})"><span class="num" style="font-size:120px;color:${FL.v}">× 2</span></div>`;
 // jauge pleine largeur
 const gx=90, gw=900, fill=lerp(20,40,c)/50*gw*eo(P(tt,.3,.5));
 h+=`<div style="position:absolute;left:${gx}px;top:900px;width:${gw}px;height:56px;border-radius:28px;background:#ECEAF2;overflow:hidden;${fx(P(tt,.3,.4))}"><div style="width:${f1(fill)}px;height:100%;border-radius:28px;background:linear-gradient(90deg,#B9AEF0,${FL.v})"></div></div>`;
 const mk=(x,lab,c2,k)=>`<div style="position:absolute;left:${f1(gx+x/50*gw-2)}px;top:880px;width:4px;height:96px;background:${c2};border-radius:2px;opacity:${f3(k)}"></div><div style="position:absolute;left:${f1(gx+x/50*gw)}px;top:996px;transform:translateX(-50%);white-space:nowrap;text-align:center;opacity:${f3(k)}"><div class="num" style="font-size:54px;color:${c2}">${x}</div><div class="sc" style="color:${c2};margin-top:8px">${lab}</div></div>`;
 h+=mk(20,'ta moyenne',INK,P(tt,.6,.3))+mk(40,'ton seuil',FL.v,P(tt,2.3,.3));
 h+=`<div class="fb" style="left:90px;top:1180px;width:430px;height:120px;font-size:30px;${fx(P(tt,2.8,.35))}">${DOT('g','check',58)}<div><b style="color:${FL.g}">≥ 40</b><br>tu publies</div></div>
  <div class="fb" style="left:560px;top:1180px;width:430px;height:120px;font-size:30px;${fx(P(tt,3.1,.35))}">${DOT('o','repeat',58)}<div><b style="color:${FL.o}">&lt; 40</b><br>tu reformules</div></div>
  <div class="foot2" style="top:1330px;${fx(P(tt,3.2,.3))}">exemple de la vidéo : 20 → 40</div>`;
 return wrap(v,h); }

/* ---------- 4. 3 mots : un feed qui défile, la slide de 3 mots arrête le pouce ---------- */
function R3S(t){
 const v=VIS(t,R3,R4); if(!v.on) return '';
 const tt=t-R3; const PW=640, PX=220, PY=330, PH=1250, PSTEP=PW*1.25+190;
 // défilement rapide puis arrêt net sur le post 4
 const stopAt=3*PSTEP; const sc=stopAt*(1-Math.pow(1-cl(tt/1.7),3));
 let feed='';
 for(let i=0;i<5;i++){ const y=60+i*PSTEP-sc; if(y<-PSTEP||y>PH) continue; const good=i===3;
  feed+=`<div style="position:absolute;left:0;top:${f1(y)}px;width:${PW}px"><div style="height:80px;display:flex;align-items:center;gap:14px;padding:0 20px;font:700 24px Inter;color:${INK}"><span style="width:46px;height:46px;border-radius:50%;background:${good?'#E9D7C7':'#E6E3EC'}"></span>${good?'atelier.meubles':['deco.maison','studio.salon','casa.idees','atelier.meubles','maison.claire'][i]}</div>
   <div style="position:relative;width:${PW}px;height:${PW*1.25}px">${SLD(good?1:0,PW)}</div>
   <div style="height:110px;display:flex;align-items:center;gap:18px;padding:0 20px">${IC('heart',40,good?FL.o:INK,2.2,good&&tt>2.1?FL.o:'none')}${IC('chat',38,INK,2.2)}${IC('send',36,INK,2.2)}<span style="margin-left:auto">${IC('bookmark',38,INK,2.2)}</span></div></div>`; }
 let h=`<div class="phone" style="left:${PX}px;top:${PY}px;width:${PW+28}px;height:${PH}px"><div class="scr">${feed}</div></div>`;
 const k=back(P(tt,1.9,.35));
 h+=`<div class="tg big" style="left:540px;top:1430px;transform:translateX(-50%) scale(${f3(lerp(.7,1,k))});opacity:${f3(cl(k))}">${IC('eye',30,FL.b,2.4)}Le pouce s'arrête</div>`+FIC(PX+30,PY+120);
 return wrap(v,h); }

/* ---------- 5. 8 slides au milieu : la frise des 10 slides, la caméra glisse ---------- */
function R4S(t){
 const v=VIS(t,R4,R5); if(!v.on) return '';
 const tt=t-R4, W=300, G=26, X0=90, span=10*(W+G)-G; const pan=ios(P(tt,.35,3.0));
 const ox=X0-pan*(span-1080+2*X0);
 let s=''; for(let i=0;i<10;i++){ const x=ox+i*(W+G); if(x<-W-40||x>1120) continue; const kk=back(P(tt,.05+i*.04,.3));
  s+=`<div style="position:absolute;left:${f1(x)}px;top:470px;width:${W}px;height:375px;opacity:${f3(cl(kk*1.5))}">${SLD(i+1,W)}</div>`; }
 // repères A / I + D / A sous les slides (ils défilent avec la frise)
 const br=(i0,i1,lab,c)=>{ const x=ox+i0*(W+G), w=(i1-i0+1)*(W+G)-G; return `<div style="position:absolute;left:${f1(x)}px;top:868px;width:${f1(w)}px"><div style="height:6px;border-radius:3px;background:${c}"></div><div style="font:900 36px Inter;color:${c};margin-top:12px;text-align:center">${lab}</div></div>`; };
 const bk=P(tt,.25,.3);
 s+=`<div style="opacity:${f3(bk)}">${br(0,0,'A · accroche',FL.o)+br(1,8,'I + D · intérêt et détail',FL.v)+br(9,9,'A · action',FL.g)}</div>`;
 // compteur fixe : 8
 const n=Math.round(8*cl((pan-.08)/.8)), kk=eo(P(tt,.4,.4));
 s+=`<div class="card" style="left:240px;top:1010px;width:600px;height:300px;opacity:${f3(kk)};transform:translateY(${f1(30*(1-kk))}px)"><div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:30px"><span class="num" style="font-size:230px;letter-spacing:-8px;color:${FL.v}">${Math.max(1,n)}</span><div style="font:800 40px/1.15 Inter;color:${INK}">slides<br><span style="color:${MUTE};font-size:30px">entre l'accroche<br>et l'action</span></div></div></div>`+FIC(90,1340);
 return wrap(v,s); }

/* ---------- 6. un seul appel : 3 boutons tombent, il en reste un ---------- */
function R5S(t){
 const v=VIS(t,R5,PB); if(!v.on) return '';
 const tt=t-R5; const B=[['heart','J\'aime',FL.k],['chat','Commente',FL.k],['send','Partage',FL.k],['link','Lien en bio',FL.o]];
 let h='';
 B.forEach((b,i)=>{ const kin=back(P(tt,.05+i*.1,.32)); const fall=i<3?ios(P(tt,.75+i*.28,.42)):0;
  const last=i===3, g=last?ios(P(tt,1.7,.45)):0;
  const y=lerp(420+i*200,780,g)+fall*1100, s=last?lerp(1,1.3,g):1;
  const fill=last;
  h+=`<div class="btn" style="top:${f1(y)}px;opacity:${f3(cl(kin*1.5)*(1-fall))};transform:translateX(-50%) scale(${f3(s*lerp(.9,1,cl(kin)))});${fill?`background:${FL.o};color:#fff;border-color:${FL.o}`:''}">${IC(b[0],50,fill?'#fff':INK,2.4)}${b[1]}</div>`; });
 const q=eo(P(tt,2.2,.35));
 h+=`<div style="position:absolute;left:0;right:0;top:1060px;text-align:center;font:800 44px Inter;color:${INK};${fx(q)}">à la fin du carrousel. <span style="color:${MUTE}">Pas trois.</span></div>`+FIC(390,1180);
 return wrap(v,h); }

/* ---------- 7. Claude en a fait un playbook : la pile de vraies pages s'ouvre ---------- */
function PLAYA(t){
 const v=VIS(t,PB,P10); if(!v.on) return '';
 const tt=t-PB; let h=`<div class="flow" style="left:50%;top:330px;transform:translateX(-50%)">
   <div class="st" style="${fx(P(tt,.05,.3))}">${DOT('k','play',48)}Masterclass</div>${IC('arrow',30,'#B7B3C2',2.4)}
   <div class="st" style="${fx(P(tt,.3,.3))}"><span class="chip" style="width:48px;height:48px;border-radius:14px;background:${TN.o}"><img src="${CLAUDE}" style="width:28px;height:28px"></span>Claude</div>${IC('arrow',30,'#B7B3C2',2.4)}
   <div class="st" style="${fx(P(tt,.55,.3))}">${DOT('g','book',48)}Playbook</div></div>`;
 const pages=['accueil-0.png','tester-0.png','carrousel-0.png','pepites-0.png'], op=ios(P(tt,1.05,.7));
 const W=430, Hh=860;
 pages.forEach((f,i)=>{ const kin=eo(P(tt,.55+i*.12,.35));
  const x=lerp(325+i*10,30+i*250,op), y=lerp(470+i*14,500,op);
  h+=`<div class="pg" style="left:${f1(x)}px;top:${f1(y+40*(1-kin))}px;width:${W}px;height:${Hh}px;opacity:${f3(kin)};z-index:${10+i}"><img src="${IMG}${f}" style="width:${W}px"></div>`; });
 h+=`<div class="real" style="left:50px;top:1390px;opacity:${f3(op)}">${IC('eye',18,'#fff',2.2)}vraies captures du playbook</div>`;
 return wrap(v,h); }

/* ---------- 8. 13 pages, des schémas, 10 pépites : une vraie page qui défile ---------- */
function PLAYB(t){
 const v=VIS(t,P10,CS0); if(!v.on) return '';
 const W=780, X=150, Y=400, Hh=1080;
 const caps=[{a:P10-.1,img:'full-accueil.png',lab:'13 pages',ty:t=>-lerp(0,2600,ios(P(t,P10,1.3)))},
  {a:TSC,img:'full-carrousel.png',lab:'des schémas',ty:t=>-lerp(1500,2300,ios(P(t,TSC,1.0)))},
  {a:T10,img:'full-pepites.png',lab:'10 pépites',ty:t=>-lerp(0,900,ios(P(t,T10,1.6)))}];
 let ci=0; caps.forEach((c,i)=>{ if(t>=c.a) ci=i; });
 let vp=''; const c=caps[ci], k=P(t,c.a,.2);
 if(ci>0&&k<1){ const p=caps[ci-1]; vp+=`<img src="${IMG}${p.img}" style="width:${W}px;top:${f1(p.ty(t)*W/1080)}px">`; }
 vp+=`<img src="${IMG}${c.img}" style="width:${W}px;top:${f1(c.ty(t)*W/1080)}px;opacity:${f3(k)}">`;
 let h=`<div class="pg" style="left:${X}px;top:${Y}px;width:${W}px;height:${Hh}px">${vp}</div>`;
 const lk=back(P(t,c.a+.05,.3));
 h+=`<div class="tg big" style="left:540px;top:1430px;transform:translateX(-50%) scale(${f3(lerp(.75,1,lk))});opacity:${f3(cl(lk))}">${IC(ci===2?'bulb':ci===1?'grid':'book',30,FL.g,2.4)}${c.lab}</div>`;
 h+=`<div class="real" style="left:${X+20}px;top:${Y+Hh-56}px">${IC('eye',18,'#fff',2.2)}vraie capture</div>`;
 return wrap(v,h); }

/* liaisons « Mais encore. » / « Encore mieux. » */
function LINK(t){ let h='';
 for(const id of ['s4','s7']){ const a=S(id)-.06, b=EN(id)+.25; if(t>=a&&t<b+.2){ const k=back(P(t,a,.3)), o=1-P(t,b,.2);
  h+=`<div class="pill" style="left:540px;top:1520px;transform:translateX(-50%) scale(${f3(lerp(.7,1,k))});opacity:${f3(cl(k)*o)}">${SE[id].voice}</div>`; } }
 return h; }
