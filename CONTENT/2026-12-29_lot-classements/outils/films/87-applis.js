// 87 · tier list S/A/B, v3 : un plan continu. Logos en vrac → colonne → fiche par-dessus la tier list (qui recule dans un flou) → leur rang → récapitulatif.
P.titres([[0,S.crit,'Ton appli sans coder :|*le classement IA*'],[S.crit,S.base44,'6 outils,|*4 critères*'],[S.base44,S.bolt,'Base44 :|*tout en un*'],[S.bolt,S.v0,'Bolt :|*la démo express*'],[S.v0,S.emergent,'v0 :|*les belles interfaces*'],[S.emergent,S.haut,'Emergent :|*les paiements*'],[S.haut,S.replit,'Tout en haut :|*15 sur 20*'],[S.replit,S.lovable,'Replit :|*en ligne vite*'],[S.lovable,S.choix,'Lovable :|*le plus facile*'],[S.choix,S.fin,'Ton premier produit ?|*Lovable*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['lovable','replit','v0','emergent','bolt','base44'];
const M=scene(P,{outils:O,vrac:[[250,520,-8,1.25],[700,470,6,1.1],[820,760,-5,1],[200,880,7,1.05],[540,800,-4,1.3],[700,1060,8,1.1]],rail:{t:S.crit+.15,y0:430,pas:118}});
// les quatre critères, chacun sur son mot
criteres(P,[['Facile','sans toucher au code',q('crit','facile')],['Puissant','plus qu’une démo',q('crit','puissant')],['Exportable','tu peux partir',q('crit','exportable')],['Prix','prévisible ou pas',q('crit','prix')]],{b:S.base44+.1,y:400});
// les trois rangs : grands, blancs, une seule lettre en couleur
const RY={S:390,A:640,B:890},RH=210,X1=360,X2=590,ly=l=>RY[l]+80;
['S','A','B'].forEach((l,i)=>{const r=P.add(`<div class="c" style="height:${RH}px;display:flex;align-items:center;border-radius:40px;overflow:hidden"><b style="width:150px;align-self:stretch;border-right:2px solid #EEEDF3;color:${l=='S'?ACC:INK};display:grid;place-items:center;font:900 124px Inter;letter-spacing:-.05em">${l}</b></div>`,{x:40,y:RY[l],w:860,a:S.base44-.15+(2-i)*.12,b:S.choix+.2,de:'g',z:2});r.ex=t=>({o:1-.7*seg(t,S.choix-.2,S.choix+.2)})});
const nt=(l,txt,a)=>P.add(`<div style="font:900 64px Inter;letter-spacing:-.04em;color:${l=='S'?ACC:INK};text-align:right">${txt}</div>`,{x:670,y:RY[l]+68,w:200,a,b:S.choix,de:'z',z:3});
const CR=['Facile','Puissant','Exportable','Prix'],pl=(x,l)=>[x,ly(l),.88];
// rang B (la première fiche attend que la tier list soit dessinée)
M.fiche('base44',{a:S.base44,dl:.7,b:S.bolt,note:12,crit:CR,vals:[5,3,2,2],fort:0,faible:2,plus:'Tout au même endroit',moins:'Seule l’interface s’exporte',place:pl(X1,'B')});
nt('B','12/20',S.bolt-.1);
M.fiche('bolt',{a:S.bolt,b:S.v0,note:12,crit:CR,vals:[4,3,3,2],fort:0,faible:3,plus:'Une démo en quelques minutes',moins:'Il brûle vite tes jetons',place:pl(X2,'B')});
// rang A
M.fiche('v0',{a:S.v0,b:S.emergent,note:13,crit:CR,vals:[3,4,4,2],fort:1,faible:0,plus:'Les plus belles interfaces',moins:'Moins simple pour débuter',place:pl(X1,'A')});
nt('A','13/20',S.emergent-.1);
M.fiche('emergent',{a:S.emergent,b:S.haut,note:13,crit:CR,vals:[4,4,3,2],fort:1,plus:'Comptes et paiements intégrés',moins:'Encore peu d’avis',place:pl(X2,'A')});
// rang S : deux places vides, la note, puis les deux outils
const vide=x=>P.add(`<div style="width:110px;height:110px;border-radius:30px;border:4px dashed ${ACC};display:grid;place-items:center;font:900 56px Inter;color:${ACC}">?</div>`,{x:x-55,y:ly('S')-55,w:110,a:S.haut+.2,b:x==X1?S.replit+1.2:S.lovable+1.2,de:'z',z:3});
vide(X1);vide(X2);nt('S','15/20',q('haut','15'));
grande(P,M,{a:q('haut','15'),b:S.replit+.05,txt:'15/20',sous:'deux à égalité'});
M.fiche('replit',{a:S.replit,b:S.lovable,note:15,crit:CR,vals:[4,4,5,2],fort:2,faible:3,plus:'En ligne vite',moins:'Une facture sans plafond',place:pl(X1,'S')});
M.fiche('lovable',{a:S.lovable,b:S.choix,note:15,crit:CR,vals:[5,3,4,3],fort:0,faible:3,plus:'Le plus facile',moins:'Les crédits fondent quand tu retouches',place:pl(X2,'S')});
source(P,S.base44+.4,S.choix,1128,'Notes sur 20 · comparatif Reflex IA, octobre 2026');
// fin : chaque logo quitte son rang pour son cas
M.recap([['lovable','Ton premier produit'],['replit','En ligne vite'],['emergent','Des clients qui paient'],['bolt','Montrer une idée']],{a:S.choix+.05});
['v0','base44'].forEach(k=>M.go(k,S.choix,{o:0,s:.4},0));
P.fin(S,'REFLEXIA',1010);
