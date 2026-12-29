// 91 · notes de réunion IA, v4 : le vrai comparatif filmé (zooms, projecteur sur la ligne dite) + mises en situation
// (visio avec le robot qui note, résumé qui s'écrit, fiche client qui se remplit, ordre du jour coché). Un fond pastel par partie.
const {fonds,nav,pc,avis,note,rafale,podium,typo,coche,INK,ACC}=V4,{visio,resume,crm,agenda}=UI;
const tab='site/tableau.png';
P.titres([[0,S.crit,'Notes de réunion IA :|*le classement*'],[S.crit,S.otter,'8 outils,|*4 critères*'],[S.otter,S.granola,'Otter :|*le pionnier*'],[S.granola,S.fellow,'Granola :|*sans robot*'],[S.fellow,S.top,'Fellow :|*la pépite*'],[S.top,S.fathom,'Les 2 premiers :|*18 sur 20*'],[S.fathom,S.fireflies,'Fathom :|*gratuit sans limite*'],[S.fireflies,S.choix,'Fireflies :|*ton fichier clients*'],[S.choix,S.fin,'Seul ? Fathom.|*Tu vends ? Fireflies*'],[S.fin,99,'Commente|*REFLEXIA*']]);
fonds(P,[[0,'lavande'],[S.crit,'ciel'],[S.otter,'rose'],[S.granola,'menthe'],[S.fellow,'peche'],[S.top,'lavande'],[S.fathom,'ciel'],[S.fireflies,'rose'],[S.choix,'lavande']]);

// ── ACCROCHE : la visio avec le robot qui note, et tout ce qui en sort d'un coup ──
pc(P,visio({bot:'fathom'}),{x:90,y:470,w:900,a:-1,b:S.crit+.35,s:.86});
const chip=(t,c='#fff',f=INK)=>`<div class="c" style="padding:16px 26px;border-radius:26px;font:800 34px Inter;letter-spacing:-.02em;white-space:nowrap;background:${c};color:${f}">${t}</div>`;
rafale(P,[[logo('fathom',120),60,350,-8],[logo('fireflies',120),900,340,7],[chip('Léa : on lance en mars ?'),40,1010,-4],[logo('fellow',110),930,1000,8],
 [`<div class="c" style="width:430px;height:230px;overflow:hidden;border-radius:24px"><img src="${tab}" style="width:430px;display:block"></div>`,610,1040,5],
 [logo('otter',100),40,620,-6],[chip('✓ Résumé prêt','#E3F5EE','#0E7A55'),600,350,4],[logo('granola',100),950,640,6],
 [`<div style="width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FBE3A0,#E9A92B);display:grid;place-items:center;box-shadow:0 24px 40px -14px rgba(150,100,20,.55);font:900 64px/1 'Inter Display',Inter;color:#fff;text-shadow:0 3px 8px rgba(120,70,0,.4)">18<small style="font-size:30px">/20</small></div>`,250,330,-10]],{cx:540,cy:760,a:-.35,b:S.crit+.3,pas:.05});

// ── CRITÈRES : la vraie page, la caméra descend d'un critère à l'autre ──
const cr=[[335,843],[1199,685],[1906,921],[2849,656]],mots=['précision','connexions','fonctions','prix'].map(m=>q('crit',m));
nav(P,'site/criteres.png',{a:S.crit-.05,b:S.otter+.15,cam:[[0,{cx:615,cy:640,z:.46}],...cr.map(([y,h],i)=>[mots[i]-.2,{cx:615,cy:y+h/2,z:.8},.5])],hl:cr.map(([y,h],i)=>[mots[i]-.1,(mots[i+1]??S.otter)-.05,86,y,1065,h])});

// ── OTTER : dernière ligne du tableau, puis l'alerte du comparatif ──
const pl=q('otter','plainte');
nav(P,tab,{h:640,a:S.otter-.1,b:pl+.2,cam:[[0,{cx:683,cy:657,z:.61}],[S.otter+.35,{cx:683,cy:1215,z:.86},.7]],hl:[[S.otter+.6,pl+.2,2,1131,1363,179]],fy:300});
nav(P,'site/alerte.png',{h:640,a:pl-.15,b:S.granola+.15,z:12,cam:[[0,{cx:615,cy:711,z:.66}]],hl:[[pl+.2,S.granola,91,332,1047,759]],fy:330,titre:'Le comparatif · à éviter'});
note(P,12,{k:'otter',a:S.otter+.9,b:S.granola,x:640,y:322});
avis(P,{plus:'Le pionnier de la prise de notes',moins:'Une plainte : son IA entraînée sur tes appels',ap:q('otter','pionnier'),am:pl+.1,b:S.granola,y:958,pas:140});

// ── GRANOLA : la même visio, mais aucune case robot ──
pc(P,visio({sans:true}),{x:90,y:380,w:900,a:S.granola-.1,b:S.fellow+.1,s:.9,f:(t,e)=>{const s=e.querySelector('.sans');if(s){const u=pose(seg(t,q('granola','robot')-.1,q('granola','robot')+.4));s.style.transform=`scale(${u})`;s.style.opacity=cl(u*3)}}});
son(q('granola','robot'),'boum',.35);
note(P,12,{k:'granola',a:S.granola+.5,b:S.fellow,x:600,y:330});
avis(P,{plus:'Aucun robot dans ta visio',moins:'Aucun lien avec ton fichier clients',ap:q('granola','robot'),am:q('granola','lien'),b:S.fellow,y:958,pas:140});

// ── FELLOW : la pépite du comparatif, puis son ordre du jour qui se coche ──
const fp=q('fellow','prépare');
nav(P,'site/pepite.png',{a:S.fellow-.1,b:fp+.25,cam:[[0,{cx:615,cy:560,z:.76}]],hl:[[S.fellow+.4,fp+.25,91,178,1047,111]],titre:'Le comparatif · la pépite'});
const ag=pc(P,agenda('fellow',{items:['Chiffres de la semaine','Lancement de la formation','Qui fait quoi ?'],pied:'3 actions suivies'}),{x:90,y:370,w:900,a:fp-.1,b:S.top+.1,s:.9});
{const c=coche(ag,'.ck',q('fellow','suit')-.2,.32);const f=ag.ex;ag.ex=t=>{c(t);return f(t)}}
note(P,16,{k:'fellow',a:fp+.4,b:S.top,x:600,y:330});
avis(P,{plus:'Ordre du jour et actions suivies',moins:'Une transcription moins précise',ap:fp,am:q('fellow','moins'),b:S.top,y:958,pas:140});

// ── LE SOMMET : les deux premières lignes, puis le podium ──
const eg=q('top','égalité');
nav(P,tab,{a:S.top-.1,b:eg+.35,cam:[[0,{cx:683,cy:657,z:.61}],[S.top+.25,{cx:683,cy:260,z:.72},.6]],hl:[[S.top+.55,eg+.35,2,117,1363,269]]});
podium(P,[['fireflies',18,1,0],['fathom',18,1,1],['fellow',16,3,2]],{a:eg+.05,b:S.fathom+.1,y:1190});

// ── FATHOM : l'appel se termine, le résumé s'écrit tout seul ──
const lf=pc(P,`<div class="L1" style="position:absolute;inset:0">${visio({bot:'fathom'})}</div><div class="L2" style="position:absolute;inset:0;opacity:0">${resume('fathom',{points:['Le client lance sa formation en mars','Budget validé : l’offre Pro','Question : payer en 3 fois ?'],actions:['Envoyer le devis · lundi','Partager la démo']})}</div>`,{x:90,y:370,w:900,a:S.fathom-.1,b:S.fireflies+.1,s:.9});
{const t1=S.fathom+.7,L1=lf.querySelector('.L1'),L2=lf.querySelector('.L2'),ty=typo(L2,'.ln',t1+.2,.28),ck=coche(L2,'.ck',q('fathom','gratuit')+.2,.35),f=lf.ex;son(t1,'clic',.6);
 lf.ex=t=>{const u=seg(t,t1,t1+.3);L1.style.opacity=1-u;L2.style.opacity=u;ty(t);ck(t);return f(t)}}
note(P,18,{k:'fathom',a:S.fathom+.4,b:S.fireflies,x:600,y:330});
avis(P,{plus:'Précis, et gratuit sans limite',moins:'Il se branche à moins d’outils',ap:q('fathom','gratuit'),am:q('fathom','moins'),b:S.fireflies,y:958,pas:140});

// ── FIREFLIES : la fiche client se remplit toute seule ──
const t1f=q('fireflies','remplit');
const fc=pc(P,crm('fireflies',{champs:[['Étape','Démo faite'],['Prochaine action','Envoyer le devis'],['Notes d’appel','Ajoutées']]}),{x:90,y:370,w:900,a:S.fireflies-.1,b:S.choix+.1,s:.9});
{const v=[...fc.querySelectorAll('.val')],par=fc.querySelector('.par'),f=fc.ex;v.forEach((x,i)=>son(t1f+.15+i*.3,'tac',.4));
 fc.ex=t=>{v.forEach((x,i)=>{const p=out(seg(t,t1f+.1+i*.3,t1f+.4+i*.3));x.style.opacity=p;x.style.transform=`translateX(${(1-p)*-40}px)`;x.parentNode.style.borderColor=p>0&&p<1?'#FF7A00':'#ECE9F8'});par.style.opacity=seg(t,t1f+1.1,t1f+1.4);return f(t)}}
note(P,18,{k:'fireflies',a:S.fireflies+.4,b:S.choix,x:600,y:330});
avis(P,{plus:'Remplit tout seul ton fichier clients',moins:'Un gratuit limité',ap:t1f,am:q('fireflies','gratuit'),b:S.choix,y:958,pas:140});

// ── TON CAS : les profils du comparatif ──
const tf=q('choix','Fathom'),tF=q('choix','Fireflies'),pr=q('choix','préviens');
nav(P,'site/profils.png',{a:S.choix-.1,b:S.fin+.15,cam:[[0,{cx:615,cy:242,z:.78}],[tF-.35,{cx:615,cy:765,z:.78},.55]],hl:[[tf-.3,tF-.3,0,0,1230,485],[tF-.3,pr-.1,0,523,1230,485]],titre:'Le comparatif · ton profil',fy:300});
son(pr,'pop',.5);P.add(`<div class="pil" style="font-size:46px;padding:24px 40px">⚠ Préviens avant d’enregistrer</div>`,{x:150,y:1000,w:780,a:pr,b:S.fin+.1,z:40,de:'z'});

// ── FIN : le podium revient au-dessus du champ de commentaire ──
podium(P,[['fireflies',18,1,0],['fathom',18,1,1],['fellow',16,3,2]],{a:S.fin+.1,b:99,y:960});
P.fin(S,'REFLEXIA',1010);
