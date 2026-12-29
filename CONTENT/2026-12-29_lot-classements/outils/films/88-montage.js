// 88 · podium, v2 : les logos en vrac → colonne → la colonne devient le banc « hors podium » ; le podium se retourne : deux premiers.
P.titres([[0,S.crit,'Monter tes vidéos :|*quelle IA ?*'],[S.crit,S.reste,'8 outils,|*4 critères*'],[S.reste,S.trois,'Hors podium :|*Runway en tête*'],[S.trois,S.deux,'3e :|*Descript*'],[S.deux,S.capcut,'Surprise :|*deux premiers*'],[S.capcut,S.heygen,'CapCut :|*le gratuit*'],[S.heygen,S.choix,'HeyGen :|*les avatars*'],[S.choix,S.fin,'Seul sur les réseaux ?|*CapCut*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const O=['runway','synthesia','invideo','pictory','lumen5','heygen','capcut','descript'];
const M=scene(P,{outils:O,vrac:[[230,470,-7,1.2],[640,430,6,1.25],[860,700,-4,1],[180,760,8,1.05],[520,700,-5,1],[760,980,6,1.1],[300,1060,-6,1],[560,1120,5,.95]],rail:{t:S.crit+.1,y0:420,pas:98}});
criteres(P,[['Rendu','la qualité de l’image',q('crit','rendu')],['IA','avatars, voix, génération',q('crit','IA')],['Montage','couper, sous-titrer',q('crit','montage')],['Prix','ce que tu paies',q('crit','prix')]],{b:S.reste+.1,y:390});
const CR=['Rendu','IA','Montage','Prix'];
// le banc : les 5 hors podium restent dans la colonne, leur note apparaît dessous
const banc=P.add(`<div style="font:800 26px Inter;color:${GRIS};text-align:center;letter-spacing:.02em">HORS<br>PODIUM</div>`,{x:940,y:328,w:120,a:S.reste+.3,b:S.choix,de:'o'});
[['runway','14'],['synthesia','13'],['invideo','12'],['pictory','12'],['lumen5','7']].forEach(([k,n],j)=>{const i=O.indexOf(k),t=k=='runway'?S.trois-.4:S.reste+.6+j*.35;P.add(`<div style="font:900 30px Inter;color:${k=='lumen5'?GRIS:INK};text-align:center">${n}/20</div>`,{x:940,y:M.railY(i)+34,w:120,a:t,b:S.choix,de:'o',z:41});if(k!='runway')son(t,'tac',.3)});
// le podium : 2e, 1er, 3e ; la marche de gauche monte quand on découvre l'égalité
const BAS=810,H0={g:200,c:310,d:140},td=q('deux','2');
const marche=(id,x,h0,h1)=>{const e=P.add(`<div style="height:100%;border-radius:26px 26px 8px 8px;background:#fff;border:2px solid #ECE9F8;box-shadow:0 30px 60px -20px rgba(50,40,110,.25);display:grid;place-items:start center;padding-top:22px"><b class="num" style="font:900 96px Inter;letter-spacing:-.05em;color:${GRIS}">?</b></div>`,{x,y:BAS-h0,w:240,ht:h0,a:S.reste-.15,b:S.choix+.2,de:'y',z:2});const nb=e.querySelector('.num');
 e.ex=t=>{const u=h1?out(seg(t,td,td+.7)):0,h=mix(h0,h1||h0,u);e.style.height=h+'px';e.style.top=(BAS-h)+'px';nb.textContent=t<(id=='d'?S.trois+.6:td+.4)?'?':id=='d'?'3':'1';nb.style.color=nb.textContent=='?'?GRIS:id=='d'?INK:ACC;return{o:1-.7*seg(t,S.choix-.2,S.choix+.2)}};return e};
marche('g',140,H0.g,H0.c);marche('c',390,H0.c);marche('d',640,H0.d);son(td+.1,'boum',.5);son(td+.5,'clochette',.4);
const top=x=>BAS-H0.c-84,XG=260,XC=510,XD=760;
// Runway : le meilleur hors podium, sa fiche puis retour au banc
M.fiche('runway',{a:S.reste+.1,b:S.trois,note:14,crit:CR,vals:[5,4,2,3],fort:0,faible:3,plus:'Un rendu de cinéma',moins:'Des essais ratés qui coûtent'});
M.fiche('descript',{a:S.trois,b:S.deux,note:15,crit:CR,vals:[4,3,5,3],fort:2,faible:1,plus:'Tu montes en effaçant du texte',moins:'Son IA est moins forte',place:[XD,BAS-H0.d-84]});
const big=P.add(`<div class="c" style="padding:40px 40px 46px;text-align:center;border-radius:40px"><div class="n" style="font-size:180px;color:${ACC}">16/20</div><p style="font:800 48px Inter;letter-spacing:-.04em;color:${INK}">deux premiers à égalité</p></div>`,{x:130,y:870,w:720,a:td+.3,b:S.capcut,de:'z',z:20});
M.fiche('capcut',{a:S.capcut,b:S.heygen,note:16,crit:CR,vals:[4,3,5,4],fort:3,faible:1,plus:'Gratuit et plein de modèles',moins:'Moins d’IA que HeyGen',place:[XG,top()]});
M.fiche('heygen',{a:S.heygen,b:S.choix,note:16,crit:CR,vals:[5,5,3,3],fort:1,faible:2,plus:'Avatars doublés en plusieurs langues',moins:'Le montage est limité',place:[XC,top()]});
source(P,S.reste,S.choix,828,'Notes sur 20 · comparatif Reflex IA, août 2026');
M.recap([['capcut','Seul sur les réseaux'],['heygen','Plusieurs langues'],['descript','Podcast, vidéo longue'],['runway','Plans de cinéma']],{a:S.choix+.05,y:380,pas:132});
['synthesia','invideo','pictory','lumen5'].forEach(k=>M.go(k,S.choix,{o:0,s:.3},0));
P.fin(S,'REFLEXIA',960);
