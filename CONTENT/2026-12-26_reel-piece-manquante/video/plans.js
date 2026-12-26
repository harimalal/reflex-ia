/* Les plans. t = temps du film, déjà au pas de 1/12 s. Les instants d'action (AC) servent à l'image ET aux bruitages. */
const HX=PCX,HY=PCY,C0=TL.couv,TKK=640/1220;
const AC={pop:C0+.50,ouvre:M('s9','deux')-.10,cadre:S('s5')+.10,retire:M('s5','retirent')-.12,zoom:S('s6')-.12,oeil:S('s6')+.45,signe:M('s9b','signés')-.08,
  assis:i=>S('s11b')-.05+i*.215,salut:S('s11b')+1.12,sort:S('s11c')+.38,jaillit:S('s11d')+.22,tombe:M('s13',"s'oublie")-.14,clic:E('s14')+.42,tourne:M('s14','et')-.05};
AC.pieces=i=>S('s4')-.05+i*(AC.cadre-.42-S('s4')+.05)/9+.26;
const rebond=(u,a=1,f=9,d=2.4)=>u<0?0:Math.sin(u*f)*Math.exp(-u*d)*a;
const bloc=(t,...p)=>{let r=p[0][1];for(const [a,n] of p)if(t>=a-1e-6)r=n;return r};           // pose tenue jusqu'à la suivante
function trouPath(){g.beginPath();PZ.trou.forEach((p,i)=>i?g.lineTo(p[0]/K,p[1]/K):g.moveTo(p[0]/K,p[1]/K));g.closePath()}
let miniEnv=null;
const MUR=()=>cam(1.24,540,900,527,1025);
function tour(n,r=0,dx=0,o={}){sprite(n,HX+dx,1585,0,{k:TKK*1.04,r,sol:.13,s:5,...o})}
function effort(u){                                        // image 0 : ça force déjà
  const p=cl(u/.5),q=Math.floor(u*12)%4;const sx=[-9,7,10,-6][q],ry=[-.05,.03,.06,-.02][q];
  piece(HX+10+sx,HY+mix(44,74,p)+[0,7,2,9][q],1.07+.03*p,-.05+ry);tour(q%4<2?'tourA':'tourD',ry*.55,sx*.4,{sy:[1,.975,1,.985][q]})}
/* les deux lignes restent du début à la fin ; chacune tressaute quand la voix la dit */
/* mur prolongé vers le haut, en miroir, quand la caméra descend */
function haut(n){const im=IM[`f_${n}_0`];g.save();g.scale(1,-1);g.drawImage(im,0,0,im.width,im.height*.2,-4,-1,1088,1088*im.height/im.width*.2);g.restore()}
function promesse(t){const a=t-S('s1'),b=t-S('s1b'),ha=a>0?Math.abs(rebond(a,15,11,3)):0,hb=b>0?Math.abs(rebond(b,20,11,3)):0;lettres('h1',512,300-ha,99,0);papier(512,415-hb,905,116,{seed:9,a:4,r:b>0?rebond(b,.03,12,3):0});lettres('h2',512,421-hb,99,0)}
const PLANS=[
{n:'couv',a:0,f(){couverture(window.COUV||1)}},
{n:'accroche',a:C0,f(t){const u=t-AC.pop,k=io(cl((t-C0+.085)/.34));cam(mix(1.02,1.24,k),540,900,mix(540,527,k),mix(1290,1025,k));haut('mur_trou');fond('mur_trou');
  if(u<0)effort(t-C0);
  else{const k=out3(cl(u/.25)),b=rebond(u,1,8,1.0);piece(HX+12+b*58,HY+mix(74,150,k)+(u<.09?-26:0),mix(1.10,1.20,k),-.13*k+b*.15);tour(u>1.0&&u<1.17?'tourF':'tourB',b*.085,b*20,{sy:u<.09?1.03:u<.18?.95:1})}
  fin();promesse(t)}},
{n:'courrier',a:()=>S('s2')-.12,f(t){const a=S('s2')-.12,k=Math.floor((t-a)/.25)%6;cam(1.20,540,1010,540,1010);fond(['bureau_a','bureau_c','bureau_a','bureau_b','bureau_b','bureau_c'][k]);fin();
  const jet=(t0,i,dir)=>{const u=(t-t0-i*.10)/.62;if(u<0||u>1)return;const x=540+dir*(385+u*(300+i*24)),y=900-760*u+420*u*u-i*26;g.save();g.translate(x,y);g.rotate(dir*(u*2.6+i));const s=.34;g.shadowColor='rgba(70,36,30,.3)';g.shadowBlur=18;g.shadowOffsetX=14;g.shadowOffsetY=16;const im=IM.s_env;g.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s);g.restore()};
  for(let i=0;i<5;i++){jet(M('s2','cinq')-.1,i,i%2?1:-1);jet(M('s2','cinq',1)-.1,i,i%2?-1:1)}
  for(let i=0;i<4;i++)jet(a+.25+i*.32,0,i%2?1:-1);
  lettres('m1',512,300,t,M('s2','cinq')-.05,{pas:.03});lettres('m2',512,450,t,M('s2','cinq',1)-.05,{pas:.03,dy:110})}},
{n:'mille',a:()=>S('s3')-.08,f(t){const a=S('s3')-.08;champ(io(cl((t-a-.18)/.80)));
  const t0=M('s3','mille')-.12;if(t>=t0){const e=out3(cl((t-t0)/.2));papier(512,430+(1-e)*-60,880,190,{seed:9,a:6});lettres('r1',512,440,t,t0,{pas:.02})}}},
{n:'rien',a:()=>E('s3')+.22,f(t){const a=E('s3')+.22,u=t-a;cam(1.24,540,1000,540,1030);                 // espoir, puis plus rien
  fond(bloc(u,[0,'boite_c'],[.42,'boite'],[.68,'boite_b'],[.93,'boite']));fin();etiquette(['≈ 0,1 % de réponses'],512,310,t,a+.05,{t:70,seed:4,cc:['#B5431F']})}},
{n:'atelier',a:()=>S('s4')-.1,f(t){const z=1.12,tr=AC.retire;cam(z,540,900,540,848);const c5=(t-AC.cadre)/.30;
  if(t<tr){fond('mur_nu');const ord=['00','20','02','22','10','01','21','12','11'];let bas=0;
    ord.forEach((k,i)=>{const p=PZ.pieces.find(p=>''+p.c+p.r==k),u=(t-AC.pieces(i)+.26)/.33;if(u<0)return;if(u>=.75&&u<1.05)bas=1;const c=chute(u),cx=(p.x+p.w/2)/K,cy=(p.y+p.h/2)/K,s=mix(1.9,1,c)*(u>=1&&u<1.25?.985:1),im=IM['p_'+k];g.save();g.translate(mix(cx+(h01(i,2)-.5)*700,cx,c)+j(70+i,.5),mix(cy-620,cy,c)+j(80+i,.5));g.rotate((1-c)*(h01(i,3)-.5)*2);const w=im.width/K*s,h=im.height/K*s;g.drawImage(im,-w/2,-h/2,w,h);g.restore()});
    if(c5>=0){const c=chute(c5),q=PZ.cadre_png,x=(q[0]+q[2]/2)/K,y=(q[1]+q[3]/2)/K,s=mix(1.5,1,c),w=q[2]/K*s,h=q[3]/K*s;if(c5>.7&&c5<1.1)bas=2;g.save();g.translate(x,mix(y-500,y,c));g.rotate((1-c)*.12);g.drawImage(IM.cadre,-w/2,-h/2,w,h);g.restore()}
    sprite('curieux',205,1506,380,{s:7,hop:bas*13,sy:bas?1.02:1});sprite(c5>.4?'surpris':(Math.floor((t-S('s4'))/.42)%3==2?'surpris':'montre'),868,1506,590,{s:8,hop:bas*9,sx:c5>.4?1:1})}
  else if(t<tr+.42){const u=t-tr,k=out3(cl((u-.16)/.2)),d=Math.floor(u*12)%2;fin();cam(2.25,HX,HY,540,800);fond('mur_trou');piece(HX+(d?3:-3)*(1-k)+k*16,HY+(d?4:0)+k*70,1+.10*cl(u/.16)+k*.06,(d?.03:-.03)*(1-k)-.10*k)}   // plan serré : la pièce se décolle
  else{const u=t-tr-.42,k=Math.floor(u*6)%2,x=HX-70+u*350;fond('mur_trou');piece(x+12,1500-428-66-(k?14:0),1.0,.10+(k?.05:-.03));sprite(k?'pas2':'pas1',x,1506-(k?6:0),470,{s:7});sprite('marche',x-440,1506,590,{s:8,hop:k?16:0,r:k?.045:-.02})}
  fin()}},
{n:'trou',a:()=>AC.zoom,f(t){const k=io(cl((t-AC.zoom)/.60)),z=mix(1.12,3.15,k);cam(z,mix(540,HX,k),mix(900,HY,k),540,mix(848,870,k));fond('mur_trou');
  const u=t-AC.oeil;if(u>0){const m=out3(cl(u/.33)),pr=out3(cl((u-.95)/.3));const n=bloc(u,[0,'oeil'],[.50,'oeil_b'],[.67,'oeil'],[.95,'oeil_c'],[1.75,'oeil_b'],[1.92,'oeil_c']);
    g.save();trouPath();g.clip();g.fillStyle='#74B9D6';g.fillRect(HX-400,HY-400,800,800);const im=IM[`f_${n}_${F%3}`],w=1080/3.15*mix(1,1.17,pr),h=w*im.height/im.width;g.drawImage(im,HX-w*.53+j(90,.4)+Math.sin(u*2.6)*6,HY-h*.415+(1-m)*330+rebond(u-.33,5,14,5),w,h);
    g.beginPath();g.rect(HX-400,HY-400,800,800);PZ.trou.forEach((p,i)=>i?g.lineTo(p[0]/K,p[1]/K):g.moveTo(p[0]/K,p[1]/K));g.closePath();g.shadowColor='rgba(50,18,28,.85)';g.shadowBlur=26*z;g.shadowOffsetX=9*z;g.shadowOffsetY=11*z;g.fillStyle='#3a1722';g.fill('evenodd');g.restore()}
  fin()}},
{n:'carte',a:()=>S('s7')-.1,f(t){const a=S('s7')-.1,u=t-a,c=chute(u/.36),tl=rebond(u-.3,.02,8,2)+(Math.floor(u/.5)%2?.006:-.004);
  cam(1.10,540,900,540,900+(1-c)*640);g.translate(540,1400);g.rotate(tl);g.translate(-540,-1400);const pb=Math.floor(u/.42)%2;{const im=IM.f_carte_0;g.save();g.scale(1,-1);g.drawImage(im,0,0,im.width,im.height*.27,-4,-1,1088,1088*im.height/im.width*.27);g.restore()}fond(pb?'carte_b':'carte');
  const m=[['La pièce',M('s7','La'),96],['manquante',M('s7','manquante'),104],['pour que votre site',M('s7','pour'),74],['fasse déclic.',M('s7','fasse'),92]];let y=708;
  m.forEach(([s,t0,sz],i)=>{y+=i?[0,104,100,104][i]:0;const q=(t-t0+.06)/.17;if(q<0)return;g.save();g.translate(535+j(95+i,.7),y+j(99+i,.6));g.rotate(-.006+j(97+i,.002));const e=1+.10*(1-cl(q));g.scale(e,e);txt(s,0,0,sz,i==3||i==1?'#C24E28':ENC);g.restore()});fin()}},
{n:'relance',a:()=>S('s8')-.12,f(t){const a=S('s8')-.12,u=chute((t-a)/.40),tj=M('s8',"J'ai")-.08;cam(1,540,960);fond('mur_jaune');fin();
  const vib=t>tj&&t<tj+.45?(F%2?9:-9):0,im=IM.s_tel,h=1190,w=h*im.width/im.height,cx=512+vib,y0=212+(1-u)*1300;
  g.save();g.translate(cx,y0+h/2);g.rotate(-.025+vib*.0022);g.shadowColor='rgba(70,36,30,.32)';g.shadowBlur=40;g.shadowOffsetX=34;g.shadowOffsetY=30;g.drawImage(im,-w/2,-h/2,w,h);g.shadowColor='transparent';
  const sx=-w/2+w*.215,sw=w*.545,sy=-h/2+h*.185;
  if(t>a+.42){const e=out3(cl((t-a-.42)/.2)),bo=Math.floor(t*5)%2;g.save();g.translate(sx+sw/2,sy+215);g.scale(.8+.2*e,.8+.2*e);g.beginPath();g.roundRect(-sw/2,-215,sw,450,26);g.clip();const f=IM[`f_mur_nu_${F%3}`];g.drawImage(f,0,1050,1300,1200,-sw/2,-215,sw*1.25,470);piece(4,-86-bo*14,.76,bo?.14:.04);const q=IM.s_fier,hh=265*(bo?1.02:.98);g.drawImage(q,-hh*q.width/q.height/2,232-hh-(bo?14:0),hh*q.width/q.height,hh);g.restore()}
  g.restore();
  if(t>=tj){const e=chute((t-tj)/.28);papier(556,1120,720,176,{seed:6,a:6,c:'#E27A52',r:-.02,dans:()=>{g.scale(.6+.4*e,.6+.4*e);txt("J'ai la pièce.",0,35,108,'#FFF8EA')}})}}},
{n:'source',a:()=>S('s10')-.1,f(t){const a=S('s10')-.1;cam(1.16,520,1000,520,1000);fond('micro_nu');const n=Math.floor((t-a)*7)%5;   // les ondes partent du micro
  OND.forEach(([c,k,x,y,w,h],i)=>{if(n<=k)return;const e=n==k+1?1.05:1;g.drawImage(IM['s_onde'+c+k],x-w*(e-1)/2,y-h*(e-1)/2,w*e,h*e)});
  fin();etiquette(['Émile Geeraert (Hexa)','chaîne YouTube opensource'],512,345,t,a+.12,{t:66,tt:[72,50],seed:5,cc:['#B5431F',ENC]})}},
{n:'deux',a:()=>S('s9')-.08,f(t){const a=S('s9')-.08;cam(1,540,960);fond('mur_eau');fin();const top=AC.ouvre;
  const ev=(n,x,y,w,r,s,sy=1)=>{const im=IM['s_'+n],h=w*im.height/im.width;g.save();g.translate(x+j(110+s,1.5),y+j(111+s,1.5));g.rotate(r+j(112+s,.008));g.scale(2-sy,sy);g.shadowColor='rgba(40,60,55,.36)';g.shadowBlur=30;g.shadowOffsetX=20;g.shadowOffsetY=22;g.drawImage(im,-w/2,-h,w,h);g.restore()};
  const c1=chute((t-a)/.25),c2=chute((t-a-.08)/.25),o=t>=top,v=t-top;ev('env',282,1250-(1-c1)*1000,480,-.05+(o?rebond(v,.05,16,4):0),1);
  ev(o?'envO':'env',770,1250-(1-c2)*1000-(o?Math.abs(rebond(v,60,11,3.4)):0),480,.05+(o?rebond(v,.06,13,3):0),2,!o&&t>top-.12?.90:o&&v<.12?1.08:1);
  const e=out3(cl((t-a-.10)/.2));papier(512,400-(1-e)*60,800,250,{seed:9,a:6});lettres('r2',512,410,t,a+.15,{pas:.03});etiquette(['avant : 1 sur 1 000'],512,632,t,top-.17,{t:66,seed:7})}},
{n:'signes',a:()=>S('s9b')-.08,f(t){const a=S('s9b')-.08,s=AC.signe,v=t-s,n=bloc(t,[a,'trois'],[a+.25,'trois_c'],[s,'trois_b'],[s+.25,'trois'],[s+.42,'trois_c'],[s+.59,'trois_b'],[s+.92,'trois'],[s+1.09,'trois_c'],[s+1.26,'trois_b']);
  const h=n=='trois_b'?14:0;cam(1.14,540,1000,540,1128);fond(n);fin();lettres('c3',512,320,t,a+.05,{pas:.025});lettres('c4',512,515,t,s,{pas:.03,dy:120})}},
{n:'reves',a:()=>S('s11')-.1,f(t){const a=S('s11')-.1,der=AC.assis(4)+.30;let bas=rebond(t-a,16,10,2.6);for(let i=0;i<5;i++){const u=t-AC.assis(i)-.25;if(u>0&&u<.17)bas+=6}   // geste 1 : ils s'assoient un par un
  cam(1.16,545,960,540,1050+bas);
  if(t<der){fond('nuage_vide');for(let i=0;i<5;i++){const u=(t-AC.assis(i))/.30;if(u<0)continue;const [x,y,w,h]=CLI[i],c=chute(u),fi=u>=1;g.save();g.translate(x+w/2,y+h);const q=u<.62?1.05:u<1?.92:1;g.scale(2-q,q);g.shadowColor='rgba(110,70,60,.30)';g.shadowBlur=18;g.shadowOffsetX=fi?14:30;g.shadowOffsetY=fi?10:34;{const im=IM['s_vol'+i],ww=h*1.02*im.width/im.height;g.drawImage(im,-ww/2,-h*1.01-(1-c)*760,ww,h*1.02)}g.restore()}}
  else fond(Math.floor((t-der)/.25)%2?'nuage':'nuage_b');
  fin();if(t<S('s11b')-.10)lettres('t1',512,340,t,a+.05,{pas:.025});geste('n1','5 noms, pas plus',t,S('s11b')-.10)}},
{n:'objet',a:()=>S('s11c')-.1,f(t){const v=t-AC.sort,av=cl((t-AC.sort+.17)/.17),o=v>=0;cam(1.10,540,965,540,1010);   // geste 2 : le bonbon quitte sa case
  g.save();if(!o&&av>0)g.translate((F%2?3:-3),0);if(o)g.translate(0,rebond(v,7,16,5));fond(o?'coffret':'coffret_plein');g.restore();
  if(o){const p=cl(v/.62),x=BON[0]+(p*p)*60+rebond(v,6,20,3),y=BON[1]-(p<.35?-out3(p/.35)*-150:150+((p-.35)/.65)**2*1250),s=1+.75*out3(cl(p/.5)),im=IM.s_bonbon,w=BON[2]*s;g.save();g.translate(x,y);g.rotate(p*1.6);g.shadowColor='rgba(70,36,30,.35)';g.shadowBlur=30;g.shadowOffsetX=30*s;g.shadowOffsetY=36*s;g.drawImage(im,-w/2,-w/2,w,w);g.restore()}
  fin();geste('n2','un coffret, une case vide',t,S('s11c')-.04)}},
{n:'relancer',a:()=>S('s11d')-.1,f(t){const a=S('s11d')-.1,v=t-AC.jaillit;cam(1,540,960);fond('mur_lilas');fin();       // geste 3 : la pièce jaillit de l'enveloppe
  const e=chute((t-a)/.30),im=IM.s_envN,w=790,h=w*im.height/im.width,x0=512-w/2,sq=v>-.17&&v<0?.93:v>=0&&v<.12?1.05:1,y0=590+(1-e)*1200;
  g.save();g.translate(512,y0+h);g.scale(2-sq,sq);g.translate(-512,-(y0+h));
  g.save();g.shadowColor='rgba(60,36,70,.34)';g.shadowBlur=36;g.shadowOffsetX=26;g.shadowOffsetY=26;g.drawImage(im,x0+j(120,1),y0+j(121,1),w,h);g.restore();
  if(v>-.17){const p=v<0?0:cl(v/.42),py=mix(y0+h*.62,y0+h*.18,p<1?1.12*out3(p)-(p>.6?(p-.6)*.3:0):1)+(p>=1?rebond(v-.42,10,9,1.5):0);g.save();g.beginPath();g.moveTo(-50,-50);g.lineTo(1130,-50);g.lineTo(1130,y0+h*.385);g.lineTo(x0+w*.955,y0+h*.385);g.lineTo(x0+w*.57,y0+h*.655);g.quadraticCurveTo(x0+w*.5,y0+h*.60,x0+w*.43,y0+h*.655);g.lineTo(x0+w*.045,y0+h*.385);g.lineTo(-50,y0+h*.385);g.closePath();g.clip();piece(512,py,1.38,-.10+rebond(v,.28,8,2));g.restore()}
  g.restore();geste('n3','la pièce, en relance',t,S('s11d')-.02)}},
{n:'usure',a:()=>S('s12')-.1,f(t){const a=S('s12')-.1;cam(1.36,540,700,540,960);fond('mur_nu');fin();const n=Math.floor(cl((t-a)/.70)*24);let i=0;const w=240;
  for(let r=0;r<6;r++)for(let c=0;c<4;c++,i++){if(i>n)continue;const age=cl((n-i)/16)*.9+cl((t-a-.70)/.35)*.5;tuile(38+(c+.5)*251,660+r*250,i==n?w*1.15:w,(h01(i,4)-.5)*.11+(t-a>.95?rebond(t-a-.95,.05*(i%2?1:-1),9,2):0),cl(1-age),i)}
  papier(512,345,820,350,{seed:15,a:6,c:'#D9653C'});lettres('u0',512,270,99,0);lettres('u',512,425,t,a+.05,{pas:.025,dy:90})}},
{n:'gros',a:()=>S('s12b')-.1,f(t){const a=S('s12b')-.1,p=M('s12b','plus')-.1,n=bloc(t,[a,'gros'],[a+.25,'gros_c'],[p,'gros'],[p+.12,'gros_b'],[p+.75,'gros'],[p+.92,'gros_b']);   // réservé aux très gros clients
  cam(1.12,540,1010,540,962);fond(n);tuile(563,1269,212,j(181,.02),1,0,0);fin();etiquette(['le puzzle : pour tes','plus gros clients'],512,318,t,a+.05,{t:78,seed:8,cc:[ENC,'#B5431F']})}},
{n:'oubli',a:()=>S('s13')-.1,f(t){const tb=AC.tombe;cam(1,540,960);fond('mur_jaune');fin();let i=0;const im=IM.s_env;                 // tous les messages se décrochent d'un coup
  for(let r=0;r<6;r++)for(let c=0;c<4;c++,i++){const d=Math.max(0,t-tb-h01(i,9)*.16),av=t>tb-.17&&t<tb+.16?(F%2?.05:-.05):0,w=268,h=w*im.height/im.width,x=26+(c+.5)*257,y=205+r*262+3300*d*d,e=chute((t-S('s13')+.22-i*.012)/.2);if(y>2150)continue;
    g.save();g.translate(x+j(200+i,1)+d*(h01(i,7)-.5)*300,y-(1-e)*60);g.rotate((h01(i,4)-.5)*.16+av+d*(h01(i,8)-.5)*6);g.shadowColor='rgba(70,36,30,.30)';g.shadowBlur=16;g.shadowOffsetX=12+d*30;g.shadowOffsetY=13+d*30;g.drawImage(im,-w/2,-h/2,w,h);g.restore()}}},
{n:'manque',a:()=>S('s13b')-.1,f(t){const u=t-S('s13b')+.1,q=Math.floor(u*12)%4,pas=cl(u/.25);cam(2.0,HX,HY+95,520,1010);fond('mur_trou');   // de travers : elle ne rentre pas
  const cog=u%.58,ch=cog<.17?-16:cog<.25?10:0;piece(HX+8+[-4,3,5,-3][q],HY+mix(170,118,out3(pas))+ch+[0,3,-2,2][q],1.13,-1.38+[-.03,.03,.04,-.02][q]+(cog<.17?.06:0));
  tour(cog<.17?'tourD':(u>.9&&u<1.07?'tourF':'tourB'),[-.01,.012,.018,-.01][q],[-3,3,4,-3][q]);fin()}},
{n:'clic',a:()=>S('s14')-.1,f(t){const tc=AC.clic,u=t-tc,a=S('s14')-.1,ro=AC.tourne;cam(1.15,540,900,527,987);
  if(u<0){fond('mur_trou');const p=cl((u+.34)/.34),q=p*p,d=Math.floor((t-a)*12)%4,m=1-q,v=t-ro,rr=v<0?-1.38:v<.17?-1.5:mix(-1.38,-.06,chute((v-.17)/.42)),bas=v>-.05&&p==0?34*cl(v/.17):0;
    piece(HX+m*(14+[-4,5,6,-3][d]),HY+m*(118+bas+[0,8,3,9][d])+(p>0&&p<.3?18:0),mix(1.15,1.0,q),rr*m+m*[-.03,.02,.04,-.02][d]);tour(p>0||(v<0&&d<2&&t-a>.9)?'tourD':(v>.62&&v<.80||t-a>.5&&t-a<.68?'tourF':'tourB'),[-.01,.012,.018,-.01][d]*m,[-4,3,4,-3][d]*m,{sy:p>0&&p<.4?.95:1})}
  else{if(u<.09)g.translate(4,7);else if(u<.17)g.translate(-3,-4);fond('mur_plein');
    const v=u-.25;if(v<0)tour('tourC',0,0,{sy:u<.09?.95:1.02});
    else{const c=v%.66,hop=c<.46?Math.sin(c/.46*Math.PI)*92:0,bb=c>=.46;
      if(hop>8){sprite('applaud',HX,1585,0,{k:TKK*1.04,sol:.13,s:5});sprite('saut',HX,1585-736*TKK*1.04+14,0,{k:TKK*1.04,hop,sol:0,s:6,r:(Math.floor(v/.66)%2?-1:1)*.08*hop/92})}
      else tour('tourC',0,0,{sy:bb&&c<.55?.95:1})}}
  fin();lettres('pz',512,322,t,M('s14','PUZZLE')-.1,{pas:.04,s:.94});etiquette(['en commentaire'],512,455,t,M('s14','en')-.05,{t:58,seed:12})}}
];
function champ(q){const CX=12.5*43.2,CY=20.5*46,z=Math.exp(mix(Math.log(9.5),0,q));cam(1.36,540,700,540,960);fond('mur_eau');fin();
  cam(z,CX,CY,mix(540,CX,q),mix(900,CY,q));
  if(!miniEnv){miniEnv=document.createElement('canvas');miniEnv.width=300;miniEnv.height=220;miniEnv.getContext('2d').drawImage(IM.s_env,0,0,300,220)}
  for(let r=0;r<40;r++)for(let c=0;c<25;c++){if(r==20&&c==12)continue;const x=(c+.5)*43.2,y=(r+.5)*46+20;if(Math.abs(x-CX)>620/z+60||Math.abs(y-CY)>1100/z+60)continue;
    g.save();g.translate(x+(h01(c,r)-.5)*3,y+(h01(r,c)-.5)*4);g.rotate((h01(c*3,r)-.5)*.16+(h01(F,c+r*25)-.5)*.04);g.fillStyle='rgba(60,60,60,.16)';g.fillRect(-16,-11,37,28);g.drawImage(miniEnv,-20,-15,40,30);g.restore()}
  const s=mix(44,150,q),im=IM.s_envO;g.save();g.translate(CX,CY+18);g.rotate(j(61,.03)+(F%6<2?.06:0));g.shadowColor='rgba(70,36,30,.45)';g.shadowBlur=12*z**.3;g.shadowOffsetX=5;g.shadowOffsetY=6;g.drawImage(im,-s/2,-s*.6,s,s*im.height/im.width);g.restore();fin()}
function tuile(x,y,w,ro,sat,i,omb=1){const im=IM[`f_mur_trou_${F%3}`],q=PZ.cadre,k=im.width/PZ.W,sx=(q[0]-2)*k,sy=(q[1]-2)*k,sw=(q[2]-q[0]+4)*k,sh=(q[3]-q[1]+4)*k;g.save();g.translate(x+j(130+i,.8),y+j(150+i,.8));g.rotate(ro);
  if(omb){g.shadowColor='rgba(40,50,70,.36)';g.shadowBlur=12;g.shadowOffsetX=7;g.shadowOffsetY=8;g.fillStyle='#C9683F';g.fillRect(-w/2+5,-w/2+5,w-10,w-10);g.shadowColor='transparent'}g.filter=`saturate(${sat}) brightness(${mix(1.18,1,sat)}) contrast(${mix(.72,1,sat)})`;g.drawImage(im,sx,sy,sw,sh,-w/2,-w/2,w,w);g.restore()}
function geste(n,s,t,t0){const e=out3(cl((t-t0)/.2));if(t<t0)return;let z=70;const L=()=>{g.font=`${z}px Baloo`;return g.measureText(s).width};while(L()>690)z-=2;const w=L()+230;papier(512,350-(1-e)*60,w,180,{seed:n.charCodeAt(1),a:6,dans:()=>txt(s,68,z*.34,z)});lettres(n,512-w/2+88,352,t,t0+.05,{s:.72})}
/* Couvertures : 1 = l'image 0 avec les deux lignes ; 2 = le client par le trou ; 3 = la pièce seule en très grand */
function grandTitre(y){papier(540,y,960,590,{seed:27,a:7});lettres('q1',540,y-205,99,0,{s:.72});lettres('q2',540,y-68,99,0,{s:.93});lettres('q3',540,y+72,99,0,{s:.88});lettres('q4',540,y+208,99,0,{s:.85})}
function couverture(n){
  if(n==1){cam(1.02,540,900,540,1290);haut('mur_trou');fond('mur_trou');effort(0);fin();grandTitre(590)}
  if(n==2){cam(2.2,HX,HY,540,1270);fond('mur_trou');g.save();trouPath();g.clip();const im=IM.f_oeil_c_0,w=1080/2.95,h=w*im.height/im.width;g.drawImage(im,HX-w*.53,HY-h*.415,w,h);g.beginPath();g.rect(HX-400,HY-400,800,800);PZ.trou.forEach((p,i)=>i?g.lineTo(p[0]/K,p[1]/K):g.moveTo(p[0]/K,p[1]/K));g.closePath();g.shadowColor='rgba(50,18,28,.85)';g.shadowBlur=60;g.shadowOffsetX=21;g.shadowOffsetY=26;g.fillStyle='#3a1722';g.fill('evenodd');g.restore();fin();grandTitre(590)}
  if(n==3){cam(1,540,960);fond('mur_jaune');fin();piece(540,1170,1.95,-.12);sprite('fier',810,1700,400,{s:7});sprite('surpris',240,1700,560,{s:8});grandTitre(590)}
}
PLANS.forEach(p=>p.t0=typeof p.a=='function'?p.a():p.a);
window.REEL={total:TL.total,plans:PLANS.map(p=>[p.n,+p.t0.toFixed(2)])};
window.__setTime=t=>{T=t;F=Math.floor(t*12+1e-6);const q=F/12;g.setTransform(1,0,0,1,0,0);g.filter='none';g.globalAlpha=1;g.clearRect(0,0,W,HT);const p=t<C0?PLANS[0]:PLANS.slice(1).filter(p=>q>=p.t0-1e-6||p.t0<=C0).pop();if(p.n=='couv')F=0;window.SY={manque:1515,clic:1562,atelier:1545,objet:1555}[p.n];p.f(q);sousTitre(q)};
window.__ready.then(()=>window.__setTime(0));

/* Bruitages : un geste = un son. [instant, son, volume, panoramique] */
window.EVENTS=(()=>{const e=[],a=(t,n,v=1,x=0)=>e.push([+t.toFixed(3),n,v,x]);
  for(let i=0;i<4;i++)a(C0+.04+i*.12,'frotte',.5);a(AC.pop,'arrache',1.1);a(AC.pop+.17,'pas',.5);
  const mots=(t,n,pas,v=.42)=>{for(let i=0;i<n;i++)a(t+i*pas+.2,'plop',v,(i/n-.5)*.9)};
  a(S('s1')+.02,'plop',.4);a(S('s1b')+.02,'plop',.6);a(S('s1b')+.16,'pas',.4);const b=S('s2')-.12;for(let i=0;i<4;i++)a(b+.25+i*.32,'papier',.45,i%2?.6:-.6);[0,1].forEach(k=>{const t=M('s2','cinq',k)-.1;for(let i=0;i<5;i++)a(t+i*.10,'papier',.6,i%2?.6:-.6);mots(t+.05,k?9:6,.03,.34)});
  a(S('s3')+.12,'souffle',.8);mots(M('s3','mille')-.12,7,.02,.36);a(E('s3')+.24,'papier',.4);a(E('s3')+.22+.68,'soupir',.55);
  for(let i=0;i<9;i++)a(AC.pieces(i),'galet',.75,(h01(i,2)-.5)*.8);a(AC.cadre+.20,'bois',1.1);a(AC.retire+.02,'arrache',.95);for(let i=0;i<5;i++)a(AC.retire+.42+i*.167,'pas',.45,-.2+i*.12);
  a(AC.zoom+.05,'souffle',.55);a(AC.oeil+.02,'couic',.55);a(AC.oeil+.5,'cil',.5);a(AC.oeil+.95,'oh',.5);
  a(S('s7')-.1,'papier',.8);['La','manquante','pour','fasse'].forEach(w=>a(M('s7',w),'crayon',.5));
  a(S('s8')-.05,'souffle',.4);a(S('s8')+.30,'galet',.4);const tj=M('s8',"J'ai")-.08;a(tj,'vibre',.7);a(tj+.17,'papier',.5);
  for(let k=0;k<2;k++)for(let i=1;i<4;i++)a(S('s10')-.1+(k*5+i)/7,'plop',.22,i%2?.5:-.5);
  a(S('s9')+.08,'galet',.5,-.4);a(S('s9')+.16,'galet',.5,.4);mots(S('s9')+.07,5,.03,.34);a(AC.ouvre,'ouvre',.9,.3);
  mots(S('s9b')-.03,8,.025,.34);a(AC.signe,'couic',.45);mots(AC.signe,6,.03,.4);a(AC.signe+.25,'pas',.7);a(AC.signe+.59,'couic',.35);a(AC.signe+.92,'pas',.7);a(AC.signe+1.26,'couic',.3);
  mots(S('s11')-.05,8,.025,.34);for(let i=0;i<5;i++)a(AC.assis(i)+.2,'pouf',.75,-.7+i*.35);a(AC.sort,'arrache',.7);a(AC.sort+.35,'souffle',.4);a(S('s11d')+.10,'papier',.5);a(AC.jaillit,'ouvre',.8);a(AC.jaillit+.05,'couic',.35);
  for(let i=0;i<24;i+=2)a(S('s12')-.1+i*.029,'galet',.34,(i%4-1.5)*.4);a(M('s12b','plus')-.1,'couic',.3);a(M('s12b','plus')+.02,'pouf',.5);
  for(let i=0;i<14;i++)a(S('s13')-.2+i*.018,'papier',.16,(i%4-1.5)*.4);for(let i=0;i<12;i++)a(AC.tombe+h01(i,9)*.16+i*.02,'papier',.45,(i%4-1.5)*.4);
  for(let i=0;i<3;i++)a(S('s13b')-.1+.02+i*.58,'frotte',.8);mots(M('s14','PUZZLE')-.1,6,.04,.5);a(AC.tourne+.2,'frotte',.8);
  a(AC.clic-.30,'monte',.5);a(AC.clic,'clic',1.5);for(let i=0;i<2;i++){a(AC.clic+.25+i*.66,'couic',.35);a(AC.clic+.25+i*.66+.46,'pas',.7)}
  return e.filter(x=>x[0]<TL.total-.05).sort((p,q)=>p[0]-q[0])})();
window.MUSIQUE={debut:C0,silences:[[E('s3')+.10,S('s4')-.12],[AC.clic-.36,AC.clic+.02]],fin:TL.total};
