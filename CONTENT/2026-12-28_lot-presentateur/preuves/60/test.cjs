// Deux clients prennent le même créneau, sur chaque version. node test.cjs → resultat.txt + captures/
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const {serveur}=await import('./page-v1.mjs');fs.mkdirSync(__dirname+'/captures',{recursive:true});const b=await chromium.launch(),out=[];
for(const v of[1,2]){const s=serveur(v==2);await new Promise(r=>s.listen(0,r));const u='http://localhost:'+s.address().port,open=async()=>{const p=await b.newPage({viewport:{width:836,height:620},deviceScaleFactor:1.5});await p.goto(u);await p.evaluate(()=>document.fonts.ready);return p},cap=(p,n)=>p.screenshot({path:`${__dirname}/captures/v${v}-${n}.png`});
 const a=await open(),z=await open();await cap(a,'accueil');
 for(const[p,n]of[[a,'Lina'],[z,'Hugo']]){await p.click('[data-c="Mar 14 h"]');await cap(p,n+'-choix');await p.fill('#nom',n);await p.click('#ok');await p.waitForFunction(()=>m.textContent);await cap(p,n+'-fin');out.push(`v${v} ${n} : ${await p.textContent('#m')}`)}
 const c=await open();await cap(c,'apres');out.push(`v${v} liste : ${await(await fetch(u+'/liste')).text()}`,`v${v} créneaux libres ensuite : ${await c.locator('[data-c]:enabled').count()} sur 3`);s.close()}
await b.close();fs.writeFileSync(__dirname+'/resultat.txt',out.join('\n')+'\n');console.log(out.join('\n'));process.exit()})()
