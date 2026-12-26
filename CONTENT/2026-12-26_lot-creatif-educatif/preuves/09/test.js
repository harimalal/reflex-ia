const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{
 const br=await chromium.launch();
 for(const [n,w,h] of [['pc',1440,900],['tel',390,844],['mini',320,640]]){
  const p=await br.newPage({viewport:{width:w,height:h}});const err=[],req=[];
  p.on('pageerror',e=>err.push(e.message));p.on('console',m=>m.type()=='error'&&err.push(m.text()));
  p.on('request',r=>/^https?:/.test(r.url())&&req.push(r.url()));
  await p.goto('file://'+__dirname+'/page.html');await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:n+'.png',fullPage:true});
  const over=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  await p.click('#connexion');const c=await p.textContent('#tc');await p.click('#compte .fermer');
  await p.click('#essayer');await p.screenshot({path:n+'-form.png'});
  await p.click('#form .cta');const bloque=await p.isVisible('#form');
  await p.fill('[name=prenom]','Camille');await p.fill('[name=habitude]','Boire un verre d’eau');await p.fill('[name=heure]','07:30');
  await p.click('#form .cta');await p.screenshot({path:n+'-ok.png'});
  await p.click('#voir');await p.waitForTimeout(700);await p.screenshot({path:n+'-jour.png'});
  await p.click('.jour >> nth=5');const b=await p.textContent('#bilan');
  await p.click('.formule >> nth=1');const ch=await p.textContent('#choix');await p.keyboard.press('Escape');
  await p.reload();const garde=await p.locator('#mienne').count();await p.click('#connexion');const c2=await p.textContent('#tc');
  console.log(n,{over,c,bloque,b,ch,garde,c2,err,req});
  await p.close();
 }
 await br.close();
})();
