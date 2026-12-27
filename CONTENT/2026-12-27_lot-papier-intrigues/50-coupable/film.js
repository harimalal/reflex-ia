// N°50 : la séance d'identification. Trois suspects sur jambes, un seul coupable.
import {obj,perso,aplat,fil,souligne,camera,son} from 'papier';
export const fond='#8cc4bc';
export default (S)=>{const SOL=1285;
 // --- accroche : les clientes s'enfuient
 const sol=aplat('#5d9c94',4600,900,{y:SOL+385,z:-14,rang:1});
 [[-60,340,0,1],[330,300,.05,2],[700,330,.1,3],[-430,310,.0,2],[-800,350,.0,3],[-1130,320,0,1],[1010,320,0,2]].forEach(([x,w,d,l],i)=>perso('sac',{w,x,sol:SOL-70+l*42,z:20+l*20,rang:2+l,teinte:['#fff3dc','#f7d9b0','#ffe9e0','#f4e3c4'][i%4],k:[[0,2.6+d,{x:x+2350+i*60},'lin']],a:S.suspects+.55,volume:.6}));
 obj('titre',{x:540,y:400,w:930,z:60,rang:9,r:-1.2,bombe:18,k:[[0,.9,{r:-.6}]],sort:[S.suspects-.12,0,-900,.4]});
 // --- le mur de la police et les trois suspects
 obj('mur',{y:SOL-790,x:540,z:-18,rang:0,ajour:false,bombe:2,entre:[S.suspects-.2,0,-1700,.45,'pose',.7]});
 const pos=[215,545,875],t0=[S.suspects+.95,S.suspects+1.5,S.suspects+2.35].map(t=>t-.62);
 const prix=perso('tag',{w:250,hj:300,x:-300,sol:SOL,rang:4,z:30,de:t0[0],k:[[t0[0],.72,{x:pos[0]},'out'],
   [S.phrase-.05,.01,{}],[S.prix-.1,.6,{x:540,s:1.32}],[S.prix_f+.12,.9,{x:1500},'in']]});
 const colis=perso('colis',{w:330,hj:260,teinte:'#e6bd88',x:-300,sol:SOL,rang:4,z:30,de:t0[1],k:[[t0[1],.8,{x:pos[1]},'out'],[S.prix-.15,.55,{x:1500},'in'],[S.colis-.35,.01,{x:-400}],[S.colis-.35,.01,{s:1.32}],[S.colis-.3,.7,{x:540},'out'],[S.colis_f+.05,.75,{x:-500},'in']]});
 const app=perso('appareil',{w:320,hj:285,x:1400,sol:SOL,rang:4,z:30,sens0:-1,de:t0[2],k:[[t0[2],.8,{x:pos[2]},'out'],[S.prix-.15,.55,{x:1500},'in'],
   [S.pires-.3,.01,{x:1420}],[S.pires-.2,.75,{x:540},'out'],[S.pires+1.5,.4,{trepigne:.55}],[S.citation-.1,.35,{trepigne:0}],[S.citation-.2,.4,{x:1500,trepigne:0},'in'],
   // il tente de filer, le doigt le cloue
   [S.photo-.62,.01,{x:1300,sens:-1,s:1.3}],[S.photo-.6,.62,{x:560},'lin'],[S.photo+.05,.2,{trepigne:1.2}],[S.photo+1.2,.4,{trepigne:.25}],
   [S.refais-.2,.6,{x:540,s:.82,trepigne:0,sens:1}],[S.fin-.1,.7,{x:-400,sens:-1},'in']]});
 const nomk=(i,o)=>obj('n'+(i+1),{x:pos[i],y:SOL+72,w:[250,340,280][i],z:44,rang:6,r:[-2,1.5,-1][i],entre:[S.suspects+[.95,1.5,2.35][i],0,500,.34,'pose',.6],sort:[S.phrase-.3,0,700,.35,null]});[0,1,2].forEach(nomk);
 // --- la phrase à recopier
 obj('feuille',{x:540,y:640,w:960,z:120,rang:10,r:-.5,entre:[S.phrase-.05,0,-1300,.5,'papier',.6],sort:[S.prix-.3,0,-1400,.42]});
 obj('demande',{x:520,y:725,z:134,rang:11,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:-.5,d:{p:0},de:S.phrase+.28,k:[[S.phrase+.3,2.2,{p:1},'lin']],sort:[S.prix-.3,0,-1400,.42,null]});
 for(let i=0;i<40;i++)son(S.phrase+.32+i*.054+(i*7%5)*.004,'frappe',.13,(i%7-3)/12);
 souligne([[92,923],[250,917],[400,925],[556,918]],{e:9,rang:12,z:140,d:{p:0},k:[[S.phrase+2.6,.45,{p:1}]],a:S.prix-.3});son(S.phrase+2.6,'crayon',.35);
 // --- le prix : tout le monde en parle, et tout le monde l'aime
 [['a1',360,250,-3,S.prix+.75],['a2',715,430,2.4,S.prix+1.15],['a3',350,610,-1.6,S.prix+2.2]].forEach(([n,x,y,r,t],i)=>obj(n,{x,y,r,w:610,z:50+i*14,rang:7+i,entre:[t,i%2?800:-800,-120,.4],sort:[S.prix_f+.1+i*.06,i%2?900:-900,-300,.4,i?null:'papier']}));
 obj('innocent',{x:560,y:1060,w:680,z:120,rang:11,r:-7,ombre:false,mat:{transparent:true},s:1,de:S.prix_f-.62,d:{s:2},k:[[S.prix_f-.62,.13,{s:1},'in']],sort:[S.prix_f+.12,960,0,.9,null]});son(S.prix_f-.5,'tampon',.95);
 // --- la livraison
 [['a4',370,330,2.2,S.colis+.35],['a5',700,545,-2.4,S.colis+.8]].forEach(([n,x,y,r,t],i)=>obj(n,{x,y,r,w:640,z:50+i*14,rang:7+i,entre:[t,i%2?-800:800,-60,.4],sort:[S.colis_f+.05,i?-900:900,-300,.4,null]}));
 obj('agace',{x:540,y:1020,w:860,z:120,rang:11,r:4,ombre:false,mat:{transparent:true},de:S.colis+1.75,d:{s:1.8},k:[[S.colis+1.75,.13,{s:1},'in']],sort:[S.colis_f+.05,-1040,0,.75,null]});son(S.colis+1.87,'tampon',.7);
 // --- les onze pires notes : neuf se ressemblent
 for(let i=0;i<11;i++){const c=i%3,l=Math.floor(i/3),x=205+c*335,y=215+l*196,t=S.pires+.35+i*.085,bon=![2,6].includes(i);obj('m'+i,{x:l==3?x+168:x,y,r:((i*37)%7-3)*.6,z:30+i,rang:7,bombe:9,entre:[t,(c-1)*500,-900,.36,'pose',.3],k:bon?[[S.pires+2.1+i*.04,.18,{s:1.07},'out'],[S.pires+2.3+i*.04,.2,{s:1}]]:[[S.pires+2.0,.55,{y:y+1700,r:40},'in']],sort:bon?[S.citation-.22+i*.012,0,-1500,.4,i?null:'papier']:undefined,a:bon?undefined:S.pires+2.6})}
 obj('neuf',{x:540,y:1000,w:600,z:140,rang:11,r:-2,entre:[S.pires+2.35,0,900,.34,'clac',.8],sort:[S.citation-.2,0,-1500,.4,null]});
 // --- la preuve : deux photos du même sac
 const pr=(c,x,r,t,te,dx)=>{const q={rang:7,z:60,r,sort:[S.photo-.3,dx*1.2,-300,.38,null]};obj(c,{...q,x,y:560,w:480,entre:[t,dx,0,.4]});obj('sac',{...q,rang:8,z:74,x,y:520,w:330,teinte:te,entre:[t,dx,0,.4,null]})};
 pr('cadreA',285,-2.5,S.citation-.08,'#f3e2c2',-900);pr('cadreB',800,2.5,S.citation+.72,'#f0b429',900);
 // --- la chute
 obj('doigt',{x:570,y:250,w:470,z:200,rang:12,r:2,entre:[S.photo-.28,40,-1500,.3,'clac',1],sort:[S.refais-.15,0,-1700,.45]});son(S.photo+.02,'boing',.35);
 obj('coupable',{x:545,y:1150,w:880,z:220,rang:13,r:-5,ombre:false,mat:{transparent:true},de:S.photo+.42,d:{s:2.2},k:[[S.photo+.42,.13,{s:1},'in']],sort:[S.refais-.15,-1300,100,.4,null]});son(S.photo+.54,'tampon',1);
 // --- la peine : refaire la photo au soleil
 obj('soleil',{x:540,y:330,w:840,z:24,rang:3,entre:[S.refais-.1,300,-1100,.6,'papier'],k:[[S.refais,6,{r:60},'lin']],sort:[S.fin-.1,500,-1100,.45]});
 const ph=(c,x,r,ent)=>{obj(c,{x,y:560,w:440,r,z:70,rang:7,...ent});obj('sac',{x,y:524,w:300,r,z:84,rang:8,teinte:'#f3e2c2',...ent,...(ent.entre?{entre:[...ent.entre.slice(0,4),null]}:{})})};
 ph('cadreD',800,2,{entre:[S.refais+.3,900,0,.42,'pose',.6],sort:[S.fin-.1,900,-200,.4,null]});
 ph('cadreC',280,-2,{de:S.refais+1.35,d:{x:540,y:1000,s:.2},k:[[S.refais+1.35,.5,{x:280,y:560,s:1},'pose']],sort:[S.fin-.1,-900,-200,.4,null]});son(S.refais+1.2,'flash',.7);son(S.refais+1.4,'papier',.5,-.3);
 aplat('#fffdf4',3000,3000,{z:400,rang:14,de:S.refais+1.18,a:S.refais+1.27});
 souligne([[465,560],[525,625],[640,450]],{e:30,rang:9,z:120,col:'#2f6b4f',d:{p:0},k:[[S.refais+2.4,.35,{p:1}]],a:S.fin-.1});son(S.refais+2.4,'crayon',.4,.3);
 // --- la boucle : les clientes reviennent
 obj('coupon',{x:540,y:640,w:900,z:150,rang:12,r:-1.5,entre:[S.fin-.05,0,-1200,.45,'pose',.8],k:[[S.fin+.9,2,{r:.6}]]});
 [[1300,330,1],[1660,300,2],[2010,330,3],[2350,310,2],[2720,330,1]].forEach(([x,w,l],i)=>perso('sac',{w,x,sol:SOL-70+l*42,z:20+l*20,rang:2+l,sens0:-1,teinte:['#fff3dc','#f7d9b0','#ffe9e0','#f4e3c4'][i%4],de:S.fin,k:[[S.fin,3.4,{x:x-1350-i*110},'lin']],volume:.6}));
 camera([[0,S.suspects,{zoom:1.05}],[S.suspects-.1,.5,{zoom:1}],[S.suspects+.6,2.4,{zoom:1.04}],[S.phrase,.6,{zoom:1}],[S.phrase+.8,3.6,{zoom:1.05,y:900}],[S.prix-.2,.5,{zoom:1,y:960}],[S.prix+.4,3.8,{zoom:1.05}],[S.colis-.3,.4,{zoom:1}],[S.colis+.3,2,{zoom:1.05}],[S.pires-.2,.4,{zoom:1}],[S.pires+2,1,{zoom:1.05,y:920}],[S.citation-.2,.4,{zoom:1,y:960}],[S.citation+.2,2.2,{zoom:1.07,y:860}],[S.photo-.35,.35,{zoom:1.0,y:960}],[S.photo+.02,.12,{zoom:1.1},'out'],[S.photo+.2,1.2,{zoom:1.05}],[S.refais-.2,.5,{zoom:1}],[S.refais+.4,3,{zoom:1.04}],[S.fin-.1,.4,{zoom:1}],[S.fin+.4,2.5,{zoom:1.04}]]);
}
