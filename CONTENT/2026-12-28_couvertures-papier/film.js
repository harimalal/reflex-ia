// Cinq couvertures papier : la n°i occupe la seconde [i, i+1[. Rendu : couverture --t i.5
import {obj,perso,aplat} from 'papier';
export const fond='#8cc5bc';
export default ()=>{const f=(i,q)=>({de:i,a:i+.999,...q});
 const decor=(i,haut,bas,sol=1300)=>{aplat(haut,4000,4000,f(i,{z:-60,rang:0}));aplat(bas,4600,900,f(i,{y:sol+350,z:-20,rang:2}))};
 const titre=(i,r=-1.2)=>obj('t'+i,f(i,{x:540,y:470,w:900,z:120,rang:20,r,bombe:18}));
 const marche=(i,x,v)=>[[i,1,{x:x+v/2},'lin']];
 // 7 : une presse, trois affiches de marque qui sortent en marchant
 decor(0,'#8cc5bc','#5f9f93');titre(0);
 obj('presse',f(0,{x:290,y:1030,w:560,z:80,rang:8}));
 [[600],[775],[950]].forEach(([x],n)=>perso('c'+n,f(0,{w:168,hj:150,x:x-230,sol:1370+n*14,z:100+n*20,rang:10+n,sens0:1,k:marche(0,x,460)})));
 // 7b : le rouleau change les couleurs, la mise en page ne bouge pas
 decor(1,'#8fb4dc','#5b87bb');titre(1,1);
 obj('vieux',f(1,{x:540,y:1080,w:700,z:20,rang:5,r:0,bombe:0}));obj('neuf',f(1,{x:540,y:898,w:700,z:26,rang:6,bombe:0}));
 obj('rouleau',f(1,{x:560,y:1455,w:700,z:120,rang:12,r:0}));
 // 27 : l'ordi est fermé, ses jambes courent
 decor(2,'#f3cf6b','#d8a53a');titre(2);
 perso('ordi',f(2,{w:820,hj:500,ecart:75,enfonce:170,x:230,sol:1440,z:90,rang:8,k:marche(2,540,620)}));
 obj('zz',f(2,{x:830,y:790,w:260,z:130,rang:12,r:8}));
 // 27 non-codeurs : le perroquet répète la même consigne
 decor(3,'#eda9b6','#cf7689',1380);titre(3,1);
 obj('perroquet',f(3,{x:330,y:1090,w:570,z:80,rang:8,r:0}));
 [[850,800,-4],[850,1020,3],[850,1240,-3]].forEach(([x,y,r],n)=>obj('b'+n,f(3,{x,y,w:390,z:100+n*12,rang:12+n,r})));
 // 28 : huit marches, on est sur la première
 decor(4,'#c3b2e2','#8f78c0',1500);titre(4);
 for(let n=1;n<=8;n++){const w=n==1?296:112,H=88*n+500,x=n==1?148:296+112*(n-2)+56;obj('m'+n,f(4,{x,y:1500-88*n+H/2,w,z:20+n,rang:4+n*.1,bombe:0}))}
 perso('oeil',f(4,{w:250,hj:210,x:150,sol:1425,z:110,rang:12,sens0:1}));
};
