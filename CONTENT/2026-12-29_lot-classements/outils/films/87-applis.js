P.titres([[0,S.crit,'Appli sans coder|*le classement IA*'],[S.crit,S.bas,'Jugés sur|*4 critères*'],[S.bas,S.milieu,'Rang B|*12 sur 20*'],[S.milieu,S.haut,'Rang A|*13 sur 20*'],[S.haut,S.lovable,'Rang S|*15 sur 20*'],[S.lovable,S.fin,'Zéro code ?|*Lovable*'],[S.fin,99,'Commente|*REFLEXIA*']]);
// hook : les six logos en vrac
const K=['lovable','replit','v0','emergent','bolt','base44'],PL=[[110,420],[430,370],[760,450],[150,720],[470,800],[780,700]];
K.forEach((k,i)=>{const e=P.add(tuile(k,190,38),{x:PL[i][0],y:PL[i][1],w:230,a:-1,b:S.crit,de:'z'});e.ex=t=>({x:14*Math.sin(t*2.3+i),y:18*Math.cos(t*1.9+i*2),r:7*Math.sin(t*1.5+i)})});
criteres(P,[['Facile','une idée en français → une app'],['Puissant','va plus loin qu’une démo'],['Libre de partir','tu peux exporter ton projet'],['Prix prévisible','pas de mauvaise surprise']],{a:S.crit+.05,b:S.bas,y:360,pas:170});
// les rangs
const RG=[['S','#D97757',330],['A',V,484],['B','#6A6B80',638]];
RG.forEach(([l,c,y],i)=>{P.add(`<div class="c" style="height:144px;display:flex;border-radius:28px;overflow:hidden"><b style="width:150px;background:${c};color:#fff;display:grid;place-items:center;font:900 92px Inter">${l}</b></div>`,{x:40,y,w:1000,a:S.bas-.1+i*.1,de:'g'})});
const place=(k,x,y,a,i)=>{const e=P.add(tuile(k,96,28),{x,y,w:170,a,z:12});jete(e,a,540-x-85,900-y,i)};
const tb=q('bas','Bolt'),te=q('milieu','Emergent'),tr=S.replit,tl=S.lovable;
place('base44',270,642,S.bas+.15,0);place('bolt',540,642,tb,1);place('v0',270,488,S.milieu+.1,2);place('emergent',540,488,te,3);place('replit',270,334,S.haut+.5,4);place('lovable',540,334,S.haut+.9,5);
const nt=(y,t,a)=>P.add(`<div style="font:900 56px Inter;text-align:center;color:${N}">${t}</div>`,{x:800,y:y+38,w:220,a,z:13,de:'z'});
nt(638,'12/20',tb+.5);nt(484,'13/20',te+.5);nt(330,'15/20',S.haut+1.4);
const Y={y:800};
fiche(P,'base44',{...Y,a:S.bas+.3,b:tb,faire:'créer une app complète au même endroit',qui:'non-développeur, premier essai',piege:'seule l’interface s’exporte'});
fiche(P,'bolt',{...Y,a:tb,b:S.milieu,faire:'un prototype dans ton navigateur en quelques minutes',qui:'montrer une idée aujourd’hui',piege:'les jetons partent vite'});
fiche(P,'v0',{...Y,a:S.milieu,b:te,faire:'des écrans soignés en React, depuis Figma aussi',qui:'designer ou développeur front'});
fiche(P,'emergent',{...Y,a:te,b:S.haut,faire:'une app complète avec comptes et paiements',qui:'projet avec des clients qui paient'});
P.add(`<div class="c" style="padding:44px;text-align:center"><div class="n" style="font-size:190px;color:#D97757">15/20</div><p style="font:800 46px Inter;letter-spacing:-.03em">Replit et Lovable, à égalité</p></div>`,{x:120,y:820,w:840,a:S.haut,b:S.replit,de:'z'});
fiche(P,'replit',{...Y,a:S.replit,b:S.lovable,note:'15/20',faire:'coder et mettre en ligne, en plusieurs langages',qui:'mettre en ligne vite',piege:'facture à l’usage, sans plafond d’office'});
fiche(P,'lovable',{...Y,a:S.lovable,b:S.fin,note:'15/20',faire:'un premier produit avec comptes et base de données',qui:'fondateur qui ne code pas',piege:'les crédits fondent quand tu retouches'});
pile(P,[['S','Sans code : <b>Lovable</b>',S.fin,O],['A','Des clients qui paient : <b>Emergent</b>',S.fin+.15,V],['B','Montrer une idée : <b>Bolt</b>',S.fin+.3,'#6A6B80']],{y:800,h:96,pas:108,bruit:'tac'});
source(P,S.bas,S.fin,1228);P.fin(S,'REFLEXIA',1130);
