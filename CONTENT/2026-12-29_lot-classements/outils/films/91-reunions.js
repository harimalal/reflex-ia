// 91 · radar + échelle des notes, v3 : logos en vrac → colonne → le radar prend la forme de chaque outil (l'outil d'avant reste en pointillé)
// → fiche par-dessus → le logo monte sur l'échelle à sa note. Le sommet : la note s'écrit au cœur du radar.
P.titres([[0,S.crit,'Notes d’appel par l’IA :|*le classement*'],[S.crit,S.otter,'Plus c’est grand,|*mieux c’est*'],[S.otter,S.granola,'Otter :|*le pionnier*'],[S.granola,S.fellow,'Granola :|*sans robot*'],[S.fellow,S.top,'Fellow :|*le suivi*'],[S.top,S.fathom,'Les 2 meilleurs :|*18 sur 20*'],[S.fathom,S.fireflies,'Fathom :|*gratuit sans limite*'],[S.fireflies,S.choix,'Fireflies :|*ton fichier clients*'],[S.choix,S.fin,'Seul ? Fathom.|*Tu vends ? Fireflies*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['fathom','fireflies','fellow','grain','tldv','meetgeek','granola','otter'];
const M=scene(P,{outils:O,vrac:[[260,480,-7,1.25],[680,450,6,1.2],[860,700,-4,1],[190,770,7,1],[520,740,-5,1.05],[790,960,6,1],[300,1030,-6,1.1],[580,1060,5,1.05]],rail:{t:S.hook+1.4,y0:400,pas:96}});
// le radar : 4 branches, une forme qui change d'outil en outil
const tf=q('choix','Fathom');const CX=555,CY=720,RR=225,ang=[-90,0,90,180].map(a=>a*Math.PI/180),pt=(v,i)=>[CX+Math.cos(ang[i])*RR*v/5,CY+Math.sin(ang[i])*RR*v/5];
const V={otter:[3,4,3,2],granola:[4,2,3,3],fellow:[3,4,5,4],fathom:[5,4,4,5],fireflies:[4,5,5,4]};
const VK=[[S.crit,[1,1,1,1]],[q('crit','grande'),[5,5,5,5]],[S.otter,V.otter],[S.granola,V.granola],[S.fellow,V.fellow],[S.top,[0.7,.7,.7,.7]],[S.fathom,V.fathom],[S.fireflies,V.fireflies]];
// l'empreinte de l'outil d'avant, en pointillé, pour comparer
const GH=[[S.granola,'otter','Otter'],[S.fellow,'granola','Granola'],[S.fathom,'fellow','Fellow'],[S.fireflies,'fathom','Fathom']];
const rad=P.add(`<svg width="1080" height="1240" viewBox="0 0 1080 1240" style="overflow:visible">${[1,2,3,4,5].map(r=>`<polygon points="${ang.map((a,i)=>pt(r,i).join(',')).join(' ')}" fill="none" stroke="#E4E2EE" stroke-width="3"/>`).join('')}${ang.map((a,i)=>`<line x1="${CX}" y1="${CY}" x2="${pt(5,i)[0]}" y2="${pt(5,i)[1]}" stroke="#E4E2EE" stroke-width="3"/>`).join('')}<polygon class="g" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="14 10"/><polygon class="f" fill="rgba(217,119,87,.2)" stroke="${ACC}" stroke-width="6" stroke-linejoin="round"/></svg>`,{x:0,y:0,w:1080,a:S.crit,b:tf+.3,de:'o',z:2});
const fp=rad.querySelector('.f'),gp=rad.querySelector('.g');
rad.ex=t=>{let v=VK[0][1];for(const[t0,w]of VK){if(t<t0)break;const u=io(seg(t,t0,t0+.7));v=v.map((x,i)=>mix(x,w[i],u))}fp.setAttribute('points',v.map((x,i)=>pt(Math.max(x,.15),i).join(',')).join(' '));
 const g=t>=S.top&&t<S.fathom?null:GH.filter(([t0])=>t>=t0).at(-1);gp.setAttribute('points',g?V[g[1]].map((x,i)=>pt(x,i).join(',')).join(' '):'');gp.style.opacity=g?seg(t,g[0]+.2,g[0]+.7):0;return{o:1-.75*seg(t,tf-.3,tf+.2)}};
VK.slice(1).forEach(([t])=>son(t+.1,'souffle',.3));
GH.forEach(([t0,,nom],j)=>P.add(`<div style="font:800 34px Inter;color:${INK};text-align:center;letter-spacing:-.02em"><span style="display:inline-block;width:46px;border-top:4px dashed ${INK};vertical-align:middle;margin-right:12px"></span>${nom}</div>`,{x:CX-220,y:CY+RR+62,w:440,a:t0+.4,b:j<GH.length-1?GH[j+1][0]:S.choix,de:'o',z:3}));
const lab=(t,x,y,al='center')=>P.add(`<div style="font:900 34px Inter;color:${INK};letter-spacing:-.02em;text-align:${al}">${t}</div>`,{x,y,w:240,a:S.crit+.2,b:S.choix,de:'o',z:3});
lab('Précision',CX-120,CY-RR-54);lab('Fonctions',CX-120,CY+RR+12);lab('Connexions',CX+RR+12,CY-21,'left');lab('Prix',CX-RR-252,CY-21,'right');
// l'échelle des notes, à gauche
const EY=s=>420+(18-s)*100,Lx=[140,280];
P.add(`<div style="position:relative;height:${EY(12)-EY(18)+60}px"><i style="position:absolute;left:30px;top:20px;bottom:20px;width:4px;border-radius:2px;background:#E4E2EE"></i>${[18,17,16,15,14,13,12].map(s=>`<b style="position:absolute;left:-14px;top:${EY(s)-EY(18)+(s%2?14:10)}px;font:900 ${s%2?28:36}px Inter;color:${s%2?'#B4B2C4':INK};width:34px;text-align:right">${s}</b>`).join('')}</div>`,{x:40,y:EY(18)-30,w:80,a:S.otter-.2,b:tf+.3,de:'g',z:2});
const CR=['Précision','Connexions','Fonctions','Prix'],pl=(i,s)=>[Lx[i],EY(s),.5,1.4];
M.fiche('otter',{a:S.otter,b:S.granola,note:12,crit:CR,vals:[3,4,3,2],plus:'Le pionnier',moins:'Une plainte : son IA entraînée sur tes appels',place:pl(0,12)});
M.fiche('granola',{a:S.granola,b:S.fellow,note:12,crit:CR,vals:[4,2,3,3],fort:0,faible:1,plus:'Pas de robot dans ta visio',moins:'Aucun lien avec ton fichier clients',place:pl(1,12)});
M.fiche('fellow',{a:S.fellow,b:S.top,note:16,crit:CR,vals:[3,4,5,4],fort:2,faible:0,plus:'Ordre du jour et suivi des actions',moins:'Moins précis',place:pl(0,16)});
// le sommet : le radar se replie, 18/20 s'écrit en son cœur, deux places vides en haut de l'échelle
const t18=q('top','18');son(t18,'boum',.5);
Lx.forEach((x,i)=>P.add(`<div style="width:72px;height:72px;border-radius:22px;border:4px dashed ${ACC};display:grid;place-items:center;font:900 40px Inter;color:${ACC}">?</div>`,{x:x-36,y:EY(18)-36,w:72,a:S.top+.3,b:i?S.fireflies+.6:S.fathom+.6,de:'z',z:3}));
P.add(`<div style="text-align:center;padding:40px 0;background:radial-gradient(closest-side,rgba(255,255,255,.95) 60%,rgba(255,255,255,0))"><div class="n" style="font-size:170px;color:${ACC}">18/20</div><p style="font:800 44px Inter;letter-spacing:-.03em;color:${INK};margin-top:4px">pour les deux</p></div>`,{x:CX-300,y:CY-170,w:600,a:t18,b:S.fathom+.1,de:'z',z:4});
M.fiche('fathom',{a:S.fathom,b:S.fireflies,note:18,crit:CR,vals:[5,4,4,5],fort:0,faible:1,plus:'Précis, gratuit sans limite',moins:'Moins de connexions',place:pl(0,18)});
M.fiche('fireflies',{a:S.fireflies,b:S.choix,note:18,crit:CR,vals:[4,5,5,4],fort:1,faible:3,plus:'Remplit ton fichier clients',moins:'Son gratuit est limité',place:pl(1,18)});
M.recap([['fathom','Tu es seul'],['fireflies','Tu vends au téléphone'],['fellow','Réunions d’équipe'],['granola','Pas de robot']],{a:tf-.2});
['grain','tldv','meetgeek','otter'].forEach(k=>M.go(k,S.choix,{o:0,s:.3},0));
const tp=q('choix','préviens');son(tp,'pop',.4);P.add(`<div class="pil" style="background:${INK}">⚠ Préviens avant d’enregistrer</div>`,{x:0,y:1000,w:0,a:tp,b:S.fin,de:'z',z:30,s:'width:max-content;left:480px;translate:-50% 0'});
P.add(`<div style="font:600 30px Inter;color:${GRIS};text-align:center">Notes sur 20 · comparatif Reflex IA, août 2026</div>`,{x:40,y:1185,w:880,a:S.otter,b:S.choix,de:'o',z:1});
P.fin(S,'REFLEXIA',1010);
