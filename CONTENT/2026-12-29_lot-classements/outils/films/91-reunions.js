// 91 · radar + échelle des notes, v2 : logos en vrac → colonne → le radar prend la forme de chaque outil → le logo monte sur l'échelle à sa note.
P.titres([[0,S.crit,'Tes notes d’appel :|*le top IA*'],[S.crit,S.otter,'Plus c’est grand,|*mieux c’est*'],[S.otter,S.granola,'Otter :|*le pionnier*'],[S.granola,S.fellow,'Granola :|*sans robot*'],[S.fellow,S.top,'Fellow :|*le suivi*'],[S.top,S.fathom,'Tout en haut :|*18 sur 20*'],[S.fathom,S.fireflies,'Fathom :|*gratuit sans limite*'],[S.fireflies,S.choix,'Fireflies :|*ton fichier clients*'],[S.choix,S.fin,'Seul ? Fathom.|*Tu vends ? Fireflies*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['fathom','fireflies','fellow','grain','tldv','meetgeek','granola','otter'];
const M=scene(P,{outils:O,vrac:[[260,480,-7,1.25],[680,450,6,1.2],[880,720,-4,1],[190,790,7,1],[520,760,-5,1.05],[800,1000,6,1],[300,1080,-6,1.15],[600,1110,5,1.1]],rail:{t:S.hook+1.4,y0:390,pas:96,s:.52}});
// le radar : 4 branches, une forme qui change d'outil en outil
const CX=590,CY=585,RR=170,ang=[-90,0,90,180].map(a=>a*Math.PI/180),pt=(v,i)=>[CX+Math.cos(ang[i])*RR*v/5,CY+Math.sin(ang[i])*RR*v/5];
const VK=[[S.crit,[1,1,1,1]],[q('crit','grande'),[5,5,5,5]],[S.otter,[3,4,3,2]],[S.granola,[4,2,3,3]],[S.fellow,[3,4,5,4]],[S.top,[0.6,.6,.6,.6]],[S.fathom,[5,4,4,5]],[S.fireflies,[4,5,5,4]]];
const rad=P.add(`<svg width="1080" height="900" viewBox="0 0 1080 900" style="overflow:visible">${[1,2,3,4,5].map(r=>`<polygon points="${ang.map((a,i)=>pt(r,i).join(',')).join(' ')}" fill="none" stroke="#E4E2EE" stroke-width="3"/>`).join('')}${ang.map((a,i)=>`<line x1="${CX}" y1="${CY}" x2="${pt(5,i)[0]}" y2="${pt(5,i)[1]}" stroke="#E4E2EE" stroke-width="3"/>`).join('')}<polygon class="g" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="12 10"/><polygon class="f" fill="rgba(217,119,87,.22)" stroke="${ACC}" stroke-width="6" stroke-linejoin="round"/></svg>`,{x:0,y:0,w:1080,a:S.crit,b:S.choix+.2,de:'o',z:2});
const fp=rad.querySelector('.f'),gp=rad.querySelector('.g');
rad.ex=t=>{let v=VK[0][1];for(const[t0,w]of VK){if(t<t0)break;const u=io(seg(t,t0,t0+.7));v=v.map((x,i)=>mix(x,w[i],u))}fp.setAttribute('points',v.map((x,i)=>pt(Math.max(x,.15),i).join(',')).join(' '));
 gp.setAttribute('points',t>S.fireflies?[5,4,4,5].map((x,i)=>pt(x,i).join(',')).join(' '):'');gp.style.opacity=seg(t,S.fireflies+.3,S.fireflies+.8);return{o:1-.7*seg(t,S.choix-.2,S.choix+.2)}};
VK.slice(1).forEach(([t])=>son(t+.1,'souffle',.3));
const lab=(t,x,y,al='center')=>P.add(`<div style="font:900 32px Inter;color:${INK};letter-spacing:-.02em;text-align:${al}">${t}</div>`,{x,y,w:240,a:S.crit+.2,b:S.choix,de:'o',z:3});
lab('Précision',CX-120,CY-RR-52);lab('Fonctions',CX-120,CY+RR+12);lab('Connexions',CX+RR+14,CY-20,'left');lab('Prix',CX-RR-254,CY-20,'right');
P.add(`<div style="font:700 26px Inter;color:${GRIS};text-align:center">l’empreinte pointillée : Fathom</div>`,{x:CX-260,y:CY+RR+54,w:520,a:S.fireflies+.5,b:S.choix,de:'o',z:3});
// l'échelle des notes, à gauche
const EY=s=>360+(18-s)*66;
P.add(`<div style="position:relative;height:${EY(12)-EY(18)+60}px"><i style="position:absolute;left:28px;top:20px;bottom:20px;width:4px;border-radius:2px;background:#E4E2EE"></i>${[18,17,16,15,14,13,12].map(s=>`<b style="position:absolute;left:-6px;top:${EY(s)-EY(18)+12}px;font:900 ${[18,16,12].includes(s)?34:24}px Inter;color:${[18,16,12].includes(s)?INK:'#C9C7D6'};width:24px;text-align:right">${s}</b>`).join('')}</div>`,{x:40,y:EY(18)-30,w:80,a:S.otter-.2,b:S.choix+.2,de:'g',z:2});
const CR=['Précision','Connexions','Fonctions','Prix'],Lx=[150,285];
M.fiche('otter',{a:S.otter,b:S.granola,note:12,crit:CR,vals:[3,4,3,2],faible:3,plus:'Le pionnier',moins:'Une plainte sur ses transcriptions',place:[Lx[0],EY(12),.5,1.4]});
M.fiche('granola',{a:S.granola,b:S.fellow,note:12,crit:CR,vals:[4,2,3,3],fort:0,faible:1,plus:'Pas de robot dans ta visio',moins:'Aucun lien avec ton fichier clients',place:[Lx[1],EY(12),.5,1.4]});
M.fiche('fellow',{a:S.fellow,b:S.top,note:16,crit:CR,vals:[3,4,5,4],fort:2,faible:0,plus:'Ordre du jour et suivi des actions',moins:'Moins précis',place:[Lx[0],EY(16),.5,1.4]});
const t18=q('top','18');Lx.forEach((x,i)=>P.add(`<div style="width:70px;height:70px;border-radius:20px;border:4px dashed ${ACC};display:grid;place-items:center;font:900 40px Inter;color:${ACC}">?</div>`,{x:x-35,y:EY(18)-35,w:70,a:S.top+.3,b:i?S.fireflies+.6:S.fathom+.6,de:'z',z:3}));
P.add(`<div class="c" style="padding:40px 40px 46px;text-align:center;border-radius:40px"><div class="n" style="font-size:180px;color:${ACC}">18/20</div><p style="font:800 48px Inter;letter-spacing:-.04em;color:${INK}">deux à égalité</p></div>`,{x:150,y:870,w:680,a:t18,b:S.fathom,de:'z',z:20});son(t18,'boum',.5);
M.fiche('fathom',{a:S.fathom,b:S.fireflies,note:18,crit:CR,vals:[5,4,4,5],fort:0,faible:1,plus:'Précis, gratuit sans limite',moins:'Moins de connexions',place:[Lx[0],EY(18),.5,1.4]});
M.fiche('fireflies',{a:S.fireflies,b:S.choix,note:18,crit:CR,vals:[4,5,5,4],fort:1,faible:3,plus:'Remplit ton fichier clients',moins:'Son gratuit est limité',place:[Lx[1],EY(18),.5,1.4]});
M.recap([['fathom','Tu es seul'],['fireflies','Tu vends au téléphone'],['fellow','Réunions d’équipe'],['granola','Pas de robot']],{a:S.choix+.05,y:380,pas:132});
['grain','tldv','meetgeek','otter'].forEach(k=>M.go(k,S.choix,{o:0,s:.3},0));
const tp=q('choix','préviens');son(tp,'pop',.4);P.add(`<div class="pil" style="background:${INK}">⚠ Préviens avant d’enregistrer</div>`,{x:0,y:925,w:0,a:tp,b:S.fin,de:'z',z:30,s:'width:max-content;left:480px;translate:-50% 0'});
P.add(`<div style="font:600 30px Inter;color:${GRIS};text-align:center">Notes sur 20 · comparatif Reflex IA, août 2026</div>`,{x:40,y:1180,w:880,a:S.otter,b:S.choix,de:'o',z:1});
P.fin(S,'REFLEXIA',960);
