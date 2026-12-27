// N°51 : le théâtre. La page de vente joue, un œil à chapeau melon regarde, et s'en va à la phrase exacte.
import {obj,perso,aplat,souligne,camera,son} from 'papier';
export const fond='#efb7bf';
export default (S)=>{const SC=1130,SOL=1400;
 aplat('#efb7bf',4000,4000,{z:-60,rang:0});
 // --- accroche : l'œil est assis, il se lève et part devant un rideau fermé
 obj('scene',{x:540,y:SC+165,w:1300,z:-10,rang:2,ajour:false,bombe:2});
 const OUV=S.reste-.55,FER=S.part_f+.02,RE=S.change-.45,F2=S.plusbas+1.55;
 const rid=(g)=>obj('rideau',{x:540+g*300,y:560,w:640,h:1240,z:10,rang:5,ajour:false,nx:40,ny:2,d:{o:0},k:[[OUV,.85,{o:1,x:540+g*760}],[S.fin-.35,.8,{o:0,x:540+g*300}]],
   fn:(o,s,t)=>o.f.forme((x,y)=>[x*(1-.28*s.o),y,16+14*Math.sin(x/34+Math.sin(t*1.3+g)*.25)+s.o*18*Math.sin(x/19)])});
 rid(-1);rid(1);son(OUV,'rideau',.8);son(S.fin-.35,'rideau',.8);
 obj('lambrequin',{x:540,y:120,w:1240,z:40,rang:8,bombe:10});
 [150,540,930].forEach((x,i)=>obj('fauteuil',{x,y:SOL+130,w:330,z:120,rang:12}));
 // l'œil : assis derrière le fauteuil central (on ne voit que lui), il se lève pour partir
 const oeil=perso('oeil',{w:430,hj:330,x:540,sol:SOL+250,rang:11,z:100,d:{pas:1},k:[
   [.25,.35,{sol:SOL+30},'pose'],[.72,.7,{x:1420},'in'],[S.laquelle-.4,.01,{x:-420,sol:SOL+30}],[S.laquelle-.35,.8,{x:540},'out'],[S.laquelle+.6,.35,{sol:SOL+250},'pose'],
   [S.part+2.15,.28,{sol:SOL+20,s:1.05},'pose'],[S.part+2.6,.85,{x:1500},'in'],
   [S.pourquoi-.25,.01,{x:-420,s:1}],[S.change+.4,.01,{x:-420,sol:SOL+30}],[S.change+.5,.8,{x:540},'out'],[S.change+1.4,.35,{sol:SOL+250},'pose'],
   [S.croit+.05,.2,{sol:SOL+170},'out'],[S.croit+.25,.25,{sol:SOL+250},'pose'],
   [S.plusbas+.0,.25,{sol:SOL+20},'pose'],[S.plusbas+.3,.7,{x:1500},'in'],[S.plusbas+2.4,.01,{x:1480,sol:SOL+30}],[S.plusbas+2.7,.75,{x:540},'out'],[S.plusbas+3.6,.35,{sol:SOL+250},'pose']]});
 son(.28,'boing',.3);son(S.part+2.15,'boing',.45);son(S.plusbas,'boing',.35);
 obj('titre',{x:540,y:560,w:940,z:90,rang:9,r:-1.2,bombe:18,k:[[0,1.4,{r:-.4}]],sort:[S.laquelle-.12,0,-1100,.42]});
 // --- la phrase à recopier, devant le rideau
 obj('feuille',{x:540,y:640,w:960,z:130,rang:14,r:.4,entre:[S.laquelle+1.1,0,-1300,.5,'papier',.6],sort:[OUV-.25,0,-1400,.42]});
 obj('demande',{x:480,y:706,z:146,rang:15,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:.4,d:{p:0},de:S.laquelle+1.45,k:[[S.laquelle+1.5,2.4,{p:1},'lin']],sort:[OUV-.25,0,-1400,.42,null]});
 for(let i=0;i<42;i++)son(S.laquelle+1.52+i*.056+(i*7%5)*.004,'frappe',.12,(i%7-3)/12);
 souligne([[120,846],[330,840],[500,846],[660,841]],{e:9,rang:16,z:152,d:{p:0},k:[[S.phrase+1.0,.45,{p:1}]],a:OUV-.25});son(S.phrase+1.0,'crayon',.35);
 // --- la représentation : la page entre en scène, phrase après phrase
 const page=perso('page',{w:420,hj:210,x:1500,sol:SC+70,rang:4,z:0,a:S.change+.1,sens0:-1,de:OUV+.2,d:{tete:0},k:[[OUV+.35,.7,{x:540},'out'],[S.part+2.3,.25,{tete:9},'pose'],[S.pourquoi-.1,.2,{trepigne:.5}],[S.change-.4,.3,{trepigne:0,tete:0}],[S.plusbas+.3,.25,{tete:-9},'pose'],[S.plusbas+2.2,.3,{tete:0}]]});
 perso('page2',{w:420,hj:210,x:540,sol:SC+70,rang:4,z:0,de:S.change+.1,d:{tete:0},k:[[S.plusbas+.3,.25,{tete:-9},'pose'],[S.plusbas+.75,.45,{x:770,s:1.12,tete:0}]]});
 const bande=(n,y,t,w,te,r)=>obj(n,{x:540,y,w,z:70,rang:7,r,entre:[t,(n==='b2'?900:-900),-60,.38,'pose',.7],sort:[te,(n==='b2'?-1100:1100),-100,.34]});
 bande('b1',420,S.reste-.02,840,S.reste+1.5,-2);bande('b2',420,S.reste+1.66,840,S.part-.12,1.6);
 obj('b3',{x:540,y:440,w:960,z:90,rang:9,r:-1.5,entre:[S.part-.02,0,-900,.4,'clac',.8],k:[[S.part+2.1,.14,{s:1.06},'out'],[S.part+2.3,.25,{s:1}]],sort:[S.pourquoi+2.95,0,-1200,.45]});
 [['q1',345,735,-3,.05],['q2',700,885,2.4,.95],['q3',540,1045,-1.4,1.75]].forEach(([n,x,y,r,d],i)=>obj(n,{x,y,r,z:110+i*12,rang:10+i*.1,w:[560,680,900][i],entre:[S.pourquoi+d,i%2?800:-800,0,.34,'tampon',.6],sort:[S.change-.42,i%2?1100:-1100,0,.36,i?null:'papier']}));
 // --- on change UNE phrase : la fausse se déchire, la vraie se tape
 obj('neuve',{x:540,y:480,w:940,z:90,rang:9,r:1,entre:[S.change-.2,0,-1000,.45,'pose',.7],sort:[S.plusbas-.1,-1200,0,.4]});
 obj('neuvetxt',{x:470,y:480,z:104,rang:9.5,ajour:false,lettres:1,mat:{transparent:true,depthWrite:false},ombre:false,r:1,d:{p:0},de:S.change+.2,k:[[S.change+1.15,3.5,{p:1},'lin']],sort:[S.plusbas-.1,-1200,0,.4,null]});
 for(let i=0;i<40;i++)son(S.change+1.18+i*.087+(i*5%4)*.004,'frappe',.13,(i%7-3)/12);
 souligne([[110,676],[330,670],[560,676]],{e:11,rang:10,z:120,d:{p:0},k:[[S.change+4.7,.4,{p:1}]],a:S.plusbas-.1});son(S.change+4.7,'crayon',.35);
 obj('bulle',{x:540,y:930,w:900,z:140,rang:13,r:-1.6,entre:[S.croit+.85,1100,0,.38,'pose',.8],sort:[S.plusbas-.1,-1150,0,.36]});
 // --- il est reparti… mais plus bas
 obj('camille',{x:540,y:360,w:800,z:90,rang:9,r:-1,entre:[S.plusbas+.05,900,0,.38,'clac',.7],sort:[S.fin-.3,0,-1100,.4]});
 obj('essai1',{x:270,y:775,w:390,z:100,rang:10,r:-1.5,entre:[S.plusbas+1.0,-900,0,.36],sort:[S.fin-.3,-1000,0,.4,null]});
 obj('essai2',{x:270,y:905,w:390,z:110,rang:11,r:1.2,entre:[S.plusbas+1.6,-900,0,.36],sort:[S.fin-.3,-1000,0,.4,null]});
 obj('coupon',{x:540,y:600,w:900,z:150,rang:15,r:-1.5,entre:[S.fin+.12,0,-1200,.45,'pose',.8],k:[[S.fin+.9,2,{r:.6}]]});
 camera([[0,1.6,{zoom:1.06}],[S.laquelle,.5,{zoom:1}],[S.laquelle+1.6,3.2,{zoom:1.05,y:900}],[OUV-.1,.5,{zoom:1,y:960}],[S.reste,2.8,{zoom:1.08,y:880}],[S.part-.1,.4,{zoom:1,y:960}],[S.part+1.9,.3,{zoom:1.09,y:1020},'pose'],[S.pourquoi-.2,.5,{zoom:1,y:960}],[S.pourquoi+.2,2.4,{zoom:1.05}],[S.change-.3,.5,{zoom:1}],[S.change+1,3.6,{zoom:1.05,y:900}],[S.croit,.5,{zoom:1,y:960}],[S.croit+.8,1.6,{zoom:1.05}],[S.plusbas-.1,.4,{zoom:1}],[S.plusbas+1,2.6,{zoom:1.04}],[S.fin-.3,.5,{zoom:1}],[S.fin+.4,2,{zoom:1.05}]]);
}
