// N°53 : le portefeuille qui fuit. Les pièces se sauvent sur leurs jambes, on rattrape les coupables un par un.
import {obj,perso,aplat,souligne,camera,son} from 'papier';
export const fond='#f3cf6b';
export default (S)=>{const SOL=1300,F=S.fin;
 aplat('#f3cf6b',4000,4000,{z:-60,rang:0});aplat('#d8a53a',4600,900,{y:SOL+350,z:-20,rang:2});
 const euro=(t,x0,x1,d,l=0,q={})=>perso('eur',{w:165,hj:125,x:x0,sol:SOL+q.dy||SOL+l*36,z:40+l*16,rang:5+(l%3)*.1,de:t,sens0:Math.sign(x1-x0),k:[[t,d,{x:x1},q.e||'lin']],a:q.a||t+d,volume:.35});
 // --- le portefeuille et la fuite
 const pf=perso('portefeuille',{w:560,hj:200,x:330,sol:SOL+10,rang:8,z:90,k:[[0,.3,{trepigne:.7}],[S.an-.35,.3,{trepigne:0}],[S.an-.25,.55,{x:-420},'in'],[S.essai-.3,.01,{x:-420}],[S.essai+.15,.6,{x:250,s:.8},'out'],[S.essai+1.0,.2,{trepigne:.5}],[S.essai_f+.1,.2,{trepigne:0}],[S.hausse-.3,.5,{x:-420},'in'],[F-.35,.01,{s:1}],[F-.3,.75,{x:300},'out']]});
 for(let i=0;i<9;i++){const x=[620,790,960,1110,480,480,480,480,480][i],t=i<4?0:.12+(i-4)*.2;euro(i<4?0:t,x,x+1150,1.75,i%4,{a:S.an+.4})}
 for(let i=0;i<6;i++)son(.1+i*.22,'piece',.35,(i-3)/6);
 obj('titre',{x:540,y:420,w:900,z:120,rang:10,r:-1.2,bombe:18,k:[[0,1.4,{r:.3}]],sort:[S.an-.25,0,-1000,.4]});
 // --- un an de dépenses : les 126 vraies lignes défilent
 const H=5960,Y=l=>600-(l-H/2);
 obj('ticket',{x:540,y:Y(-1500),w:820,h:H,z:0,rang:4,ajour:false,nx:8,ny:120,bombe:6,de:S.an-.3,k:[[S.an-.3,.55,{y:Y(330)},'out'],[S.an+.35,2.9,{y:Y(5500)},'io'],[S.phrase+.9,.01,{}],[S.phrase+1.95,.45,{y:Y(9500)},'in']],a:S.phrase+2.45});
 for(let i=0;i<16;i++)son(S.an+.4+i*.17,'imprime',.22);
 obj('n126',{x:540,y:610,w:840,z:110,rang:9,r:-3,entre:[S.an+1.15,0,900,.34,'clac',.8],sort:[S.phrase-.1,1100,0,.36]});
 perso('oeil',{w:300,hj:230,x:-250,sol:SOL+30,rang:11,z:130,de:S.an+2.35,k:[[S.an+2.4,.6,{x:330},'out'],[S.an+3.1,.14,{tete:10}],[S.an+3.3,.75,{x:-300},'in']],a:S.phrase+.2});
 // --- on enlève son nom, puis la phrase à recopier
 obj('iban',{x:540,y:560,w:940,z:120,rang:10,r:1,entre:[S.phrase-.1,0,-1000,.4,'pose',.7],sort:[S.phrase+2.05,0,1500,.42]});
 [[[430,500],[960,512],1],[[350,612],[960,622],1.4]].forEach(([a,b,d],i)=>{souligne([a,[(a[0]+b[0])/2,a[1]+3],b],{e:62,rang:10.5,z:150,col:'#1e1a17',d:{p:0},k:[[S.phrase+[.45,1.05][i],.34,{p:1}],[S.phrase+2.05,.42,{dy:1500},'in']],a:S.phrase+2.47});son(S.phrase+[.45,1.05][i],'crayon',.6)});
 obj('feuille',{x:540,y:560,w:960,z:130,rang:12,r:-.5,entre:[S.phrase+2.1,0,-1300,.45,'papier',.6],sort:[S.pub-.35,0,-1400,.42]});
 obj('demande',{x:490,y:628,z:146,rang:13,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:-.5,d:{p:0},de:S.phrase+2.45,k:[[S.phrase+2.5,2.1,{p:1},'lin']],sort:[S.pub-.35,0,-1400,.42,null]});
 for(let i=0;i<38;i++)son(S.phrase+2.52+i*.054+(i*7%5)*.004,'frappe',.12,(i%7-3)/12);
 // --- la pub : gros suspect, fausse piste
 perso('pub',{w:860,hj:400,x:1550,sol:SOL+10,rang:7,z:60,sens0:-1,de:S.pub-.25,k:[[S.pub-.2,.75,{x:540},'out'],[S.double-.4,.6,{x:-600},'in']]});
 obj('tulesais',{x:540,y:480,w:800,z:140,rang:11,r:-4,de:S.pub+1.25,d:{s:2},k:[[S.pub+1.25,.13,{s:1},'in']],sort:[S.double-.4,-1200,0,.4,null]});son(S.pub+1.37,'tampon',.9);
 // --- le même outil, deux fois : un jumeau sort de derrière l'autre
 perso('s1',{w:440,hj:340,x:1450,sol:SOL-20,rang:7,z:70,sens0:-1,de:S.double-.2,k:[[S.double-.15,.65,{x:540},'out'],[S.double+.95,.4,{x:300},'pose'],[S.essai-.35,.5,{x:-400},'in']]});
 perso('s2',{w:440,hj:340,x:540,sol:SOL+20,rang:6,z:40,de:S.double+.9,k:[[S.double+.95,.4,{x:770},'pose'],[S.double+1.4,.2,{trepigne:.4}],[S.essai-.35,.5,{x:1500,trepigne:0},'in']]});son(S.double+.97,'boing',.5);
 obj('e150',{x:540,y:420,w:720,z:150,rang:11,r:-2.5,entre:[S.double+1.75,0,-900,.32,'clac',.9],sort:[S.essai-.3,0,-900,.35]});
 // --- l'essai gratuit : l'étiquette se retourne, sept mois s'en vont
 const G=S.essai+1.0;
 perso('g1',{w:540,hj:360,x:1450,sol:SOL+10,rang:7,z:70,sens0:-1,de:S.essai-.15,k:[[S.essai-.1,.7,{x:760},'out'],[G-.16,.16,{ry:1.57},'in']],a:G});
 perso('g2',{w:540,hj:360,x:760,sol:SOL+10,rang:7,z:70,sens0:-1,d:{ry:-1.57},de:G,k:[[G,.2,{ry:0},'out'],[S.hausse-.3,.5,{x:1500},'in']]});son(G-.05,'pli',.7);
 for(let i=0;i<7;i++){euro(G+.2+i*.15,330,760,.42,0,{e:'io'});son(G+.55+i*.15,'piece',.5,.2)}
 obj('e174',{x:540,y:420,w:720,z:150,rang:11,r:2.5,entre:[S.essai+1.95,0,-900,.32,'clac',.9],sort:[S.hausse-.3,0,-900,.35]});
 // --- la newsletter monte l'escalier : hauteurs à l'échelle des prix (12, 19, 29)
 const h=[12,19,29].map(v=>v*27),cx=[190,490,790],A=[S.hausse+1.15,S.hausse+1.95,S.hausse+2.75];
 h.forEach((v,i)=>{aplat(['#fbf6ea','#ffd9c2','#d97757'][i],294,v,{x:cx[i],y:SOL+60+v/2,z:10+i,rang:3,ombre:true,de:S.hausse-.2,d:{y:SOL+60+v},k:[[S.hausse-.15+i*.1,.4,{y:SOL+60-v/2},'pose']],a:S.total+.05});
  obj('m'+(i+1),{x:cx[i],y:SOL+60-v+86,w:230,z:40,rang:9,r:[-2,1,-1][i],de:A[i],d:{s:1.6},k:[[A[i],.13,{s:1},'in']],a:S.total+.05});son(A[i]+.1,'tampon',.55+.1*i)});
 perso('nm',{w:310,hj:150,x:-300,sol:SOL+60-h[0],rang:8,z:60,de:S.hausse-.1,volume:.3,d:{saut:0},k:[[S.hausse,.7,{x:cx[0]},'out'],
   [A[1]-.32,.32,{x:cx[1],sol:SOL+60-h[1]},'io'],[A[1]-.32,.16,{saut:90},'out'],[A[1]-.16,.16,{saut:0},'in'],
   [A[2]-.32,.32,{x:cx[2],sol:SOL+60-h[2]},'io'],[A[2]-.32,.16,{saut:90},'out'],[A[2]-.16,.16,{saut:0},'in'],[A[2]+.1,.2,{s:1.12},'pose'],[S.total-.35,.45,{x:1500},'in']]});
 // --- le total
 obj('note',{x:540,y:540,w:900,z:120,rang:10,r:-1,entre:[S.total-.3,0,-1300,.42,'papier',.7],sort:[S.verifie-.3,-1200,0,.4]});
 obj('e553',{x:540,y:1090,w:860,z:170,rang:12,r:-3,de:S.total+.95,d:{s:2.1},k:[[S.total+.95,.14,{s:1},'in']],sort:[S.verifie-.3,0,1100,.4,null]});son(S.total+1.08,'tampon',1);son(S.total+1.2,'piece',.6);
 // --- avant de couper, vérifie : c'est toi qui coches
 obj('verif',{x:540,y:600,w:940,z:120,rang:10,r:.8,entre:[S.verifie-.1,1200,0,.42,'pose',.7],sort:[F-.35,0,-1300,.4]});
 perso('oeil',{w:290,hj:200,x:-250,sol:SOL+20,rang:11,z:130,de:S.verifie+.6,k:[[S.verifie+.7,.7,{x:230},'out'],[S.verifie+2.6,.2,{tete:12},'pose'],[F-.4,.4,{x:-300},'in']]});
 const cy=i=>437+i*126.5;
 [[0,0],[1,1],[2,0],[3,0]].forEach(([i,ok])=>{const t=S.verifie+2.5+i*.36,x=918;const q={e:15,rang:11,z:150,col:ok?'#2f6b4f':'#c4532f',a:F+.08},va=[F-.35,.4,{dy:-1300},'in'];
  if(ok)souligne([[x-34,cy(i)-6],[x-8,cy(i)+26],[x+48,cy(i)-46]],{...q,d:{p:0},k:[[t,.22,{p:1}],va]});else{souligne([[x-34,cy(i)-34],[x,cy(i)],[x+34,cy(i)+34]],{...q,d:{p:0},k:[[t,.12,{p:1}],va]});souligne([[x+34,cy(i)-34],[x,cy(i)],[x-34,cy(i)+34]],{...q,d:{p:0},k:[[t+.12,.12,{p:1}],va]})}son(t,'crayon',.45,.3)});
 // c'est TA main qui coche
 obj('doigt',{x:1020,y:2900,w:800,z:200,rang:12,de:S.verifie+1.7,r:186,k:[[S.verifie+1.75,.6,{y:1440},'out'],...[1,2,3].map(i=>[S.verifie+2.62+(i-1)*.36,.2,{y:1440+i*126.5}]),[F-.4,.5,{y:2950},'in']],a:F+.12});
 // --- la boucle : les pièces rentrent
 for(let i=0;i<8;i++){const t=F+.15+i*.2;euro(t,1300,330,1.0,i%4);son(t+.95,'piece',.35,-.2)}
 obj('coupon',{x:540,y:500,w:900,z:150,rang:15,r:-1.5,entre:[F-.02,0,-1200,.45,'pose',.8],k:[[F+.9,2,{r:.6}]]});
 camera([[0,1.6,{zoom:1.06}],[S.an-.25,.5,{zoom:1}],[S.an+.5,2.4,{zoom:1.05}],[S.phrase-.1,.4,{zoom:1}],[S.phrase+2.6,2.6,{zoom:1.05,y:900}],[S.pub-.3,.4,{zoom:1,y:960}],[S.pub+.5,1.4,{zoom:1.05}],[S.double-.3,.4,{zoom:1}],[S.double+.9,.2,{zoom:1.06},'out'],[S.essai-.3,.4,{zoom:1}],[S.essai+.8,2,{zoom:1.05}],[S.hausse-.3,.4,{zoom:1}],[A[0],2,{zoom:1.06,y:920}],[S.total-.3,.4,{zoom:1,y:960}],[S.total+.95,.14,{zoom:1.07},'out'],[S.verifie-.3,.4,{zoom:1}],[S.verifie+.6,3,{zoom:1.05,y:900}],[F-.3,.4,{zoom:1,y:960}],[F+.4,2,{zoom:1.04}]]);
}
