// 90 · course par critère, v2 : logos en vrac → colonne → chaque logo prend la tête de sa ligne ; à chaque critère, les lignes se reclassent.
P.titres([[0,S.crit,'Quelle IA d’image ?|*Ça dépend*'],[S.crit,S.qualite,'9 outils,|*4 critères*'],[S.qualite,S.controle,'Qualité :|*Midjourney*'],[S.controle,S.poly,'Contrôle :|*Leonardo*'],[S.poly,S.prix,'Variété :|*Canva, Firefly…*'],[S.prix,S.total,'Prix :|*Midjourney chute*'],[S.total,S.cas,'Au total :|*Leonardo*'],[S.cas,S.fin,'Ton besoin|*choisit l’IA*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const D={leonardo:[4,5,4,4],firefly:[4,4,5,3],midjourney:[5,4,4,2],recraft:[4,4,4,3],ideogram:[4,4,3,4],freepik:[4,3,5,3],canva:[2,2,5,5],nightcafe:[3,2,3,5],playground:[3,3,3,2]};
const O=Object.keys(D),tot=k=>D[k].reduce((a,b)=>a+b,0);
const M=scene(P,{outils:O,vrac:[[250,480,-7,1.2],[650,450,6,1.15],[880,690,-4,1.05],[190,770,7,1],[520,720,-5,1.3],[790,960,6,1],[300,1050,-6,1.1],[580,1080,5,.95],[870,1190,-4,.9]],rail:{t:S.hook+1.5,y0:380,pas:82,s:.5}});
// phases : [début, critère (0-3, 4 = total), outils mis en avant]
const PH=[[S.crit+.3,4,[]],[S.qualite,0,['midjourney']],[S.controle,1,['leonardo']],[S.poly,2,['canva','firefly','freepik']],[S.prix,3,['canva','nightcafe']],[S.total,4,['leonardo']]];
const ordre=c=>[...O].sort((a,b)=>(c<4?D[b][c]-D[a][c]:0)||tot(b)-tot(a)||O.indexOf(a)-O.indexOf(b));
const Y0=448,PAS=74,fin=S.cas;
// onglets des critères
const TB=['Qualité','Contrôle','Variété','Prix','Total'];
const tabs=P.add(`<div style="display:flex;gap:10px">${TB.map(l=>`<b class="tb" style="flex:1;text-align:center;padding:16px 0;border-radius:20px;font:800 32px Inter;letter-spacing:-.02em;background:#fff;color:${GRIS};border:2px solid #ECE9F8">${l}</b>`).join('')}</div>`,{x:40,y:350,w:880,a:S.crit+.2,b:fin+.1,de:'y',z:5});
const tbs=[...tabs.querySelectorAll('.tb')];tabs.ex=t=>{const p=PH.filter(p=>t>=p[0]).at(-1),c=t<S.qualite?-1:p?.[1];tbs.forEach((e,i)=>{const on=i===c;e.style.background=on?INK:'#fff';e.style.color=on?'#fff':GRIS});return{}};
// lignes : nom + barre + note ; la ligne et son logo glissent ensemble quand le classement change
O.forEach((k,i)=>{
 const ys=PH.map(([t,c])=>[t,Y0+ordre(c).indexOf(k)*PAS]);
 const row=P.add(`<div class="c" style="height:${PAS-10}px;display:flex;align-items:center;padding:0 22px 0 112px;border-radius:24px"><b class="nm" style="width:240px;font:800 36px Inter;letter-spacing:-.035em">${OUTILS[k][0]}</b><div style="flex:1;height:22px;border-radius:11px;background:${CLAIR};overflow:hidden"><i class="br" style="display:block;height:100%;width:0;border-radius:11px"></i></div><b class="vl" style="width:118px;text-align:right;font:900 36px Inter;letter-spacing:-.03em"></b></div>`,{x:40,y:0,w:880,a:S.crit+.3+i*.06,b:fin+.1,de:'o',z:6});
 const br=row.querySelector('.br'),vl=row.querySelector('.vl'),nm=row.querySelector('.nm');
 row.ex=t=>{let y=ys[0][1],w=0,c=4,hi=false;for(let j=0;j<PH.length;j++){const [t0,cc,H]=PH[j];if(t<t0)break;const u=io(seg(t,t0,t0+.8));y=mix(y,ys[j][1],u);const v=cc<4?D[k][cc]/5:tot(k)/20;w=mix(w,v,u);c=cc;hi=H.includes(k)}
  const v=c<4?D[k][c]:tot(k);br.style.width=(w*100).toFixed(1)+'%';br.style.background=hi?ACC:'#BDBBCC';vl.textContent=t<S.crit+.9?'':c<4?v+'/5':v+'/20';vl.style.color=hi?ACC:INK;nm.style.color=hi?ACC:INK;
  const f=k=='midjourney'&&t>S.prix&&t<S.total;return{y:y,s:hi?1.015:1,o:f?1:t>S.qualite&&!hi&&PH.filter(p=>t>=p[0]).at(-1)[2].length?.55:1}};
 // le logo suit sa ligne
 ys.forEach(([t,y],j)=>M.go(k,j?t:S.crit+.3+i*.06,{x:96,y:y+(PAS-10)/2,s:.46,l:0,d:j?.8:.85},0));});
PH.slice(1).forEach(([t])=>{son(t,'souffle',.4);son(t+.75,'tac',.4)});
// la bulle d'explication, sous le classement : une force, une faiblesse
const bulle=(a,b,plus,moins)=>{son(a+.3,'pop',.3);return P.add(`<div class="c" style="height:92px;display:flex;align-items:center;gap:16px;padding:0 26px;border-radius:30px"><b style="flex:none;width:46px;height:46px;border-radius:50%;background:${ACC};color:#fff;display:grid;place-items:center;font:900 32px/1 Inter">+</b><span style="font:700 34px Inter;letter-spacing:-.03em;${moins?'flex:1':''}">${plus}</span>${moins?`<b style="flex:none;width:46px;height:46px;border-radius:50%;border:4px solid ${INK};display:grid;place-items:center;font:900 32px/1 Inter">−</b><span style="font:700 34px Inter;letter-spacing:-.03em">${moins}</span>`:''}</div>`,{x:40,y:1128,w:880,a:a+.2,b,de:'y',z:8})};
bulle(S.qualite,S.controle,'La plus belle image','Pas d’essai gratuit');
bulle(S.controle,S.poly,'Leonardo apprend ton propre style');
bulle(S.poly,S.prix,'Les plus variés','Canva : qualité 2/5');
bulle(S.prix,S.total,'Les moins chers','Midjourney : 2/5');
bulle(S.total,S.cas,'Leonardo : le plus complet, 17/20');
M.recap([['ideogram','Du texte dans l’image'],['firefly','Une pub, sans souci de droits'],['leonardo','Le plus complet'],['midjourney','La plus belle image']],{a:S.cas+.05,y:380,pas:132,fort:-1});
['recraft','freepik','canva','nightcafe','playground'].forEach(k=>M.go(k,S.cas,{o:0,s:.3},0));
P.add(`<div style="font:600 30px Inter;color:${GRIS}">Notes · comparatif Reflex IA, août 2026</div>`,{x:60,y:922,w:860,a:S.cas+1,b:99,de:'o'});
P.fin(S,'REFLEXIA',990);
