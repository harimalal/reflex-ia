// 90 · course par critère, v3 : logos en vrac → colonne → chaque logo prend la tête de sa ligne ; à chaque critère, les lignes se reclassent ; force et faiblesse en grand sous le classement.
P.titres([[0,S.crit,'Quelle IA d’image ?|*Le gagnant change*'],[S.crit,S.qualite,'9 outils,|*4 critères*'],[S.qualite,S.controle,'Qualité :|*Midjourney*'],[S.controle,S.poly,'Contrôle :|*Leonardo*'],[S.poly,S.prix,'Variété :|*Canva, Firefly…*'],[S.prix,S.total,'Prix :|*Midjourney chute*'],[S.total,S.cas,'Au total :|*Leonardo*'],[S.cas,S.fin,'Ton besoin|*choisit l’IA*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const D={leonardo:[4,5,4,4],firefly:[4,4,5,3],midjourney:[5,4,4,2],recraft:[4,4,4,3],ideogram:[4,4,3,4],freepik:[4,3,5,3],canva:[2,2,5,5],nightcafe:[3,2,3,5],playground:[3,3,3,2]};
const O=Object.keys(D),tot=k=>D[k].reduce((a,b)=>a+b,0);
const M=scene(P,{outils:O,vrac:[[250,480,-7,1.2],[650,450,6,1.15],[870,680,-4,1.05],[190,760,7,1],[520,720,-5,1.25],[790,940,6,1],[300,1000,-6,1.05],[560,1020,5,.95],[820,1110,-4,.85]],rail:{t:S.hook+1.5,y0:400,pas:84,s:.46}});
// phases : [début, critère (0-3, 4 = total), outils mis en avant]
const PH=[[S.crit+.3,4,[]],[S.qualite,0,['midjourney']],[S.controle,1,['leonardo']],[S.poly,2,['canva','firefly','freepik']],[S.prix,3,['canva','nightcafe']],[S.total,4,['leonardo']]];
const ordre=c=>[...O].sort((a,b)=>(c<4?D[b][c]-D[a][c]:0)||tot(b)-tot(a)||O.indexOf(a)-O.indexOf(b));
const Y0=450,PAS=70,fin=q('cas','Ideogram')-.3;
// onglets des critères
const TB=['Qualité','Contrôle','Variété','Prix','Total'];
const tabs=P.add(`<div style="display:flex;gap:10px">${TB.map(l=>`<b class="tb" style="flex:1;text-align:center;padding:16px 0;border-radius:22px;font:800 34px Inter;letter-spacing:-.02em;background:#fff;color:${GRIS};border:2px solid #ECE9F8">${l}</b>`).join('')}</div>`,{x:40,y:350,w:860,a:S.crit+.2,b:fin+.1,de:'y',z:5});
const tbs=[...tabs.querySelectorAll('.tb')];tabs.ex=t=>{const p=PH.filter(p=>t>=p[0]).at(-1),c=t<S.qualite?-1:p?.[1];tbs.forEach((e,i)=>{const on=i===c;e.style.background=on?INK:'#fff';e.style.color=on?'#fff':GRIS});return{}};
// lignes : nom + barre + note ; la ligne et son logo glissent ensemble quand le classement change
O.forEach((k,i)=>{
 const ys=PH.map(([t,c])=>[t,Y0+ordre(c).indexOf(k)*PAS]);
 const row=P.add(`<div class="c" style="height:${PAS-10}px;display:flex;align-items:center;padding:0 24px 0 104px;border-radius:24px"><b class="nm" style="width:250px;font:800 38px Inter;letter-spacing:-.035em">${OUTILS[k][0]}</b><div style="flex:1;height:20px;border-radius:10px;background:${CLAIR};overflow:hidden"><i class="br" style="display:block;height:100%;width:0;border-radius:10px"></i></div><b class="vl" style="width:120px;text-align:right;font:900 38px Inter;letter-spacing:-.03em"></b></div>`,{x:40,y:0,w:860,a:S.crit+.3+i*.06,b:fin+.1,de:'o',z:6});
 const br=row.querySelector('.br'),vl=row.querySelector('.vl'),nm=row.querySelector('.nm');
 row.ex=t=>{let y=ys[0][1],w=0,c=4,hi=false;for(let j=0;j<PH.length;j++){const [t0,cc,H]=PH[j];if(t<t0)break;const u=cl((t-t0)/.8);const e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;y=mix(y,ys[j][1],e);const v=cc<4?D[k][cc]/5:tot(k)/20;w=mix(w,v,e);c=cc;hi=H.includes(k)}
  const v=c<4?D[k][c]:tot(k);br.style.width=(w*100).toFixed(1)+'%';br.style.background=hi?ACC:'#C4C2D2';vl.textContent=t<S.crit+.9?'':c<4?v+'/5':v+'/20';vl.style.color=hi?ACC:INK;nm.style.color=hi?ACC:INK;
  const f=k=='midjourney'&&t>S.prix&&t<S.total;return{y:y,s:hi?1.02:1,o:f?1:t>S.qualite&&!hi&&PH.filter(p=>t>=p[0]).at(-1)[2].length?.5:1}};
 // le logo suit sa ligne (glissé droit, sans courbe)
 ys.forEach(([t,y],j)=>M.go(k,j?t:S.crit+.3+i*.06,{x:92,y:y+(PAS-10)/2,s:.42,l:0,d:j?.8:.9,...(j?{arc:0}:{})},0));});
PH.slice(1).forEach(([t])=>{son(t,'souffle',.4);son(t+.75,'tac',.4)});
// force et faiblesse, en grand sous le classement
const L1=(sig,txt,plein)=>`<div style="display:flex;gap:20px;align-items:center;height:50px"><b style="flex:none;width:48px;height:48px;border-radius:50%;${plein?`background:${ACC};color:#fff;`:`border:4px solid ${INK};color:${INK};`}display:grid;place-items:center;font:900 34px/1 Inter">${sig}</b><span style="font:800 40px Inter;letter-spacing:-.035em;color:${INK}">${txt}</span></div>`;
const bulle=(a,b,plus,moins)=>{son(a+.5,'pop',.3);return P.add(`<div class="c" style="padding:16px 28px;border-radius:32px;display:flex;flex-direction:column;gap:12px">${L1('+',plus,1)}${moins?L1('−',moins,0):''}</div>`,{x:40,y:1090,w:860,a:a+.4,b,de:'y',z:8})};
bulle(S.qualite,S.controle,'Midjourney : la plus belle image','Pas d’essai gratuit');
bulle(S.controle,S.poly,'Leonardo apprend ton style','Rendu sous Midjourney : 4/5');
bulle(S.poly,S.prix,'Canva, Firefly, Freepik : 5/5','Canva : qualité 2/5');
bulle(S.prix,S.total,'Canva, NightCafe : les moins chers','Midjourney : 2/5');
bulle(S.total,fin,'Leonardo : le plus complet, 17/20');
// fin : chaque ligne arrive sur le mot dit
M.recap([['ideogram','Du texte dans l’image',q('cas','Ideogram')-.2],['firefly','Une pub, sans souci de droits',q('cas','Firefly')-.2],['leonardo','Le plus complet',S.fin-1.2],['midjourney','La plus belle image',S.fin-.9]],{a:S.cas+.05,fort:-1});
['recraft','freepik','canva','nightcafe','playground'].forEach(k=>M.go(k,fin-.2,{o:0,s:.3},0));
P.add(`<div style="font:600 30px Inter;color:${GRIS}">Notes · comparatif Reflex IA, août 2026</div>`,{x:60,y:985,w:860,a:fin+.8,b:99,de:'o'});
P.fin(S,'REFLEXIA',1040);
