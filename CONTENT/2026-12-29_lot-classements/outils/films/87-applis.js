// 87 · tier list S/A/B, v2 : un plan continu. Logos en vrac → colonne → fiche (force, faiblesse) → leur rang → récapitulatif.
P.titres([[0,S.crit,'Ton appli sans coder :|*le classement IA*'],[S.crit,S.base44,'6 outils,|*4 critères*'],[S.base44,S.bolt,'Base44 :|*tout en un*'],[S.bolt,S.v0,'Bolt :|*la démo express*'],[S.v0,S.emergent,'v0 :|*les belles interfaces*'],[S.emergent,S.haut,'Emergent :|*les paiements*'],[S.haut,S.replit,'Tout en haut :|*15 sur 20*'],[S.replit,S.lovable,'Replit :|*en ligne vite*'],[S.lovable,S.choix,'Lovable :|*le plus facile*'],[S.choix,S.fin,'Ton premier produit ?|*Lovable*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['lovable','replit','v0','emergent','bolt','base44'];
const M=scene(P,{outils:O,vrac:[[250,520,-8,1.25],[700,470,6,1.1],[880,760,-5,1],[200,900,7,1.05],[560,820,-4,1.3],[760,1080,8,1.1]],rail:{t:S.crit+.15,y0:400,pas:110}});
// les quatre critères, chacun sur son mot
criteres(P,[['Facile','sans toucher au code',q('crit','facile')],['Puissant','plus qu’une démo',q('crit','puissant')],['Exportable','tu peux partir',q('crit','exportable')],['Prix','prévisible ou pas',q('crit','prix')]],{b:S.base44+.1,y:390,pas:150});
// les trois rangs se dessinent quand on entre dans le classement
const RY={S:345,A:505,B:665},X1=300,X2=490;
[['S',ACC,'#FDF1EB'],['A',INK,'#F4F3F8'],['B',INK,'#F4F3F8']].forEach(([l,c,f],i)=>{const r=P.add(`<div class="c" style="height:146px;display:flex;align-items:center;border-radius:30px;overflow:hidden"><b style="width:130px;align-self:stretch;background:${f};color:${c};display:grid;place-items:center;font:900 96px Inter;letter-spacing:-.05em">${l}</b></div>`,{x:40,y:RY[l],w:880,a:S.base44-.15+(2-i)*.12,b:S.choix+.2,de:'g',z:2});r.ex=t=>({o:1-.65*seg(t,S.choix-.2,S.choix+.2)})});
const nt=(l,txt,a)=>P.add(`<div style="font:900 58px Inter;letter-spacing:-.04em;color:${l=='S'?ACC:INK};text-align:right">${txt}</div>`,{x:690,y:RY[l]+40,w:200,a,b:S.choix,de:'z',z:3});
const CR=['Facile','Puissant','Export','Prix'],ly=l=>RY[l]+52;
// rang B
M.fiche('base44',{a:S.base44,b:S.bolt,note:12,crit:CR,vals:[5,3,2,2],fort:0,faible:2,plus:'Tout au même endroit',moins:'Seule l’interface s’exporte',place:[X1,ly('B')]});
nt('B','12/20',S.bolt-.1);
M.fiche('bolt',{a:S.bolt,b:S.v0,note:12,crit:CR,vals:[4,3,3,2],fort:0,faible:3,plus:'Une démo en quelques minutes',moins:'Il brûle vite tes jetons',place:[X2,ly('B')]});
// rang A
M.fiche('v0',{a:S.v0,b:S.emergent,note:13,crit:CR,vals:[3,4,4,2],fort:1,faible:0,plus:'Les plus belles interfaces',moins:'Moins simple pour débuter',place:[X1,ly('A')]});
nt('A','13/20',S.emergent-.1);
M.fiche('emergent',{a:S.emergent,b:S.haut,note:13,crit:CR,vals:[4,4,3,2],fort:1,plus:'Comptes et paiements intégrés',moins:'Encore peu d’avis',place:[X2,ly('A')]});
// rang S : la note d'abord, les deux places vides, puis les deux outils
const vide=x=>P.add(`<div style="width:104px;height:104px;border-radius:28px;border:4px dashed ${ACC};display:grid;place-items:center;font:900 54px Inter;color:${ACC}">?</div>`,{x:x-52,y:ly('S')-52,w:104,a:S.haut+.2,b:x==X1?S.replit+1.2:S.lovable+1.2,de:'z',z:3});
vide(X1);vide(X2);nt('S','15/20',q('haut','15'));son(q('haut','15'),'boum',.5);
const big=P.add(`<div class="c" style="padding:40px 40px 46px;text-align:center;border-radius:40px"><div class="n" style="font-size:180px;color:${ACC}">15/20</div><p style="font:800 48px Inter;letter-spacing:-.04em;color:${INK}">deux à égalité</p></div>`,{x:150,y:870,w:680,a:q('haut','15'),b:S.replit,de:'z',z:20});
M.fiche('replit',{a:S.replit,b:S.lovable,note:15,crit:CR,vals:[4,4,5,2],fort:2,faible:3,plus:'En ligne vite',moins:'Une facture sans plafond',place:[X1,ly('S')]});
M.fiche('lovable',{a:S.lovable,b:S.choix,note:15,crit:CR,vals:[5,3,4,3],fort:0,faible:3,plus:'Le plus facile',moins:'Les crédits fondent quand tu retouches',place:[X2,ly('S')]});
source(P,S.base44,S.choix,822,'Notes sur 20 · comparatif Reflex IA, octobre 2026');
// fin : chaque logo quitte son rang pour son cas
M.recap([['lovable','Ton premier produit'],['replit','En ligne vite'],['emergent','Des clients qui paient'],['bolt','Montrer une idée']],{a:S.choix+.05,y:380,pas:132});
['v0','base44'].forEach(k=>M.go(k,S.choix,{o:0,s:.4},0));
P.fin(S,'REFLEXIA',960);
