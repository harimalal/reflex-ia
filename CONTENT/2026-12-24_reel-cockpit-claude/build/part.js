/* ===== n°34 : le cockpit de tes artefacts ===== */
const at=id=>S(id);
const TA1=S('s3')-.1, TA2=S('s9')-.15, TA3=S('s11')-.1, TA4=S('s12')-.1, TA5=S('s13')-.1, TA6=S('s15')-.1, TA7=S('s18');
const TR=.5;                                            // durée d'un glissé entre deux fenêtres
const mkp=(t,a,d=.45)=>f3(ios(P(t,a,d)));              // progression d'un surlignage au marqueur
/* ---------- couleurs ---------- */
const C={o:'#D97757',v:'#7C5CE0',b:'#2C6BE0',g:'#21A060',y:'#C98A10'};
/* ---------- fenêtre + glissé ---------- */
function slideX(t,a,b){ // a : début de l'entrée (null = présente dès le début) ; b : début de la sortie (null = reste)
 let x=0; if(a!=null&&t<a+TR) x=(1-ios(P(t,a,TR)))*1100; if(b!=null&&t>=b) x=-ios(P(t,b,TR))*1100; return x; }
const WIN=(t,a,b,label,body,extra='')=>{ if((a!=null&&t<a-.01)||(b!=null&&t>b+TR+.02)) return '';
 return `<div class="win" style="transform:translateX(${f1(slideX(t,a,b))}px)${extra}"><div class="bar"><i style="background:#FF6058"></i><i style="background:#FFBD2E"></i><i style="background:#28C940"></i><div class="u">${label}</div></div><div class="wb">${body}</div></div>`; };
/* ---------- titres du haut ---------- */
const mk=(t,a,w,c)=>`<span class="mk" style="--p:${mkp(t,a)};${c?'--mk:'+c:''}">${w}</span>`;
const TS=[0,S('s1')-.15,TA1,TA2,TA3,TA5,TA6,TA7];
function TOP(t){
 const i=TS.reduce((k,x,j)=>t>=x?j:k,0), ts=TS[i], a=ts+.18;
 const H=[
  `Tu as ${mk(t,a+.5,'perdu')} combien<br>d'artefacts Claude ?`,
  `<span class="num" style="font-size:96px;letter-spacing:-3px">132</span> artefacts.<br><span style="opacity:${f3(eo(P(t,S('s2')-.05,.25)))}">${mk(t,S('s2'),'Tous retrouvés.')}</span>`,
  `Mon cockpit :<br>${mk(t,S('s5')+.5,'tout au même endroit')}`,
  `292 livrables<br>rangés ${mk(t,S('s10'),'par Claude')}`,
  `Un ${mk(t,S('s11')+.2,'skill')} note<br>chaque livrable`,
  `Chaque livrable<br>devient ${mk(t,S('s14')+.2,'un plan')}`,
  `Une ${mk(t,S('s15')+.2,'phrase')} pour<br>tout mettre à jour`,
  `Ton propre<br>${mk(t,S('s18')+.2,'cockpit')}`];
 const one=(h,o,y)=>`<div class="ttl2" style="opacity:${f3(o)};transform:translateY(${f1(y)}px)"><div>${h}</div></div>`;
 const o=eo(P(t,ts,.3));
 let out=one(H[i],o,(1-o)*26);
 if(i>0&&t<ts+.3){ const q=eo(P(t,ts,.22)); out=one(H[i-1],1-q,-q*18)+out; }
 return out; }
/* ---------- 1) bibliothèque d'artefacts ---------- */
const ARTS=[['Jette : artefact version 2','chart'],['Carte Vidéo Factory','grid'],['Jette : artefact version 3','chart'],['Bilan démos vidéo et carrousels','bars'],['Le sprint de lancement Dropit','doc'],
 ['Formation · J2 TP2 — Le premier RAG complet','doc'],['Dropit Launch Hub','grid'],['Le système MAESTRO','doc'],['Playbook abonnement','doc'],['Jette : artefact version 4','chart'],['Refonte accueil ARTEASY','grid'],
 ['Cockpit Projets (version artefact)','bars'],['Audit de robustesse AppMee','doc'],['Cartes d\'inspiration Dropit','grid'],['Fabrique de la vidéo','bars'],['Jette : artefact version 1','chart'],['Tutoriel Dropit','doc'],
 ['Trente cartes d\'inspiration','grid'],['Rapport qualité — Import IA','bars'],['Kit Product Hunt Dropit','doc'],['Dropit en un coup d\'œil','chart'],['Formation · J3 TP2 — Question à plusieurs sauts (GraphRAG)','doc'],
 ['Pilote Multi-Projets (ancien)','bars'],['Fabrication d\'une vidéo','grid']];
const TBG=['#FFE3D6','#E4DBFF','#D3E4FB','#D2F0DD','#FFEBB0'], TAC=['#D97757','#7C5CE0','#2C6BE0','#21A060','#C98A10'];
function thumb(k,i){ const a=TAC[i%5]; let g='';
 if(k==='chart') g=`<polyline points="14,68 44,46 72,56 102,22 128,32" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="102" cy="22" r="7" fill="#fff" stroke="${a}" stroke-width="4"/>`;
 else if(k==='bars') g=[22,44,32,62,50].map((h,j)=>`<rect x="${16+j*24}" y="${78-h}" width="16" height="${h}" rx="4" fill="${a}" opacity="${.45+j*.12}"/>`).join('');
 else if(k==='grid') g=[[14,10],[74,10],[14,44],[74,44]].map((p,j)=>`<rect x="${p[0]}" y="${p[1]}" width="54" height="28" rx="7" fill="#fff" stroke="${a}" stroke-width="3" opacity="${.7+j*.1}"/>`).join('');
 else g=[0,1,2,3].map(j=>`<rect x="26" y="${14+j*16}" width="${j==3?54:88}" height="8" rx="4" fill="${a}" opacity="${.9-j*.15}"/>`).join('');
 return `<div class="th" style="background:${TBG[i%5]}"><svg width="150" height="90" viewBox="0 0 140 90">${g}</svg></div>`; }
function ARTV(t){
 const sc=1900*eo(P(t,0,2.4))+30*Math.max(0,t-2.4);
 const dim=eo(P(t,S('s1')-.1,.35));
 const cards=ARTS.map((a,i)=>`<div class="ac">${thumb(a[1],i)}<div class="tt">${a[0]}</div><div class="dt">Artefact</div></div>`).join('');
 const n=Math.round(132*eo(P(t,WT('s1','ai'),.9))), ok=eo(P(t,S('s2')+.05,.3));
 const stat=t>=S('s1')-.1?`<div class="stat" style="opacity:${f3(dim)};transform:translateY(${f1((1-eo(P(t,S('s1')-.1,.4)))*40)}px) scale(${f3(lerp(.94,1,eo(P(t,S('s1')-.1,.4))))})"><div class="sc" style="color:#7A7788;font-size:22px">artefacts Claude</div><div class="num">${n}</div><div class="chipok" style="opacity:${f3(ok)};transform:scale(${f3(lerp(.85,1,back(P(t,S('s2')+.05,.4))))})"><svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#21A060"/><path d="M11 20.5l6 6 12-13" fill="none" stroke="#fff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/></svg>tous retrouvés</div></div>`:'';
 return `<div class="art-bg"></div><div class="art-grid" style="transform:translateY(${f1(-sc)}px)">${cards}</div><div class="art-h"><b>Artefacts</b><span>Rechercher…</span></div><div style="position:absolute;inset:0;background:rgba(250,249,245,${f3(.8*dim)});z-index:5"></div>${stat}`; }
/* ---------- 2) le cockpit (mise en page mobile de la vraie page) ---------- */
const PJ=[{id:'reflexia',n:'Reflex IA',c:'#4739A8',o:14,fd:56,id2:2},{id:'arteasy',n:'ArtEasy',c:'#D97B0A',o:21,fd:29,id2:0},{id:'dropit',n:'Dropit',c:'#BF5B44',o:18,fd:27,id2:2},{id:'appmee',n:'AppMee',c:'#2D7A6E',o:9,fd:15,id2:0},
 {id:'worthit',n:'Worthit',c:'#2563EB',o:4,fd:6,id2:0},{id:'declic',n:'Déclic',c:'#B5533C',o:35,fd:48,id2:0},{id:'masterai',n:'Master AI',c:'#6B4FA0',o:16,fd:75,id2:0},{id:'aifactory',n:'AI Factory',c:'#E84393',o:16,fd:33,id2:0}];
const LRF=[{m:'Novembre 2026'},{d:'20 nov.',t:'Système IA : Dossier de subvention (carrousel 6 pages)',k:'article'},{d:'19 nov.',t:'Système IA : Article SEO de A à Z (carrousel 6 pages)',k:'article'},
 {d:'19 nov.',t:'Système IA : Webinaire de A à Z (carrousel 6 pages)',k:'article'},{d:'19 nov.',t:'Système IA : Lancement de produit (carrousel 6 pages)',k:'article'},{d:'19 nov.',t:'Système IA : Rapport client mensuel',k:'article'},{d:'19 nov.',t:'Système IA : Newsletter hebdomadaire',k:'article'}];
const LAE=[{m:'Novembre 2026'},{d:'21 nov.',t:'Vidéo carrousel chocolatier (voix Google, 2 min 07)',k:'doc'},{m:'Octobre 2026'},{d:'11 oct.',t:'Cockpit de lancement — audit production',k:'artefact',key:'row-cdl'},
 {m:'Septembre 2026'},{d:'26 sept.',t:'Audit Import IA',k:'doc'},{d:'26 sept.',t:'Refonte accueil ARTEASY',k:'artefact'},{d:'24 sept.',t:'Audit de robustesse AppMee',k:'artefact'}];
const kLabel=k=>k==='article'?'Article':k==='artefact'?'Artefact':'Doc', kCls=k=>k==='article'?'article':k==='artefact'?'art':'';
const rowH=(r,st='')=>r.m?`<div class="month" style="${st}">${r.m}</div>`:`<div class="row" ${r.key?`data-k="${r.key}"`:''} style="${st}"><div class="rl"><span class="date">${r.d}</span><span class="t">${r.t}</span><span class="tag ${kCls(r.k)}">${kLabel(r.k)}</span><span class="go">Ouvrir ↗</span></div></div>`;
const searchSvg='<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.6" stroke="#A6A196" stroke-width="1.6"/><path d="M10.4 10.4 14 14" stroke="#A6A196" stroke-width="1.6" stroke-linecap="round"/></svg>';
const chipH=(p,sel,o,vis,key)=>`<div class="ptab ${sel?'sel':''} ${o?'sw':''}" data-k="${key}" style="--pc:${p.c};--o:${f3(o)};opacity:${f3(vis)}"><span class="dot"></span>${p.n}<span class="n">${p.o}</span></div>`;
const launchChip=vis=>`<div class="ptab" style="--pc:#33587A;opacity:${f3(vis)}"><span class="dot"></span>⚡ Lancer</div>`;
function CKW(inner,z=1,px=0,py=0,drawer=''){ return `<div class="ckw" style="transform:translate(${f1(px*(1-z))}px,${f1(py*(1-z))}px) scale(${f3(1.9*z)});transform-origin:0 0">${inner}${drawer}</div>`; }
const CT1=[TC=>0]; // (réservé)
const TCL1=S('s6')+.68, TCL2=WT('s7','artefact')-.14;
function CK1(t){
 const e=eo(P(t,S('s3'),.4)), vis=i=>eo(P(t,S('s3')+.05+i*.05,.3));
 const sw=i=>{ const a=S('s6')+.02+i*.07; return Math.sin(Math.PI*P(t,a,.18))*.30; };
 const onAE=t>=TCL1+.05;
 // zoom doux : s4–s5, retour sur s6, puis s7
 let z=1+.05*ios(P(t,S('s4'),1.4)); if(t>=S('s6')-.1) z=lerp(1.05,1,ios(P(t,S('s6')-.1,.6))); if(t>=TCL2-.2) z=1+.28*ios(P(t,TCL2-.1,.8));
 const ox=onAE?1000:510, oy=onAE?150:420;
 const chips=launchChip(vis(0))+PJ.map((p,i)=>chipH(p,(p.id==='reflexia'&&!onAE)||(p.id==='arteasy'&&onAE),sw(i),vis(i+1),'chip-'+p.id)).join('');
 const hlE=`<span class="mkk"><span style="position:relative;z-index:1">Cockpit personnel</span><span style="position:absolute;z-index:0;left:-4px;right:-4px;top:-2px;bottom:-2px;border-radius:5px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX(${mkp(t,S('s4')+.2,.5)})"></span></span>`;
 const hdr=`<div class="eyebrow"><span>${hlE}</span><u>Se déconnecter</u></div><div class="search">${searchSvg}Rechercher dans tous les projets…  ( / )</div><div class="ptabs" style="opacity:${f3(e)}">${chips}</div>`;
 const p=onAE?PJ[1]:PJ[0];
 const ph=`<div class="phead"><h2>${p.n}</h2></div><div class="vtabs"><span class="vtab">Objectifs</span><span class="vtab sel">Fait &amp; livrables<span class="n">${p.fd}</span></span><span class="vtab">Mes idées${p.id2?`<span class="n">${p.id2}</span>`:''}</span></div>`;
 let list='';
 if(!onAE){ // Reflex IA : les lignes « atterrissent »
  let k=0; list=LRF.map((r,i)=>{ const ta=S('s5')+.15+(k)*.34; if(!r.m) k++; const q=eo(P(t,ta,.4)), glow=r.m?0:Math.max(0,1-P(t,ta+.2,.9));
   return r.m?rowH(r,`opacity:${f3(q)}`):`<div style="position:relative">${rowH(r,`opacity:${f3(q)};transform:translateY(${f1((1-q)*-34)}px);${glow?`background:rgba(255,226,140,${f3(glow*.9)})`:''}`)}<div class="skl" style="opacity:${f3((1-q)*.9)}"><i style="width:44px"></i><i style="flex:1"></i><i style="width:54px"></i><i style="width:64px"></i></div></div>`; }).join('');
 } else { let k=0; list=LAE.map(r=>{ const ta=TCL1+.18+k*.11; if(!r.m) k++; const q=eo(P(t,ta,.35)); return rowH(r,`opacity:${f3(q)};transform:translateX(${f1((1-q)*70)}px)`); }).join(''); }
 // tiroir (aperçu du lien)
 let drawer='';
 if(t>=TCL2+.02){ const d=eo(P(t,TCL2+.02,.4)), tT=WT('s7','artefact'), tL=WT('s7','lien'), tE=WT('s7','explication');
  drawer=`<div class="scrim" style="opacity:${f3(d)}"></div><div class="drawer" style="transform:translateX(${f1((1-d)*380)}px)"><div class="lk"><span class="tag art">Artefact</span><span style="font:500 12px 'JetBrains Mono',monospace;color:#A6A196">11 oct.</span></div>
   <h3><span class="mkk"><span style="position:relative;z-index:1">Cockpit de lancement — audit production</span><span style="position:absolute;z-index:0;left:-4px;right:-4px;top:0;bottom:0;border-radius:5px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX(${mkp(t,tT-.05,.5)})"></span></span></h3>
   <p class="lnote"><span class="mkk"><span style="position:relative;z-index:1">Risques infra/sécu/tests avant 100 à 1000 clients, 9 volets</span><span style="position:absolute;z-index:0;left:-4px;right:-4px;top:0;bottom:0;border-radius:5px;background:#CFE1FB;transform-origin:0 50%;transform:scaleX(${mkp(t,tE-.05,.6)})"></span></span></p>
   <div class="btnl" data-k="go-btn"><span class="mkk"><span style="position:relative;z-index:1">Ouvrir dans un nouvel onglet ↗</span></span><span style="position:absolute;inset:-3px;border-radius:12px;box-shadow:0 0 0 4px rgba(255,205,189,${f3(.9*Math.sin(Math.PI*P(t,tL-.05,.7)))})"></span></div></div>`; }
 return CKW(`<div class="pg">${hdr}${ph}<div class="list">${list}</div></div>`,z,ox,oy,drawer); }
/* ---------- 3) chiffres ---------- */
function STV(t){
 const T9=S('s9'), n=Math.round(292*eo(P(t,T9,.9)));
 const w=[132,151,9].map(v=>900*v/292*eo(P(t,T9+.7,.8)));
 const card=(x,col,soft,lab,v,tt,icon,i)=>{ const q=back(P(t,T9+.75+i*.12,.5)); return `<div class="cardk" style="left:${x}px;top:560px;opacity:${f3(cl(q*1.5))};transform:translateY(${f1((1-cl(q))*40)}px)"><div class="sc" style="color:${col}">${lab}</div><div class="ch" style="background:${soft}">${icon}</div><div class="n2" style="color:${col}">${Math.round(v*eo(P(t,T9+.8+i*.12,.8)))}</div></div>`; };
 const ic={a:`<svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#D97757" stroke-width="2.4" stroke-linejoin="round"><path d="M15 3l10 5.5v13L15 27 5 21.5v-13z"/><path d="M5 8.5L15 14l10-5.5M15 14v13"/></svg>`,d:`<svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#2C6BE0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M8 3h10l6 6v18H8z"/><path d="M18 3v6h6M12 15h8M12 20h8"/></svg>`,n:`<svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#21A060" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="5" width="22" height="20" rx="3"/><path d="M9 11h12M9 16h12M9 21h7"/></svg>`};
 const fl=t>=S('s10')-.05?`<div style="position:absolute;left:0;right:0;top:0;bottom:0;opacity:${f3(eo(P(t,S('s10')-.05,.35)))}">
   <div class="ffl" style="left:50px;top:870px;width:300px;height:128px"><img src="${A}claude.png" style="width:60px;height:60px">Claude</div>
   <div class="ffl" style="left:670px;top:870px;width:300px;height:128px"><svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="#33587A" stroke-width="3" stroke-linejoin="round"><rect x="5" y="5" width="18" height="18" rx="4"/><rect x="29" y="5" width="18" height="18" rx="4"/><rect x="5" y="29" width="18" height="18" rx="4"/><rect x="29" y="29" width="18" height="18" rx="4"/></svg>Cockpit</div>
   <div style="position:absolute;left:366px;top:932px;width:282px;height:4px;border-radius:2px;background:#D9DCE6"></div>
   <svg style="position:absolute;left:634px;top:920px" width="30" height="28" viewBox="0 0 30 28"><path d="M4 4l20 10L4 24" fill="none" stroke="#9AA0B4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
   ${[0,1,2].map(i=>{ const ph=((t-S('s10'))/1.5+i/3)%1, x=360+ph*230; return `<div class="chp" style="left:${f1(x)}px;top:892px;opacity:${f3(Math.min(1,Math.sin(Math.PI*ph)*2.2))};background:${['#FFE3D6','#DCEAFF','#D9F2E3'][i]};border-color:${['#F5C0AB','#B9D2F6','#B2DFC3'][i]};color:${['#B4552D','#245FCC','#1B7A46'][i]}">${['artefact','doc','article'][i]}</div>`; }).join('')}
  </div>`:'';
 return `<div style="position:absolute;left:0;right:0;top:40px;text-align:center;opacity:${f3(eo(P(t,T9-.05,.3)))}" class="sc"><span style="color:#7A7788;font-size:20px">livrables rangés dans mon cockpit</span></div>
  <div style="position:absolute;left:0;right:0;top:78px;text-align:center;opacity:${f3(eo(P(t,T9-.05,.3)))}"><span class="num" style="font-size:310px;letter-spacing:-10px">${n}</span></div>
  <div style="position:absolute;left:60px;top:470px;width:900px;height:30px;border-radius:15px;background:#EEF0F6;overflow:hidden;display:flex"><div style="width:${f1(w[0])}px;background:#D97757"></div><div style="width:${f1(w[1])}px;background:#2C6BE0"></div><div style="width:${f1(w[2])}px;background:#21A060"></div></div>
  ${card(30,'#D97757','#FFE3D6','Artefacts',132,'',ic.a,0)}${card(360,'#2C6BE0','#DCEAFF','Documents',151,'',ic.d,1)}${card(690,'#21A060','#D9F2E3','Articles',9,'',ic.n,2)}${fl}`; }
/* ---------- 4) le skill (éditeur) ---------- */
const SKL=[['c1','---'],['','<span class="k">name:</span> cockpit'],['','<span class="k">description:</span> Enregistrer un livrable (artefact, document, page, code livré) dans le Cockpit Projets — avec explication, lien, et plan d\'action quand c\'est pertinent.'],['c1','---'],
 ['h','# Cockpit — tenir le tableau de bord à jour'],['h2','## Quand s\'auto-déclencher'],['','Juste après avoir :'],['','- publié un artefact (rapport, audit, maquette, deck…)'],['','- terminé une étape de code (commit/push significatif…)'],['','- produit un document de travail (plan, évaluation…)']];
function SKV(t){
 const T=S('s11'); const nm=mkp(t,WT('s11','skill')-.05,.4), ds=mkp(t,WT('s11','skill')+.3,.5);
 const L=SKL.map((l,i)=>{ const q=eo(P(t,T+.0+i*.09,.25)); let h=l[1];
  if(i===1) h=`<span class="mkk" style="position:relative;display:inline-block"><span style="position:relative;z-index:1">${l[1]}</span><span style="position:absolute;z-index:0;left:-6px;right:-6px;top:2px;bottom:2px;border-radius:6px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX(${nm})"></span></span>`;
  if(i===2) h=`<span style="position:relative;display:inline"><span style="position:relative;z-index:1">${l[1].replace('avec explication, lien, et plan d\'action','<span style="position:relative;display:inline-block;white-space:nowrap"><span style="position:relative;z-index:1">avec explication, lien, et plan d\'action</span><span style="position:absolute;z-index:0;left:-6px;right:-6px;top:2px;bottom:2px;border-radius:6px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX('+ds+')"></span></span>')}</span></span>`;
  return `<div class="ln ${l[0]}" style="opacity:${f3(q)};transform:translateY(${f1((1-q)*12)}px)">${h||'&nbsp;'}</div>`; }).join('');
 return `<div class="code">${L}</div>`; }
/* ---------- 5) claude.ai : le skill range tout seul ---------- */
const checkSvg=c=>`<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="${c}"/><path d="M9.5 17.5l5.2 5.2L24.5 12" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const stepH=(top,label,t,tin,tdone,hot,extra='')=>{ if(t<tin) return ''; const q=back(P(t,tin,.4)), done=t>=tdone; return `<div class="step ${hot?'hot':''}" style="top:${top}px;opacity:${f3(cl(q*1.6))};transform:translateY(${f1((1-cl(q))*24)}px)"><span class="st">${done?checkSvg('#21A060'):'<span class="sp" style="transform:rotate('+f1((t*420)%360)+'deg)"></span>'}</span><span>${label}</span>${extra}</div>`; };
function CH1(t){
 const tl=WT('s12','livre'), tn=WT('s12','note'), tk=WT('s12','lien'), tp=WT('s12','pourquoi');
 const art=t>=tl-.1?`<div class="artc" style="top:290px;opacity:${f3(cl(back(P(t,tl-.1,.45))*1.6))};transform:translateY(${f1((1-cl(back(P(t,tl-.1,.45))))*30)}px)"><div class="th"><svg width="96" height="70" viewBox="0 0 96 70"><rect x="6" y="40" width="14" height="24" rx="4" fill="#D97757"/><rect x="28" y="26" width="14" height="38" rx="4" fill="#D97757" opacity=".8"/><rect x="50" y="12" width="14" height="52" rx="4" fill="#D97757" opacity=".65"/><rect x="72" y="30" width="14" height="34" rx="4" fill="#D97757" opacity=".5"/></svg></div><div><b>Audit de lancement</b><span>Artefact · à l'instant</span></div></div>`:'';
 const lienLbl=`Lien du livrable <span class="mkk" style="position:relative"><span style="position:relative;z-index:1">enregistré</span><span style="position:absolute;z-index:0;left:-6px;right:-6px;top:2px;bottom:2px;border-radius:6px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX(${mkp(t,tk,.45)})"></span></span>`;
 const whyLbl=`<span class="mkk" style="position:relative"><span style="position:relative;z-index:1">Pourquoi ça compte</span><span style="position:absolute;z-index:0;left:-6px;right:-6px;top:2px;bottom:2px;border-radius:6px;background:#CFE1FB;transform-origin:0 50%;transform:scaleX(${mkp(t,tp,.5)})"></span></span> : risques avant le lancement`;
 return `<div class="chat"><div class="ub" style="top:36px">Fais-moi un audit de mon site avant le lancement.</div>
  <div class="am" style="top:190px"><img src="${A}claude.png"><div>Voici ton audit.</div></div>${art}
  ${stepH(476,'Skill utilisé : <b>cockpit</b>',t,tn-.55,tn+.25,false)}${stepH(570,lienLbl,t,tk-.05,tk+.35,false)}${stepH(664,whyLbl,t,tp-.05,tp+.4,false)}
  <div class="comp" style="height:140px"><div class="f"><span class="ph">Réponds à Claude…</span></div><div class="snd"></div></div><span class="fic" style="bottom:176px;right:36px">reconstitution</span></div>`; }
/* ---------- 6) le plan (vue Objectifs du cockpit, projet AppMee) ---------- */
const PLN=[{l:'Court terme',on:'court',ct:'2/8',obj:'Remettre en marche la sécurité du site (en-têtes, redirections).',rows:[['Adapter MAESTRO à Claude cloud',1],['Valider le process MAESTRO dans la vue Lancer',0]],seg:[1,1,0,0,0,0,0,0]},
 {l:'Moyen terme',on:'moyen',ct:'0/2',obj:'Une vraie connexion et une première app branchée : Facturation.',rows:[['Brancher l\'application Facturation',0]],seg:[0,0]},
 {l:'Long terme',on:'long',ct:'0/1',obj:'Une plateforme d\'apps métier vendue par abonnement aux artisans.',rows:[['Encaisser les abonnements avec Stripe',0]],seg:[0]}];
function PL(t){
 const tk=[WT('s14','court'),WT('s14','moyen'),WT('s14','long')], ent=eo(P(t,TA5+.2,.5));
 const act=i=>Math.sin(Math.PI*cl((t-tk[i]+.1)/1.15));          // surbrillance de l'horizon dit à voix haute
 const groups=PLN.map((h,i)=>`<div class="pgroup" style="flex:${Math.max(1,h.seg.length)}"><div class="pseg">${h.seg.map(d=>`<i class="${d?'d':''}"></i>`).join('')}</div><div class="plabel"><b>${h.l.split(' ')[0]}</b> ${h.ct}</div></div>`).join('');
 const cards=PLN.map((h,i)=>{ const q=back(P(t,TA5+.3+i*.12,.5)), a=act(i);
  const lab=`<span class="mkk" style="position:relative"><span style="position:relative;z-index:1">${h.l}</span><span style="position:absolute;z-index:0;left:-6px;right:-6px;top:-3px;bottom:-3px;border-radius:5px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX(${mkp(t,tk[i]-.05,.4)})"></span></span>`;
  return `<div class="horizon ${a>.5?'on':''}" style="opacity:${f3(cl(q*1.6))};transform:translateY(${f1((1-cl(q))*30)}px)"><div class="hl2">${lab}<span class="rule"></span><span>${h.ct}</span></div><div class="obj">${h.obj}</div>${h.rows.map(r=>`<div class="row ${r[1]?'done':''}"><div class="rl"><span class="check">✓</span><span class="t">${r[0]}</span>${r[1]?'<span class="tag ok">6 nov.</span>':''}<span class="go plan">Plan ›</span></div></div>`).join('')}</div>`; }).join('');
 return CKW(`<div class="pg" style="top:8px;opacity:${f3(ent)}"><div class="phead"><h2>AppMee</h2></div><div class="vtabs"><span class="vtab sel">Objectifs</span><span class="vtab">Fait &amp; livrables<span class="n">15</span></span></div><div class="pbar">${groups}</div>${cards}</div>`); }
/* ---------- 7) claude.ai : la commande « mets à jour le cockpit » ---------- */
const TYP2=[WT('s16','Mets')-.05, EN('s16')+.08], SND=EN('s16')+.12;
function CH2(t){
 const typed=TYPE('Mets à jour le cockpit.',t,TYP2[0],TYP2[1]), sent=t>=SND+.08;
 const tc=WT('s17','compare'), tb=WT('s17','comble'), tt=WT('s17','trous');
 const hello=!sent?`<div class="hello" style="opacity:${f3(1-eo(P(t,SND+.1,.2)))}"><img src="${A}claude.png">Comment puis-je t'aider ?</div>`:'';
 const comp=`<div class="comp" style="${sent?'height:140px':''}"><div class="f">${sent?'<span class="ph">Réponds à Claude…</span>':(typed?typed+CAR(t):'<span class="ph">Comment puis-je t\'aider ?</span>')}</div><div class="snd ${typed&&!sent?'on':''}" data-k="send"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 25V6M7 14l8-8 8 8"/></svg></div>${sent?'':'<span class="md">Sonnet 5.6</span>'}</div>`;
 let body='';
 if(sent){ const q=eo(P(t,SND+.06,.28));
  body=`<div class="ub" style="top:${f1(lerp(500,36,q))}px">Mets à jour le cockpit.</div>
   ${stepH(190,'Je compare ce que j\'ai publié avec le cockpit',t,tc-.5,tc+.25,false)}${stepH(284,'Trous <span class="mkk" style="position:relative"><span style="position:relative;z-index:1">repérés</span><span style="position:absolute;z-index:0;left:-6px;right:-6px;top:2px;bottom:2px;border-radius:6px;background:#FFCDBD;transform-origin:0 50%;transform:scaleX('+mkp(t,tb,.4)+')"></span></span> dans le cockpit',t,tb-.3,tb+.2,false)}
   ${stepH(378,'Système IA : Newsletter hebdomadaire <span class="r">article · ajouté</span>',t,tt-.35,tt+.1,false)}<span class="fic" style="bottom:176px;right:36px">reconstitution</span>`; }
 return `<div class="chat">${hello}${body}${comp}</div>`; }
/* ---------- 8) ressource + commentaire ---------- */
const CS0=S('s19')-.35, TYP=[WT('s19','COCKPIT')-.05,WT('s19','COCKPIT')+.45], PUB=WT('s19','je')+.1, CARDT=PUB+.75;
function CTAV(t){
 const q=back(P(t,TA7+.05,.55));
 const res=`<div class="res" style="opacity:${f3(cl(q*1.6))};transform:translateY(${f1((1-cl(q))*50)}px)">
  <svg class="fol" viewBox="0 0 132 112"><path d="M6 20a10 10 0 0110-10h30l12 14h58a10 10 0 0110 10v66a10 10 0 01-10 10H16A10 10 0 016 100z" fill="#FFD9A8"/><path d="M6 36a10 10 0 0110-10h100a10 10 0 0110 10v64a10 10 0 01-10 10H16A10 10 0 016 100z" fill="#F7B774"/></svg>
  <h3>cockpit-starter</h3><div class="sub">le skill + le mode d'emploi</div>
  <div class="f1" style="top:204px"><span class="c1" style="color:#D97757">▣</span>SKILL.md<em>le skill</em></div><div class="f1" style="top:306px"><span style="color:#2C6BE0">▣</span>LISEZMOI.md<em>10 lignes pour démarrer</em></div></div>`;
 let h=res; const k=eo(P(t,CS0,.45));
 if(t>=CS0){ const typed=TYPE('COCKPIT',t,TYP[0],TYP[1]), posted=t>=PUB+.08;
  h+=`<div class="cs" style="transform:translateY(${f1(640*(1-k))}px)"><div class="hdl"></div><div class="ht">Commentaires</div>
   ${posted?`<div class="cm" style="opacity:${f3(P(t,PUB+.08,.25))};background:${t<PUB+.9?'#F5F8FF':'transparent'}"><div class="av" style="background:#D97757">toi</div><div><div class="who">toi<span>à l'instant</span></div><div class="tx"><span class="mk" style="--p:${mkp(t,PUB+.2,.3)}">COCKPIT</span></div></div></div>`:''}
   <div class="cm"><div class="av" style="background:#7FA7E8">CM</div><div><div class="who">camille.design<span>3 min</span></div><div class="tx">COCKPIT</div></div></div>
   <div class="ci"><div class="av" style="width:72px;height:72px;background:#D97757">toi</div><div class="f">${posted||t<TYP[0]?'<span class="ph">Ajouter un commentaire…</span>':typed+CAR(t)}</div><div class="pub ${typed.length&&!posted?'on':''}" data-k="pub">Publier</div></div></div>`;
  if(t>=CARDT){ const kk=back(P(t,CARDT,.45)); h+=`<div class="card2" style="left:540px;top:930px;opacity:${f3(cl(kk))};transform:translateX(-50%) translateY(${f1(24*(1-kk))}px) scale(${f3(lerp(.85,1,kk))})">${checkSvg('#21A060')}Le skill cockpit · envoyé en message</div>`; } }
 return h; }
/* ---------- liaisons (pastilles « Mais encore. » / « Encore mieux. ») ---------- */
function LINK(t){ let h=''; for(const id of ['s8','s13']){ const a=S(id)-.06, b=EN(id)+.25; if(t>=a&&t<b+.2){ const k=back(P(t,a,.32)), o=1-P(t,b,.2);
  h+=`<div class="pill" style="left:540px;top:1546px;transform:translateX(-50%) scale(${f3(lerp(.7,1,k))});opacity:${f3(cl(k)*o)}">${SE[id].voice}</div>`; } } return h; }
/* ---------- curseur (positions lues dans la page) ---------- */
function cpos(w){ const el=document.querySelector(`[data-k="${w.sel}"]`); if(!el) return null; const r=el.getBoundingClientRect(); return [r.left+r.width*(w.fx??.5)+(w.dx||0), r.top+r.height*(w.fy??.5)+(w.dy||0)]; }
function CURS(t,W){ // W : points de passage {t,sel,dx,dy,click}
 if(t<W[0].t-.35||t>W[W.length-1].t+.6) return '';
 const P0=cpos(W[0]); if(!P0) return '';
 let x,y;
 if(t<W[0].t){ const q=ios(P(t,W[0].t-.35,.35)); x=lerp(P0[0]+90,P0[0],q); y=lerp(P0[1]+110,P0[1],q); }
 else { let i=0; while(i<W.length-1&&t>=W[i+1].t) i++; const a=W[i], pa=cpos(a)||P0;
  if(i===W.length-1){ x=pa[0]; y=pa[1]; }
  else { const b=W[i+1], pb=cpos(b); if(!pb){ x=pa[0]; y=pa[1]; } else { const k=ios(P(t,a.t,b.t-a.t)); x=lerp(pa[0],pb[0],k); y=lerp(pa[1],pb[1],k); } } }
 let click=null; for(const w of W) if(w.click&&t>=w.t&&t<w.t+.6) click=w.t;
 return CUR(x,y,t,click,cl(P(t,W[0].t-.3,.25))); }
const W_CK=[{t:S('s6')+.12,sel:'chip-reflexia',dx:90,dy:60},{t:TCL1,sel:'chip-arteasy',click:true},{t:TCL2,sel:'row-cdl',dx:60,click:true},{t:WT('s7','lien'),sel:'go-btn',dx:130,dy:50}];
const W_CH=[{t:EN('s16')-.35,sel:'send',dx:-170,dy:-120},{t:SND,sel:'send',click:true}];
const W_CT=[{t:TYP[1]+.05,sel:'pub',dx:0,dy:60},{t:PUB,sel:'pub',click:true}];
/* ---------- assemblage ---------- */
function render0(t){
 const ck1=WIN(t,TA1,TA2,'Cockpit personnel',`<div style="position:absolute;inset:0;background:#F6F5F1">${CK1(t)}</div>`);
 const art=WIN(t,null,TA1,'claude.ai · Artefacts',ARTV(t)+(t<TA1+TR?'':''));
 const st=WIN(t,TA2,TA3,'Cockpit personnel · en chiffres',`<div style="position:absolute;inset:0;background:#FAF9F5">${STV(t)}</div>`);
 const sk=WIN(t,TA3,TA4,'.claude/skills/cockpit/SKILL.md',SKV(t));
 const c1=WIN(t,TA4,TA5,'claude.ai',CH1(t));
 const pl=WIN(t,TA5,TA6,'Cockpit personnel',`<div style="position:absolute;inset:0;background:#F6F5F1">${PL(t)}</div>`);
 const c2=WIN(t,TA6,TA7,'claude.ai',CH2(t));
 const cta=t>=TA7-.01?CTAV(t):'';
 let cur=''; if(t>=TA1&&t<TA2+TR) cur+=CURS(t,W_CK); if(t>=TA6&&t<TA7) cur+=CURS(t,W_CH); if(t>=CS0&&t<CARDT+.3) cur+=CURS(t,W_CT);
 const stg=document.getElementById('stage'); stg.innerHTML=TOP(t)+art+ck1+st+sk+c1+pl+c2+cta+LINK(t);
 if(cur) stg.insertAdjacentHTML('beforeend',cur.replace(/^/,'')); }
