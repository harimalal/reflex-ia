P.titres([[0,S.axes,'Automatiser|*avec quelle IA ?*'],[S.axes,S.code,'La carte|*simple / puissant*'],[S.code,S.n8n,'Très puissant|*mais il faut coder*'],[S.n8n,S.zapier,'Le contrôle|*n8n, Flowise*'],[S.zapier,S.make,'Le plus simple|*Zapier*'],[S.make,S.dify,'Sans code|*et équilibré*'],[S.dify,S.choix,'Le mieux noté|*19 sur 20*'],[S.choix,S.fin,'Ton cas|*en 1 ligne*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const X=s=>190+(s-1)*180,Y=p=>480+(5-p)*225;
P.add(`<div style="position:relative;width:1000px;height:680px">
<div style="position:absolute;left:600px;top:20px;width:400px;height:470px;border-radius:40px;background:rgba(14,159,110,.12);border:4px dashed #0E9F6E"></div>
<b style="position:absolute;left:560px;top:440px;width:420px;text-align:right;font:900 30px Inter;color:#0E9F6E">SIMPLE ET PUISSANT</b>
<div style="position:absolute;left:40px;top:0;width:8px;height:660px;background:#0F1020;border-radius:8px"></div><div style="position:absolute;left:40px;top:652px;width:960px;height:8px;background:#0F1020;border-radius:8px"></div>
<b style="position:absolute;left:700px;top:668px;font:900 32px Inter">PLUS SIMPLE →</b><b style="position:absolute;left:-118px;top:150px;transform:rotate(-90deg);font:900 32px Inter;white-space:nowrap">PLUS PUISSANT →</b></div>`,{x:20,y:340,w:1000,a:S.axes-.1,de:'o'});
const pt=(k,x,y,a,i)=>{const e=P.add(tuile(k,86,25),{x:x-63,y:y-62,w:126,a,z:10});jete(e,a,540-x,1150-y,i)};
// hook : les onze en vrac ; puis chacun prend sa place
const P0=[['langgraph',X(1),Y(5)-55],['msaf',X(1),Y(5)+75],['crewai',X(2),Y(5)],['n8n',X(3),Y(5)-55],['flowise',X(3),Y(5)+75],['dify',X(4),Y(5)],['zapier',X(5)+10,Y(4)],['make',X(4)-45,Y(4)],['gumloop',X(4)+75,Y(4)],['relevance',X(3)-20,Y(4)],['lindy',X(5),Y(3)]];
P0.forEach(([k],i)=>{const e=P.add(tuile(k,104,27),{x:80+(i%4)*250+(i>7?125:0),y:400+Math.floor(i/4)*200,w:150,a:-1,b:S.axes,de:'z'});e.ex=t=>({x:12*Math.sin(t*2.4+i),y:14*Math.cos(t*2+i*3),r:8*Math.sin(t*1.6+i)})});
const at={langgraph:q('code','LangGraph'),msaf:S.code+.2,crewai:q('code','CrewAI'),n8n:S.n8n+.1,flowise:q('n8n','Flowise'),zapier:S.zapier+.1,make:S.make+.1,gumloop:q('make','Gumloop'),relevance:S.code-.4,lindy:S.code-.2,dify:S.dify+.5};
P0.forEach(([k,x,y],i)=>pt(k,x,y,at[k],i));
pil(P,'11 plateformes, 4 critères',{y:1080,a:S.axes+.2,b:S.code},N);
const mini=(k,faire,qui,a,b,c)=>{son(a,'souffle',.35);P.add(`<div class="c" style="padding:18px 28px;border-width:5px;border-color:${c||OUTILS[k][1]}"><p style="font:700 38px/1.28 Inter;letter-spacing:-.03em"><b style="color:${V}">TU PEUX</b> ${faire}</p><p style="font:700 38px/1.28 Inter;letter-spacing:-.03em;margin-top:8px"><b style="color:${G}">POUR QUI</b> ${qui}</p></div>`,{x:40,y:1062,w:1000,a,b,de:'y',z:20})};
mini('crewai','créer une équipe d’agents avec des rôles','un développeur Python',S.code,S.n8n);
mini('n8n','un robot qui répond avec tes documents','à l’aise avec la technique, hébergeable chez toi',S.n8n,S.zapier);
mini('zapier','relier tes applis sans code','débutant · piège : payé à la tâche',S.zapier,S.make);
mini('make','trier tes contacts, envoyer alertes et rapports','sans code, petit budget',S.make,S.dify);
mini('dify','des agents + ta base de documents','gratuit si tu l’héberges toi-même',S.dify,S.choix,'#155EEF');
pile(P,[['SANS CODE','Commence par <b>Make</b>',S.choix,G],['CHEZ TOI','<b>Dify</b> ou <b>n8n</b>',q('choix','garder'),V]],{y:1060,h:80,pas:90,b:S.fin});
source(P,S.axes,S.fin,1236);P.fin(S,'REFLEXIA',1075);
