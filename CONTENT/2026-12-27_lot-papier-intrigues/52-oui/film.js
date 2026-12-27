// N°52 : le OUI sur jambes. Il passe, on le rate, Claude remonte l'appel jusqu'à la seconde exacte.
import {obj,perso,aplat,souligne,camera,son} from 'papier';
export const fond='#9cc3e6';
export default (S)=>{const SOL=1300,R=230,H=3220,ligne=(i,y=600)=>y-(i*R+R/2-H/2);
 aplat('#9cc3e6',4000,4000,{z:-60,rang:0});
 aplat('#5f8fbb',4600,900,{y:SOL+350,z:20,rang:4});
 const F=S.fin;
 // --- le OUI, personnage principal
 perso('oui',{w:400,hj:250,x:290,sol:SOL+20,rang:7,z:60,a:S.appel+.2,k:[[0,.3,{trepigne:.5}],[.85,.3,{x:640,trepigne:0,saut:60},'out'],[1.15,.15,{saut:0}],[1.72,.32,{x:300,sens:-1,saut:70},'out'],[2.04,.12,{saut:0,sens:1}],[2.25,.75,{x:1450},'in']]});
 obj('main_g',{x:250,y:760,w:640,z:160,rang:10,r:4,de:.5,d:{y:2750},k:[[.55,.4,{y:1590},'out'],[1.2,.45,{y:2750},'in']],a:1.7});son(.96,'clac',.9,-.3);
 obj('main_d',{x:800,y:760,w:640,z:160,rang:10,r:-4,de:1.35,d:{y:2750},k:[[1.42,.4,{y:1590},'out'],[2.1,.5,{y:2750},'in']],a:2.7});son(1.81,'clac',.9,.3);
 obj('titre',{x:540,y:330,w:940,z:90,rang:9,r:-1.2,bombe:18,k:[[0,2,{r:.2}]],sort:[S.appel-.15,0,-900,.4]});
 // --- l'appel : le téléphone, et la bande de transcription qui défile derrière la table
 const tel=perso('telephone',{w:430,hj:190,x:-350,sol:SOL+20,rang:8,z:90,de:S.appel-.3,d:{tete:0},k:[[S.appel-.25,.7,{x:540},'out'],[S.appel+.45,.2,{trepigne:.4}],[S.appel+2.1,.3,{trepigne:0}],[S.appel+2.7,.5,{tete:-8}],[S.phrase-.1,.4,{tete:0}],[S.stop-.35,.6,{x:-350},'in'],
   [S.noie_f+.05,.01,{x:-350,tete:0}],[F-.35,.8,{x:285},'out'],[F+.9,.3,{trepigne:.35}],[F+1.6,.3,{trepigne:0}]]});
 son(S.appel+.35,'tele',.45);
 obj('bande',{x:540,y:ligne(0,1700),w:880,h:H,z:-10,rang:2,ajour:false,nx:10,ny:90,bombe:6,de:S.appel-.1,a:S.toi+.1,k:[[S.appel,.6,{y:ligne(1,640)},'out'],[S.appel+.6,1.9,{y:ligne(13,640)},'io'],[S.stop-.55,1.05,{y:ligne(8,470)},'io'],[S.toi-.35,.4,{y:ligne(8,470)-2600},'in']]});
 for(let i=0;i<13;i++)son(S.appel+.7+i*.13,'imprime',.22);for(let i=0;i<8;i++)son(S.stop-.5+i*.11,'imprime',.25);
 obj('duree',{x:540,y:250,w:560,z:120,rang:9,r:-3,entre:[S.appel+.75,900,0,.35,'clac',.7],sort:[S.appel+2.4,-1100,0,.35,null]});
 obj('reflechir',{x:540,y:890,w:900,z:120,rang:9,r:-2,entre:[S.appel+2.45,0,500,.32,'pose',.6],sort:[S.phrase-.15,0,-1300,.4]});
 // --- la phrase à recopier
 obj('feuille',{x:540,y:560,w:960,z:130,rang:12,r:.5,entre:[S.phrase-.1,0,-1300,.5,'papier',.6],sort:[S.stop-.5,0,-1400,.42]});
 obj('demande',{x:470,y:628,z:146,rang:13,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:.5,d:{p:0},de:S.phrase+.15,k:[[S.phrase+.2,1.75,{p:1},'lin']],sort:[S.stop-.5,0,-1400,.42,null]});
 for(let i=0;i<34;i++)son(S.phrase+.22+i*.05+(i*7%5)*.004,'frappe',.12,(i%7-3)/12);
 // --- stop
 obj('heure',{x:540,y:890,w:800,z:120,rang:9,r:-3,entre:[S.stop+.1,0,700,.32,'clac',.9],k:[[S.stop+1.15,.12,{s:1.08},'out'],[S.stop+1.3,.2,{s:1}]],sort:[S.citation-.28,-1200,0,.35]});
 obj('doigt',{x:850,y:230,w:330,z:170,rang:11,r:10,entre:[S.stop+1.05,60,-1100,.28,'clac',1],sort:[S.citation-.25,100,-1300,.35,null]});
 // --- sa phrase, en grand ; elle se retourne et devient le OUI
 obj('cit',{x:540,y:660,w:960,z:130,rang:10,r:-1,entre:[S.citation-.18,0,1300,.42,'pose',.8],k:[[S.citation+2.05,.14,{s:1.05},'out'],[S.citation+2.25,.25,{s:1}],[S.oui-.12,.3,{ry:1.57},'in']],a:S.oui+.18});
 son(S.oui-.05,'papier',.5);
 const oui=perso('oui',{w:560,hj:330,x:540,sol:SOL+10,rang:8,z:80,d:{s:.05,saut:0},de:S.oui+.12,k:[[S.oui+.12,.35,{s:1},'pose'],[S.oui+.5,.2,{saut:90},'out'],[S.oui+.7,.2,{saut:0},'in'],[S.toi+1.0,.3,{trepigne:.35}],[S.noie,.4,{trepigne:.8}],[S.noie+1.35,.2,{s:.8,trepigne:.0}],[S.noie+1.5,.75,{x:1500},'in']]});
 son(S.oui+.14,'boing',.5);son(S.oui+.9,'pose',.5);
 // --- et toi, tu parles par-dessus
 obj('attends',{x:540,y:330,w:900,z:140,rang:11,r:1.4,entre:[S.toi-.25,0,-900,.4,'pose',.7],sort:[S.noie-.2,0,-1100,.36]});
 obj('attendstxt',{x:480,y:330,z:154,rang:12,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:1.4,d:{p:0},de:S.toi+.2,k:[[S.toi+.4,1.45,{p:1},'lin']],sort:[S.noie-.2,0,-1100,.36,null]});
 for(let i=0;i<24;i++)son(S.toi+.42+i*.06,'frappe',.13,(i%7-3)/12);
 obj('module',{x:540,y:880,w:760,z:110,rang:10,nx:4,ny:72,bombe:0,d:{a:1.5},entre:[S.toi+1.25,0,-900,.35,'papier'],k:[[S.toi+1.55,.5,{a:.22},'out']],fn:(o,s)=>o.f.accordeon(6,s.a,'y'),sort:[S.noie+.1,-1200,60,.4]});son(S.toi+1.6,'pli',.6);
 // --- 42 fiches : elles pleuvent pour de vrai (42, comptées)
 for(let i=0;i<42;i++){const a=Math.sin(i*91.7)*.5+.5,b=Math.sin(i*47.3+2)*.5+.5,x=150+a*780,y=1190-Math.floor(i/7)*85-b*70,t=S.noie+.02+i*.024;obj('f'+i%4,{x,y,w:215,r:(b-.5)*46,z:104+i*3.2,rang:10,bombe:7,entre:[t,(a-.5)*300,-1500,.42,i%6?null:'papier',.35],sort:[S.noie+1.42+(i%9)*.025,(a>.5?1:-1)*1000,300+b*500,.42,null]})}
 obj('q42',{x:540,y:430,w:860,z:250,rang:12,r:-2,entre:[S.noie+.5,0,-900,.32,'clac',.8],sort:[S.noie+1.38,0,-900,.3]});
 obj('p900',{x:400,y:520,w:560,z:130,rang:10,r:-3,entre:[S.noie+1.5,-900,0,.3,'pose',.6],k:[[S.noie+2.05,.25,{x:330,r:-9}]],sort:[S.message-.3,-900,0,.35]});
 souligne([[120,560],[330,520],[580,450]],{e:12,rang:10.5,z:150,col:'#1e1a17',d:{p:0},k:[[S.noie+1.88,.22,{p:1}],[S.message-.3,.35,{dx:-900},'in']],a:S.message+.05});son(S.noie+1.88,'crayon',.5);
 obj('p750',{x:720,y:700,w:560,z:160,rang:11,r:4,entre:[S.noie+2.0,900,0,.3,'pose',.6],sort:[S.message-.3,900,0,.35,null]});
 obj('personne',{x:540,y:980,w:900,z:190,rang:12,r:-3,de:S.noie+2.4,d:{s:1.9},k:[[S.noie+2.4,.13,{s:1},'in']],sort:[S.message-.28,0,1100,.35,null]});son(S.noie+2.52,'tampon',.9);
 // --- le message, tapé, puis la date collée au trou
 const vole={k:[[F-.6,.5,{x:1500,y:-300,s:.35,r:28},'in']],a:F-.09};
 obj('mess',{x:540,y:650,w:960,z:130,rang:12,r:-.5,entre:[S.message-.15,0,1300,.48,'papier',.6],...vole});
 obj('messtxt',{x:480,y:720,z:146,rang:13,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:-.5,d:{p:0},de:S.message+.25,k:[[S.message+.3,3.6,{p:1},'lin'],...vole.k],a:vole.a});
 for(let i=0;i<54;i++)son(S.message+.32+i*.066+(i*7%5)*.004,'frappe',.12,(i%7-3)/12);
 obj('date',{x:660,y:864,w:640,z:170,rang:14,r:1,entre:[S.ajoute-.35,900,300,.4,'clac',.8],k:vole.k,a:vole.a});son(F-.6,'papier',.6,.4);
 // --- la boucle : le OUI revient, et cette fois il s'arrête
 perso('oui',{w:400,hj:250,x:1450,sol:SOL+20,rang:7,z:60,sens0:-1,de:F-.1,k:[[F,.8,{x:770},'out'],[F+.85,.18,{saut:70},'out'],[F+1.03,.18,{saut:0},'in'],[F+1.4,.18,{saut:50},'out'],[F+1.58,.18,{saut:0},'in']]});
 obj('coupon',{x:540,y:470,w:780,z:150,rang:15,r:-1.5,entre:[F+.05,0,-1200,.45,'pose',.8],k:[[F+.9,2,{r:.6}]]});
 camera([[0,2.4,{zoom:1.05}],[S.appel-.2,.5,{zoom:1}],[S.appel+.6,2.6,{zoom:1.05}],[S.phrase-.1,.5,{zoom:1}],[S.phrase+.6,2.4,{zoom:1.05,y:900}],[S.stop-.45,.4,{zoom:1,y:960}],[S.stop+1.1,.14,{zoom:1.09,y:900},'out'],[S.citation-.2,.4,{zoom:1,y:960}],[S.citation+.3,2.4,{zoom:1.07,y:900}],[S.oui-.1,.4,{zoom:1,y:960}],[S.oui+.5,1,{zoom:1.06}],[S.toi-.2,.4,{zoom:1}],[S.toi+.4,1.7,{zoom:1.05}],[S.noie+.1,.3,{zoom:1}],[S.noie+1.5,1.3,{zoom:1.05}],[S.message-.2,.4,{zoom:1}],[S.message+.7,4.2,{zoom:1.06,y:880}],[F-.6,.4,{zoom:1,y:960}],[F+.4,2,{zoom:1.04}]]);
}
