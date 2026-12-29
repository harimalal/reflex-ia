P.titres([[0,S.crit,'Tes notes d’appel :|*laisse l’IA faire*'],[S.crit,S.fathom,'4 branches|*plus grand = mieux*'],[S.fathom,S.fireflies,'Seul ?|*Fathom*'],[S.fireflies,S.fellow,'Des ventes ?|*Fireflies*'],[S.fellow,S.granola,'Des réunions ?|*Fellow*'],[S.granola,S.otter,'Sans robot|*Granola*'],[S.otter,S.top,'Attention|*Otter*'],[S.top,S.piege,'En tête|*18 sur 20*'],[S.piege,S.fin,'Avant d’enregistrer|*préviens*'],[S.fin,99,'Commente|*REFLEXIA*']]);
const C=[540,590],RR=185,AX=[[0,-1],[1,0],[0,1],[-1,0]];
const pts=v=>v.map((n,i)=>`${C[0]+AX[i][0]*RR*n/5},${C[1]+AX[i][1]*RR*n/5}`).join(' ');
const D={fathom:[5,4,4,5],fireflies:[4,5,5,4],fellow:[3,4,5,4],granola:[4,2,3,3],otter:[3,4,3,2],grain:[4,4,4,3],tldv:[4,4,4,3],meetgeek:[3,4,3,4]};
const svg=P.add(`<svg width="1080" height="560" viewBox="0 320 1080 560" style="display:block">
${[1,2,3,4,5].map(n=>`<polygon points="${pts([n,n,n,n])}" fill="${n==5?'#fff':'none'}" stroke="#D8D5EA" stroke-width="3"/>`).join('')}
<path d="M${C[0]} ${C[1]-RR}V${C[1]+RR}M${C[0]-RR} ${C[1]}H${C[0]+RR}" stroke="#D8D5EA" stroke-width="3"/>
<polygon class="f2" fill="none" stroke-width="7" stroke-dasharray="16 10"/><polygon class="f" stroke-width="9" stroke-linejoin="round" fill-opacity=".32"/>
<g font-family="Inter" font-weight="900" font-size="38" fill="#0F1020"><text x="540" y="368" text-anchor="middle">PRÉCISION</text><text x="760" y="604">CONNEXIONS</text><text x="540" y="838" text-anchor="middle">FONCTIONS</text><text x="320" y="604" text-anchor="end">PRIX</text></g></svg>`,{x:0,y:320,w:1080,a:-1,de:'o'});
const f=svg.querySelector('.f'),f2=svg.querySelector('.f2');
const E=[[0,'meetgeek'],[.9,'otter'],[1.7,'fellow'],[2.5,'fathom'],[S.crit,'grain'],[S.fathom,'fathom'],[S.fireflies,'fireflies'],[S.fellow,'fellow'],[S.granola,'granola'],[S.otter,'otter'],[S.top,'fathom'],[S.piege,'fireflies']];
svg.ex=t=>{let j=0;while(j<E.length-1&&t>=E[j+1][0])j++;const u=io(seg(t,E[j][0],E[j][0]+.6)),a=D[E[Math.max(0,j-1)][1]],b=D[E[j][1]],v=b.map((n,i)=>mix(j?a[i]:0,n,u)+.06*Math.sin(t*3+i*2));
 f.setAttribute('points',pts(v));const c=OUTILS[E[j][1]][1];f.setAttribute('fill',c);f.setAttribute('stroke',c);const deux=t>=S.top&&t<S.piege;f2.setAttribute('points',deux?pts(D.fireflies):'');f2.setAttribute('stroke',OUTILS.fireflies[1]);return{}};
E.slice(4).forEach(([a])=>son(a,'souffle',.4));
const tag=(k,a,b)=>P.add(tuile(k,130,32),{x:50,y:330,w:170,a,b,de:'z',z:12});
['fathom','fireflies','fellow','granola','otter'].forEach((k,i,l)=>tag(k,S[k],S[l[i+1]]??S.top));
['fathom','fireflies','fellow','granola','otter','grain','tldv','meetgeek'].forEach((k,i)=>{const e=P.add(tuile(k,100,26),{x:40+(i%4)*255,y:885+Math.floor(i/4)*165,w:140,a:-1,b:S.crit,de:'z'});e.ex=t=>({x:10*Math.sin(t*2.4+i),y:12*Math.cos(t*2.1+i*3),r:7*Math.sin(t*1.5+i)})});
criteres(P,[['Précision <small style="font:600 34px Inter;color:#6A6B80">qui dit quoi</small>',''],['Connexions <small style="font:600 34px Inter;color:#6A6B80">vers tes outils</small>',''],['Fonctions <small style="font:600 34px Inter;color:#6A6B80">actions, extraits</small>',''],['Prix <small style="font:600 34px Inter;color:#6A6B80">ce que tu paies</small>','']],{a:S.crit+.3,b:S.fathom,y:862,pas:94});
const Y={y:845};
fiche(P,'fathom',{...Y,a:S.fathom,b:S.fireflies,note:'18/20',faire:'transcrire et résumer tes appels, gratuit sans limite',qui:'indépendant ou coach seul'});
fiche(P,'fireflies',{...Y,a:S.fireflies,b:S.fellow,note:'18/20',faire:'ranger chaque appel dans HubSpot ou Pipedrive',qui:'équipe qui vend au téléphone'});
fiche(P,'fellow',{...Y,a:S.fellow,b:S.granola,note:'16/20',faire:'préparer l’ordre du jour et suivre les actions',qui:'manager d’équipe'});
fiche(P,'granola',{...Y,a:S.granola,b:S.otter,note:'12/20',faire:'prendre des notes sans robot dans la visio',qui:'qui refuse les robots en réunion',piege:'aucun lien avec ton fichier clients'});
fiche(P,'otter',{...Y,a:S.otter,b:S.top,note:'12/20',faire:'garder une archive de tes appels',qui:'à éviter pour s’abonner aujourd’hui',piege:'plainte collective déposée en 2025'});
pile(P,[['18','<b>Fathom</b> · <b>Fireflies</b>',S.top,G],['16','Fellow',S.top+.3,V],['15','Grain · tl;dv',S.top+.6,'#6A6B80'],['14','MeetGeek',S.top+.9,'#6A6B80']],{y:865,h:80,pas:90,b:S.piege});
pil(P,'« Je peux enregistrer notre appel ? »',{y:940,a:S.piege+.2,b:S.fin},G);
pile(P,[['SEUL','<b>Fathom</b>',S.fin,G],['VENTES','<b>Fireflies</b>',S.fin+.15,V]],{y:870,h:96,pas:108,bruit:'tac'});
source(P,S.fathom,S.fin,1238);P.fin(S,'REFLEXIA',1105);
