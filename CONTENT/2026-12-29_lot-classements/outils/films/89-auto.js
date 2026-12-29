// 89 · carte simple / puissant, v3 : logos en vrac → colonne → la carte se dessine sur toute la hauteur → fiche par-dessus la carte → chaque outil se pose à sa place.
P.titres([[0,S.axes,'Automatiser sans coder :|*Zapier, Make, n8n ?*'],[S.axes,S.code,'11 outils,|*une carte*'],[S.code,S.zapier,'Très puissants :|*il faut coder*'],[S.zapier,S.make,'Zapier :|*le plus simple*'],[S.make,S.n8n,'Make :|*moins cher*'],[S.n8n,S.dify,'n8n :|*gratuit chez toi*'],[S.dify,S.choix,'Le mieux noté :|*Dify*'],[S.choix,S.fin,'Tu ne codes pas ?|*Make*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['zapier','make','n8n','dify','crewai','langgraph','msaf','flowise','gumloop','relevance','lindy'];
const M=scene(P,{outils:O,vrac:[[250,470,-6,1.25],[640,450,7,1.2],[870,650,-5,1.1],[190,720,6,.95],[500,690,-4,.95],[780,890,5,.9],[300,950,-7,.85],[560,930,4,.85],[170,1120,-3,.8],[450,1120,6,.8],[750,1120,-5,.8]],rail:{t:S.hook+1.6,y0:380,pas:74,s:.46}});
// la carte : deux axes sur toute la hauteur, tracés pendant qu'on les explique
const AX=1150,AY=70,H=790,tx=q('axes','droite'),ty=q('axes','haut');
const axe=P.add(`<svg width="900" height="${H+30}" viewBox="0 0 900 ${H+30}" style="overflow:visible"><path class="h" d="M30 ${H} H860" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/><path class="h2" d="M846 ${H-14} L862 ${H} L846 ${H+14}" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="v" d="M30 ${H} V20" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/><path class="v2" d="M16 34 L30 18 L44 34" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,{x:AY-30,y:AX-H,w:900,a:S.axes,b:S.choix+.2,de:'o',z:1});
const [h,h2,v,v2]=['.h','.h2','.v','.v2'].map(s=>axe.querySelector(s));
axe.ex=t=>{const a=out(seg(t,S.axes+.1,S.axes+.9)),b=out(seg(t,S.axes+.3,S.axes+1.1));h.style.stroke=h2.style.stroke=t>tx?INK:'#CFCDDB';v.style.stroke=v2.style.stroke=t>ty?INK:'#CFCDDB';h.style.strokeDasharray='900';h.style.strokeDashoffset=900*(1-a);h2.style.opacity=a>.95?1:0;h.style.strokeWidth=t>tx?6:4;v.style.strokeWidth=t>ty?6:4;v.style.strokeDasharray=H;v.style.strokeDashoffset=H*(1-b);v2.style.opacity=b>.95?1:0;return{o:1-.7*seg(t,S.choix-.2,S.choix+.2)}};
son(tx,'souffle',.4);son(ty,'souffle',.4);
P.add(`<div style="font:900 40px Inter;letter-spacing:-.03em;color:${INK};text-align:right">plus simple →</div>`,{x:530,y:AX+10,w:360,a:tx+.3,b:S.choix,de:'d',z:2});
P.add(`<div style="font:900 40px Inter;letter-spacing:-.03em;color:${INK};transform:rotate(-90deg);transform-origin:0 0;white-space:nowrap">plus puissant →</div>`,{x:AY+10,y:AX-60,w:420,a:ty+.3,b:S.choix,de:'o',z:2});
const CR=['Simple','Puissant','Sécurité','Prix'],L=(k,t,x,y)=>M.pose(k,t,x,y,.66,1.25),pl=(x,y)=>[x,y,.66,1.25];
// zone « il faut coder », en haut à gauche
P.add(`<div style="height:100%;border-radius:34px;border:4px dashed #C9C7D6;display:flex;align-items:flex-end;justify-content:center;padding-bottom:12px;font:900 28px Inter;color:${GRIS};letter-spacing:.04em">IL FAUT CODER</div>`,{x:90,y:360,w:340,ht:410,a:S.code+.5,b:S.choix,de:'z',z:1});
L('crewai',S.code+.1,330,450);L('langgraph',S.code+.35,160,450);L('msaf',S.code+.6,245,600);
// la carte de groupe se pose dans la moitié basse, encore vide
P.add(`<div class="c" style="padding:34px 40px;border-radius:44px"><div style="display:flex;gap:22px;align-items:center"><b style="flex:none;width:60px;height:60px;border-radius:50%;background:${ACC};color:#fff;display:grid;place-items:center;font:900 42px/1 Inter">+</b><span style="font:800 44px Inter;letter-spacing:-.035em">Les plus puissants : 5 sur 5</span></div><div style="display:flex;gap:22px;align-items:center;margin-top:20px"><b style="flex:none;width:60px;height:60px;border-radius:50%;border:4px solid ${INK};display:grid;place-items:center;font:900 42px/1 Inter">−</b><span style="font:800 44px Inter;letter-spacing:-.035em">Il faut savoir coder en Python</span></div></div>`,{x:150,y:820,w:880,a:S.code+1.1,b:S.zapier,de:'y',z:50});son(S.code+1.2,'pop',.3);
// Zapier se pose d'abord tout à droite, puis sa fiche s'ouvre
L('zapier',S.zapier+.05,840,740);
M.fiche('zapier',{a:S.zapier,dl:1.1,b:S.make,note:14,crit:CR,vals:[5,4,3,2],fort:0,faible:3,plus:'Le plus simple',moins:'Tu paies chaque tâche',place:pl(840,740)});L('lindy',S.zapier+.5,840,960);
M.fiche('make',{a:S.make,b:S.n8n,note:16,crit:CR,vals:[4,4,4,4],fort:3,faible:1,plus:'Presque aussi simple, moins cher',moins:'Moins puissant que n8n',place:pl(670,745)});L('gumloop',S.n8n-.2,690,975);L('relevance',S.n8n,480,880);
M.fiche('n8n',{a:S.n8n,b:S.dify,note:17,crit:CR,vals:[3,5,4,5],fort:1,faible:0,plus:'Puissant et gratuit chez toi',moins:'C’est toi qui gères le serveur',place:pl(480,450)});L('flowise',S.dify-.25,540,630);
// la zone « simple et puissant » se dessine, puis Dify y entre
P.add(`<div style="height:100%;border-radius:34px;border:4px dashed ${ACC};display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;font:900 26px Inter;color:${ACC};letter-spacing:.04em">SIMPLE ET PUISSANT</div>`,{x:600,y:360,w:240,ht:230,a:S.dify+.05,b:S.choix,de:'z',z:1});son(S.dify+.1,'tac',.4);
M.fiche('dify',{a:S.dify,dl:.3,b:S.choix,note:19,crit:CR,vals:[4,5,5,5],fort:1,faible:3,plus:'Le mieux noté : simple et puissant',moins:'En ligne : 59 $ par mois',place:pl(720,455)});
source(P,S.zapier,S.choix,1168,'Comparatif Reflex IA, août 2026');
M.recap([['make','Tu ne codes pas'],['dify','Le mieux noté'],['n8n','Tes données chez toi'],['zapier','Le plus simple']],{a:S.choix+.05});
['crewai','langgraph','msaf','flowise','gumloop','relevance','lindy'].forEach(k=>M.go(k,S.choix,{o:0,s:.3},0));
P.fin(S,'REFLEXIA',1010);
