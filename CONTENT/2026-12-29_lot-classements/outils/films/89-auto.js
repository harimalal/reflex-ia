// 89 · carte simple / puissant, v2 : logos en vrac → colonne → la carte se dessine → chaque outil se pose à sa place.
P.titres([[0,S.axes,'Zapier, Make, n8n :|*lequel ?*'],[S.axes,S.code,'11 outils,|*une carte*'],[S.code,S.zapier,'Très puissants :|*il faut coder*'],[S.zapier,S.make,'Zapier :|*le plus simple*'],[S.make,S.n8n,'Make :|*moins cher*'],[S.n8n,S.dify,'n8n :|*gratuit chez toi*'],[S.dify,S.choix,'Le mieux noté :|*Dify*'],[S.choix,S.fin,'Tu ne codes pas ?|*Make*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['zapier','make','n8n','dify','crewai','langgraph','msaf','flowise','gumloop','relevance','lindy'];
const M=scene(P,{outils:O,vrac:[[260,480,-6,1.3],[640,450,7,1.25],[870,720,-5,1.2],[190,790,6,.95],[520,760,-4,.95],[780,1000,5,.9],[300,1080,-7,.85],[560,1060,4,.85],[160,1150,-3,.8],[860,1180,6,.8],[440,1200,-5,.8]],rail:{t:S.hook+1.6,y0:370,pas:80,s:.5}});
// la carte : deux axes qui se tracent pendant qu'on les explique
const AX=812,AY=70,tx=q('axes','droite'),ty=q('axes','haut');
const axe=P.add(`<svg width="900" height="520" viewBox="0 0 900 520" style="overflow:visible"><path class="h" d="M30 490 H860" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/><path class="h2" d="M846 476 L862 490 L846 504" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="v" d="M30 490 V20" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/><path class="v2" d="M16 34 L30 18 L44 34" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,{x:AY-30,y:AX-490,w:900,a:S.axes,b:S.choix+.2,de:'o',z:1});
const [h,h2,v,v2]=['.h','.h2','.v','.v2'].map(s=>axe.querySelector(s));[h,v].forEach(p=>{p.style.strokeDasharray=p.getTotalLength?.()||900});
axe.ex=t=>{const a=out(seg(t,tx-.2,tx+.6)),b=out(seg(t,ty-.2,ty+.6));h.style.strokeDasharray='900';h.style.strokeDashoffset=900*(1-a);h2.style.opacity=a>.95?1:0;v.style.strokeDasharray='520';v.style.strokeDashoffset=520*(1-b);v2.style.opacity=b>.95?1:0;return{o:1-.7*seg(t,S.choix-.2,S.choix+.2)}};
son(tx,'souffle',.4);son(ty,'souffle',.4);
P.add(`<div style="font:900 34px Inter;color:${INK};text-align:right">plus simple →</div>`,{x:560,y:AX+8,w:330,a:tx+.3,b:S.choix,de:'o',z:2});
P.add(`<div style="font:900 34px Inter;color:${INK};transform:rotate(-90deg);transform-origin:0 0;white-space:nowrap">plus puissant →</div>`,{x:AY+8,y:AX-70,w:400,a:ty+.3,b:S.choix,de:'o',z:2});
const CR=['Simple','Puissant','Sécurité','Prix'],L=(k,t,x,y)=>M.pose(k,t,x,y,.6,1.3);
// zone « il faut coder », en haut à gauche
const zc=P.add(`<div style="height:100%;border-radius:30px;border:4px dashed ${GRIS};display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;font:900 28px Inter;color:${GRIS};letter-spacing:.03em">IL FAUT CODER</div>`,{x:96,y:318,w:300,ht:300,a:S.code+.6,b:S.choix,de:'z',z:1});
L('crewai',S.code+.1,330,380);L('langgraph',S.code+.35,150,380);L('msaf',S.code+.6,258,505);
P.add(`<div class="c" style="padding:30px 34px;border-radius:40px"><div style="display:flex;gap:18px;align-items:center"><b style="flex:none;width:50px;height:50px;border-radius:50%;background:${ACC};color:#fff;display:grid;place-items:center;font:900 36px/1 Inter">+</b><span style="font:700 40px Inter;letter-spacing:-.03em">Les plus puissants : 5 sur 5</span></div><div style="display:flex;gap:18px;align-items:center;margin-top:18px"><b style="flex:none;width:50px;height:50px;border-radius:50%;border:4px solid ${INK};display:grid;place-items:center;font:900 36px/1 Inter">−</b><span style="font:700 40px Inter;letter-spacing:-.03em">Il faut savoir coder en Python</span></div></div>`,{x:40,y:900,w:870,a:S.code+.3,b:S.zapier,de:'y',z:20});
const Y={y:874};
M.fiche('zapier',{...Y,a:S.zapier,b:S.make,note:14,crit:CR,vals:[5,4,3,2],fort:0,faible:3,plus:'Le plus simple',moins:'Tu paies chaque tâche',place:[845,560,.6,1.3]});L('lindy',S.make-.2,845,715);
M.fiche('make',{...Y,a:S.make,b:S.n8n,note:16,crit:CR,vals:[4,4,4,4],fort:3,faible:1,plus:'Presque aussi simple, moins cher',moins:'Moins puissant que n8n',place:[660,560,.6,1.3]});L('gumloop',S.n8n-.15,700,700);L('relevance',S.n8n,500,650);
M.fiche('n8n',{...Y,a:S.n8n,b:S.dify,note:17,crit:CR,vals:[3,5,4,5],fort:1,faible:0,plus:'Puissant et gratuit chez toi',moins:'C’est toi qui gères le serveur',place:[480,380,.6,1.3]});L('flowise',S.dify-.2,565,505);
const zd=P.add(`<div style="height:100%;border-radius:30px;border:4px dashed ${ACC};background:rgba(253,241,235,.55);display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;font:900 26px Inter;color:${ACC};letter-spacing:.03em">SIMPLE ET PUISSANT</div>`,{x:610,y:318,w:190,ht:190,a:S.dify+.2,b:S.choix,de:'z',z:1});
M.fiche('dify',{...Y,a:S.dify,b:S.choix,note:19,crit:CR,vals:[4,5,5,5],fort:1,plus:'Le mieux noté : simple et puissant',moins:'En ligne : 59 $ par mois',place:[705,378,.6,1.3]});
source(P,S.zapier,S.choix,826,'Notes · comparatif Reflex IA, août 2026');
M.recap([['make','Tu ne codes pas'],['dify','Le mieux noté'],['n8n','Tes données chez toi'],['zapier','Le plus simple']],{a:S.choix+.05,y:380,pas:132});
['crewai','langgraph','msaf','flowise','gumloop','relevance','lindy'].forEach(k=>M.go(k,S.choix,{o:0,s:.3},0));
P.fin(S,'REFLEXIA',960);
