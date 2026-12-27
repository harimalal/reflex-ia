// N°54 : le compte à rebours. La tour se monte depuis le lancement et dépasse la ligne « aujourd'hui ».
import {obj,perso,aplat,souligne,fil,camera,son} from 'papier';
export const fond='#c7b5ea';
export default (S)=>{const SOL=1300,F=S.fin,J=24,BAS=1190,HAUT=BAS-35*J;
 aplat('#c7b5ea',4000,4000,{z:-60,rang:0});aplat('#8f78c4',4600,900,{y:SOL+350,z:-20,rang:1});
 // --- le réveil court à l'envers
 perso('reveil',{w:470,hj:250,x:900,sol:SOL+20,rang:8,z:90,a:S.large+.1,k:[[0,2.1,{x:-330},'lin']]});
 for(let i=0;i<9;i++)son(.05+i*.21,'tictac',.4);
 [11,10,9,8].forEach((n,i)=>obj('r'+n,{x:760-i*170,y:860,w:260,z:40+i*8,rang:5,r:[8,-12,15,-7][i],de:.05+i*.28,d:{s:.2},k:[[.05+i*.28,.3,{s:1},'out'],[.35+i*.28,1.1,{x:1300,y:500-i*60,r:90},'in']],a:1.6+i*.28}));
 obj('titre',{x:540,y:420,w:950,z:120,rang:10,r:-1.2,bombe:18,k:[[0,1.6,{r:.3}]],sort:[S.large-.2,0,-1000,.4]});
 // --- sept semaines devant soi
 obj('c12',{x:270,y:500,w:440,z:60,rang:6,r:-3,entre:[S.large-.05,-900,0,.4,'pose',.7],sort:[S.phrase-.3,-900,0,.4]});
 obj('c2',{x:810,y:500,w:440,z:60,rang:6,r:3,entre:[S.large+1.05,900,0,.4,'pose',.7],sort:[S.phrase-.3,900,0,.4,null]});
 obj('sem',{x:540,y:810,w:860,z:110,rang:9,r:-2,entre:[S.large+2.1,0,900,.34,'clac',.8],sort:[S.phrase-.3,0,1200,.4,null]});
 perso('reveil',{w:260,hj:130,x:-250,sol:SOL+40,rang:11,z:130,de:S.large+2.3,k:[[S.large+2.35,.75,{x:540},'out'],[S.large+3.15,.3,{tete:-14}],[S.phrase-.3,.4,{x:1400,tete:0},'in']]});
 // --- la phrase à recopier
 obj('feuille',{x:540,y:600,w:960,z:130,rang:12,r:.5,entre:[S.phrase-.1,0,-1300,.5,'papier',.6],sort:[S.remonte-.55,0,-1400,.42]});
 obj('demande',{x:530,y:668,z:146,rang:13,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:.5,d:{p:0},de:S.phrase+.28,k:[[S.phrase+.3,2.5,{p:1},'lin']],sort:[S.remonte-.55,0,-1400,.42,null]});
 for(let i=0;i<46;i++)son(S.phrase+.32+i*.054+(i*7%5)*.004,'frappe',.12,(i%7-3)/12);
 // --- la tour : 1 jour ouvré = 24 px, le lancement en bas, on remonte
 const T0=S.remonte-.5,FT=S.verifie-.3;
 obj('but',{x:540,y:BAS+72,w:820,z:60,rang:6,entre:[T0,0,700,.4,'clac',.8],k:[[S.avance+.05,.14,{s:1.08},'out'],[S.avance+.25,.25,{s:1}]],sort:[FT,0,1000,.4]});
 obj('regle',{x:540,y:HAUT,w:1140,z:52,rang:5,entre:[T0+.15,-1200,0,.4,'pose',.6],k:[[S.depasse+1.15,.12,{r:-3.5,y:HAUT-10},'out'],[S.depasse+1.3,.4,{r:0,y:HAUT},'pose']],sort:[FT,1200,0,.4,null]});
 const R=S.remonte,D=[['b1',6,R],['b2',3,R+1.0],['b3',2,R+1.3],['b4',4,R+1.9],['b5',4,R+2.45],['b6',5,R+2.95],['b7',12,R+4.05],['b8',3,S.depasse+1.1]];let n=0;const G=S.glisse;
 const yb={};D.forEach(([id,j,t],i)=>{const y=BAS-(n+j/2)*J;yb[id]=y;n+=j;const bouge=i==1||i==2;
  obj(id,{x:540,y,w:820,z:64+i%2*4,rang:7,r:[.5,-.6,.4,-.4,.6,0,.3,-1.2][i],bombe:6,entre:[t-.18,i%2?1100:-1100,0,.32,i>5?'clac':'pose',.75],
   ...(bouge?{sort:[G-.05+(i-1)*.12,-1200,0,.4]}:i>2?{k:[[G+.95,.35,{y:y+5*J},'rebond'],...(i==5?[[S.trou+.35,.18,{s:1.06},'out'],[S.trou+.6,.25,{s:1}]]:[])],sort:[FT,i%2?1200:-1200,0,.4,i==3?'papier':null]}:{sort:[FT,-1200,0,.4,null]})})});
 son(G+1.12,'clac',.9);
 obj('retard',{x:540,y:HAUT-190,w:860,z:130,rang:11,r:-2.5,de:S.depasse+1.5,d:{s:2},k:[[S.depasse+1.5,.13,{s:1},'in']],sort:[S.six-.15,0,-900,.35]});son(S.depasse+1.62,'tampon',.9);
 // --- le calendrier s'effeuille à l'envers jusqu'au 6
 const X6=S.six-.2;const cal={x:540,y:640,w:640,bombe:10};
 obj('c6',{...cal,z:140,rang:12,r:-1,entre:[X6,0,1300,.36,'pose',.7],k:[[S.six+.85,.14,{s:1.07},'out'],[S.six+1.0,.25,{s:1}]],sort:[S.trou-.35,0,-1500,.42]});
 [7,8,9,10,11].forEach((q,i)=>obj('r'+q,{...cal,z:148+i*7,rang:12.1+i*.1,r:-1,entre:[X6,0,1300,.36,null],k:[[X6+.42+(4-i)*.11,.34,{x:1350+i*40,y:120+i*70,r:70},'in']],a:X6+.8+(4-i)*.11}));
 for(let i=0;i<5;i++)son(X6+.44+i*.11,'page',.5,.2);
 perso('reveil',{w:300,hj:150,x:1300,sol:SOL+50,rang:13,z:260,de:S.six+.6,k:[[S.six+.6,1.5,{x:-300},'lin']],a:S.trou});
 // --- le trou : les testeurs regardent, toi tu attends
 perso('oeil',{w:210,hj:110,x:1250,sol:yb.b6+62,rang:10,z:120,sens0:-1,de:S.trou+.15,k:[[S.trou+.2,.6,{x:850},'out'],[G-.35,.4,{x:1300},'in']]});
 obj('attends',{x:540,y:yb.b6+215,w:800,z:150,rang:11,r:2,entre:[S.trou+1.75,-1100,0,.34,'pose',.7],sort:[G-.3,-1200,0,.35]});
 // --- le paiement et les mails glissent dans le trou, la tour redescend sous la ligne
 [['h3',2,1.5,.3],['h2',3,-1,.55]].forEach(([id,j,d,t])=>obj(id,{x:745,y:yb.b6+d*J,w:390,z:90,rang:8,entre:[G+t,1000,0,.34,'clac',.75],k:[[G+.95,.35,{y:yb.b6+d*J+5*J},'rebond']],sort:[FT,1200,0,.4,null]}));
 obj('marge',{x:540,y:HAUT-170,w:660,z:140,rang:11,r:-3,de:S.avance+1.35,d:{s:2},k:[[S.avance+1.35,.13,{s:1},'in']],sort:[FT,0,-900,.35]});son(S.avance+1.47,'tampon',.9);son(S.avance+1.6,'cloche',.35);
 perso('reveil',{w:250,hj:130,x:-250,sol:SOL+130,rang:12,z:200,de:S.avance+.3,k:[[S.avance+.35,.8,{x:900},'out'],[S.avance+1.45,.18,{saut:110},'out'],[S.avance+1.63,.18,{saut:0},'in'],[S.avance+1.95,.18,{saut:70},'out'],[S.avance+2.13,.18,{saut:0},'in'],[FT,.4,{x:1400},'in']]});
 // --- vérifier les durées
 obj('durees',{x:540,y:600,w:940,z:120,rang:10,r:-.8,entre:[S.verifie-.1,1200,0,.42,'pose',.7],sort:[F-.35,0,-1300,.4]});
 souligne([[730,548],[840,540],[950,546]],{e:9,rang:10.5,z:150,col:'#c4532f',d:{p:0},k:[[S.verifie+.85,.25,{p:1}],[F-.35,.4,{dy:-1300},'in']],a:F+.05});son(S.verifie+.85,'crayon',.5,.3);
 obj('corr',{x:560,y:556,w:290,z:170,rang:11,r:4,entre:[S.verifie+1.1,700,-300,.32,'pose',.7],sort:[F-.35,0,-1300,.4,null]});
 // --- la boucle
 obj('coupon',{x:540,y:520,w:900,z:150,rang:15,r:-1.5,entre:[F-.02,0,-1200,.45,'pose',.8],k:[[F+.9,2,{r:.6}]]});
 perso('reveil',{w:430,hj:230,x:1400,sol:SOL+20,rang:8,z:90,sens0:-1,de:F,k:[[F+.05,.9,{x:540},'out'],[F+1.15,.2,{saut:60},'out'],[F+1.35,.2,{saut:0},'in']]});
 camera([[0,1.6,{zoom:1.05}],[S.large-.2,.5,{zoom:1}],[S.large+.6,2.8,{zoom:1.05}],[S.phrase-.1,.4,{zoom:1}],[S.phrase+.6,2.8,{zoom:1.05,y:900}],[S.remonte-.5,.4,{zoom:1,y:960}],[S.remonte+3.4,1,{zoom:1.04,y:900}],[S.depasse+1.1,.14,{zoom:1.05,y:900},'out'],[S.six-.2,.4,{zoom:1,y:960}],[S.six+.4,1.6,{zoom:1.05,y:900}],[S.trou-.3,.5,{zoom:1.0,y:960}],[S.trou+.3,2.4,{zoom:1.04,y:960}],[G-.2,.5,{zoom:1.0,y:960}],[S.avance-.1,.5,{zoom:1,y:940}],[S.avance+1.35,.14,{zoom:1.04},'out'],[FT,.4,{zoom:1,y:960}],[S.verifie+.4,1.6,{zoom:1.05,y:900}],[F-.3,.4,{zoom:1,y:960}],[F+.4,2,{zoom:1.04}]]);
}
