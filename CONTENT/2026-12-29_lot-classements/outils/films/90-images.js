P.titres([[0,S.qualite,'Quelle IA d’image ?|*Change de critère*'],[S.qualite,S.controle,'Critère :|*la qualité*'],[S.controle,S.poly,'Critère :|*le contrôle*'],[S.poly,S.prix,'Critère :|*la variété*'],[S.prix,S.total,'Critère :|*le prix*'],[S.total,S.texte,'Au total|*17 sur 20*'],[S.texte,S.droits,'Besoin précis ?|*Autre champion*'],[S.droits,S.fin,'Pour une pub :|*les droits*'],[S.fin,99,'Commente|*REFLEXIA*']]);
// [clé, qualité, contrôle, variété, prix, total /20]
const D=[['canva',2,2,5,5,14],['firefly',4,4,5,3,16],['freepik',4,3,5,3,15],['ideogram',4,4,3,4,15],['leonardo',4,5,4,4,17],['midjourney',5,4,4,2,15],['nightcafe',3,2,3,5,13],['playground',3,3,3,2,11],['recraft',4,4,4,3,15]];
const ordre=c=>[...D].sort((a,b)=>b[c]-a[c]||b[5]-a[5]).map(d=>d[0]);
// états : [début, colonne, noms allumés]
const E=[[0,0,[]],[S.qualite,1,['midjourney']],[S.controle,2,['leonardo']],[S.poly,3,['canva','firefly','freepik']],[S.prix,4,['canva','nightcafe','midjourney']],[S.total,5,['leonardo']],[S.texte,5,['ideogram','recraft']],[S.droits,5,['firefly']]];
const H=76,Y0=388;
const lig=D.map(([k],i)=>P.add(`<div class="c" style="height:68px;display:flex;align-items:center;gap:18px;padding:0 20px;border-radius:22px">${logo(k,52)}<b style="width:244px;font:800 36px Inter;letter-spacing:-.04em">${OUTILS[k][0]}</b><div style="flex:1;height:36px;border-radius:12px;background:#F1EFF9;overflow:hidden"><i style="display:block;height:100%;width:0;border-radius:12px"></i></div><b class="v" style="width:100px;text-align:right;font:900 36px Inter"></b></div>`,{x:40,y:Y0,w:1000,a:-1,de:'o',z:5}));
const rang=(j,k)=>j<=0?D.findIndex(d=>d[0]==k):ordre(E[j][1]).indexOf(k);
lig.forEach((e,i)=>{const k=D[i][0],d=D[i],bar=e.querySelector('i'),val=e.querySelector('.v'),box=e.firstChild;
 e.ex=t=>{let j=0;while(j<E.length-1&&t>=E[j+1][0])j++;const u=j?io(seg(t,E[j][0],E[j][0]+.7)):1,c=E[j][1],cp=j?E[j-1][1]:0;
  const frac=(c,t)=>c==0?.25+.6*Math.abs(Math.sin(t*2.2+i*1.3)):c==5?d[5]/20:d[c]/5;
  const w=mix(frac(cp,t),frac(c,t),u),lit=E[j][2].includes(k),col=lit?OUTILS[k][1]:'#B9B6CE';
  bar.style.width=(100*w)+'%';bar.style.background=c==0?OUTILS[k][1]:col;val.textContent=c==0?'?':c==5?d[5]+'/20':d[c]+'/5';
  box.style.border=`${lit?6:2}px solid ${lit?OUTILS[k][1]:'#ECE9F8'}`;
  return{y:mix(rang(j-1,k),rang(j,k),u)*H,s:lit?1.025:1}}});
E.slice(1).forEach(([a])=>{son(a,'souffle',.45);son(a+.7,'tac',.4)});
const mini=(t,a,b,c)=>{son(a+.5,'pop',.4);P.add(`<div class="c" style="padding:22px 30px;border-width:5px;border-color:${c};font:800 40px/1.2 Inter;letter-spacing:-.035em;text-align:center">${t}</div>`,{x:40,y:1080,w:1000,a,b,de:'y',z:20})};
mini('4 critères : un classement différent à chaque fois',.9,S.qualite,N);
mini('Midjourney : <span style="color:'+V+'">pour</span> les images artistiques',S.qualite,S.controle,'#2D2D2D');
mini('Leonardo : entraîner ton propre style',S.controle,S.poly,'#6C3CE9');
mini('Posts, produits et modèles prêts à remplir',S.poly,S.prix,'#00C4CC');
mini('NightCafe : des crédits gratuits chaque jour',S.prix,S.total,'#F97316');
mini('Leonardo : le plus polyvalent du comparatif',S.total,S.texte,'#6C3CE9');
mini('Ideogram : affiches avec texte lisible<br>Recraft : logos et icônes vectoriels',S.texte,S.droits,V);
mini('Firefly : entraîné sur des contenus sous licence',S.droits,S.fin,'#FA0F00');
source(P,S.qualite,S.fin,1238,'Notes sur 5 puis sur 20 : notre comparatif, août 2026');P.fin(S,'REFLEXIA',1090);
