// N°9, version finale : la vraie page construite par Claude (09-page-reelle-1.html puis -2.html) dans les écrans
const G=require('./04-gabarit.cjs'),{ic,saisie,page,fs}=G,{chromium}=require('playwright');
const D=__dirname+'/../img/',src=f=>'file://'+D+f,U=n=>'file://'+__dirname+'/09-page-reelle-'+n+'.html';
const PH='Voici le croquis de ma page. Construis-la : mêmes blocs, même ordre, mes prix. Si tu n’arrives pas à lire un mot, demande-moi.',CH='Fond jaune, et remonte les tarifs juste sous le titre.';
const R=(r,k,y=0)=>[r.x*k,(r.y-y)*k,r.width*k,r.height*k].map(Math.round);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files','--lang=fr-FR'],env:{...process.env,LANGUAGE:'fr_FR',LANG:'fr_FR.UTF-8'}}),pos={};
 const boite=(p,s)=>p.locator(s).first().boundingBox();
 // 1. la page entière, largeur téléphone
 for(const n of[1,2]){const p=await b.newPage({viewport:{width:430,height:870},deviceScaleFactor:3});await p.goto(U(n));await p.waitForTimeout(400);await p.screenshot({path:D+`09-reel-page-${n}.jpg`,type:'jpeg',quality:88,fullPage:true});
  pos['h'+n]=await p.evaluate(()=>document.documentElement.scrollHeight);for(const[k,s]of[['h1','h1'],['tel','.tel'],['cta','#essayer'],['tar','.tarifs'],['sem','.semaine'],['solo','.formule >> nth=1'],['duo','.formule >> nth=2'],['jours','#jours'],['st','#st']])pos[k+n]=await boite(p,s);
  await p.close()}
 // 2. aperçus étroits de l'accéléré : haut, puis bas de page
 const K=600/430;pos.H1=1610;const H=1420/K;const p1=await b.newPage({viewport:{width:430,height:Math.round(H)},deviceScaleFactor:K*2});await p1.goto(U(1));await p1.waitForTimeout(300);await p1.screenshot({path:D+'09-reel-etroit-1.jpg',type:'jpeg',quality:86});await p1.evaluate(()=>scrollTo(0,1e5));await p1.waitForTimeout(200);pos.sy=await p1.evaluate(()=>scrollY);await p1.screenshot({path:D+'09-reel-etroit-2.jpg',type:'jpeg',quality:86});await p1.close();
 pos.a1=[[0,0,600,110],...['h11','tel1','cta1'].map(k=>R(pos[k],K))].map(([x,y,w,h])=>[Math.max(0,x-4),Math.max(0,y-4),Math.min(600,w+8),h+8]);
 // 3. la page en ligne : bouton, vraie inscription
 const e=await b.newPage({viewport:{width:430,height:870},deviceScaleFactor:3,locale:'fr-FR'});await e.goto(U(2));await e.waitForTimeout(300);const vue=async n=>e.screenshot({path:D+`09-reel-tel-${n}.jpg`,type:'jpeg',quality:90});
 await vue(0);await e.evaluate(()=>document.querySelector('#essayer').scrollIntoView({block:'center'}));await e.waitForTimeout(200);await vue(1);pos.ctaTel=await boite(e,'#essayer');await e.click('#essayer');await e.waitForTimeout(400);await vue(2);
 pos.champs=await e.evaluate(()=>[...document.querySelectorAll('#inscription input,#inscription select,#inscription button,#inscription label')].filter(x=>x.offsetParent).map(x=>{const r=x.getBoundingClientRect();return[x.tagName,x.type||'',x.name||x.id||'',x.innerText.trim().slice(0,30),r.x|0,r.y|0,r.width|0,r.height|0]}));

 await e.fill('[name=prenom]','Camille');await e.fill('[name=habitude]','Écrire 3 lignes');await e.waitForTimeout(150);await vue(3);await e.click('#form button[type=submit]');await e.waitForTimeout(400);await vue(4);pos.apres=await e.evaluate(()=>document.querySelector('#inscription').innerText);
 await e.close();await b.close();
 // 4. écrans 1920 × 1404
 const k=690/430,haut=1312;
 const pan=(n,p,env)=>G.page(G.cssChat+'.fil.pan{left:150px;width:510px}.sai.pan{left:150px;width:510px;font-size:36px;line-height:1.3}.fil.pan .moi{max-width:470px}',`<div class="fil pan" style="top:40px"><div style="align-self:flex-end;border-radius:16px;overflow:hidden;height:230px;width:190px"><img src="${src('09-croquis.jpg')}" style="width:190px"></div><div class=moi>${PH}</div><div class=lui>Votre page est prête. J’ai pu lire tous les mots.</div>${env?`<div class=moi>${CH}</div><div class=lui>${env>1?'C’est fait : le fond est jaune et les tarifs sont juste sous le titre.':'Je modifie la page…'}</div>`:''}</div>${saisie(env?'':CH,env?0:p,{top:env?1200:770,pan:'pan'})}<div style="position:absolute;left:800px;top:0;right:0;bottom:0;background:#DFE3EA;border-left:1.5px solid #CFD4DD"><div style="height:70px;background:#F6F7F9;border-bottom:1.5px solid #CFD4DD;display:flex;align-items:center;gap:14px;padding:0 28px;font-size:23px;font-weight:600">${ic('eye',28,'#D97757')}page.html</div><div style="position:absolute;left:165px;top:92px;width:690px;height:${haut}px;overflow:hidden;box-shadow:0 14px 40px rgba(20,35,60,.2)"><img src="${src(`09-reel-page-${n}.jpg`)}" style="width:690px;display:block"></div></div>`);
 const site=i=>page(`body{width:1920px;height:1404px;background:#E9DDB4;position:relative}`,`<img src="${src(`09-reel-tel-${i}.jpg`)}" style="position:absolute;left:616px;top:8px;width:688px;box-shadow:0 20px 70px rgba(60,45,0,.35)">`);
 // croquis en haut, page en bas : le même tarif, puis le même bouton
 const fen=(y,h,t,c)=>`<div style="position:absolute;left:590px;top:${y}px;width:740px;height:${h}px;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 18px 50px rgba(20,30,50,.3)"><div style="position:relative;height:56px;background:#ECEDF0;font:600 23px/54px Figtree;text-align:center;color:#3B404B;z-index:3">${t}</div><div style="position:absolute;left:0;right:0;top:56px;bottom:0;overflow:hidden">${c}</div></div>`;
 // coupe(image, largeur affichée, décalages) : le croquis fait 1720 × 2880
 const im=(f,w,x,y)=>`<img src="${src(f)}" style="position:absolute;width:${w}px;left:${-x}px;top:${-y}px">`;
 const OF0=pos.solo1.y*740/430-190,OF1=pos.cta1.y*740/430-150;const duo=(a,bb)=>page(`body{width:1920px;height:1404px;background:#C9D0DA;position:relative}`,fen(24,430,'Ton croquis',a)+fen(480,910,'Ta page',bb));
 const pg=690/430*1.07; // la page à 740 px de large
 const P=await G.captures(async s=>{
  for(const[i,q]of[0,.35,.7,1].entries())await s('09-reel-change-'+i,pan(1,q,0),{mes:{env:'#env',sai:'#sai'}});await s('09-reel-change-4',pan(1,0,1));await s('09-reel-change-5',pan(2,0,2));
  for(let i=0;i<5;i++)await s('09-reel-site-'+i,site(i));
  await s('09-reel-duo-0',duo(im('09-croquis.jpg',960,90,900),im('09-reel-page-1.jpg',740,0,OF0)));
  await s('09-reel-duo-1',duo(im('09-croquis.jpg',960,215,640),im('09-reel-page-1.jpg',740,0,OF1)));
 });pos.ecrans=P;
 const q=740/430;pos.duo0={cro:[590-90+640,24+56-900+1060,170,56],page:R(pos.solo1,q).map((v,i)=>i==0?v+590:i==1?Math.round(v+480+56-OF0):v)};
 pos.duo1={page:R(pos.cta1,q).map((v,i)=>i==0?v+590:i==1?Math.round(v+480+56-OF1):v)};
 pos.tarPan=R(pos.tar2,k).map((v,i)=>i==0?v+965:i==1?v+92:v);const z=688/430;pos.ctaSite=R(pos.ctaTel,z).map((v,i)=>i==0?v+616:i==1?v+8:v);
 fs.writeFileSync(__dirname+'/09-reel-positions.json',JSON.stringify(pos,null,1));console.log(JSON.stringify(pos))})();
