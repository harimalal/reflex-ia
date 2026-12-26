// Captures de la page de paiement : version en panne (le fichier tel quel), puis version réparée (une seule ligne changée ici).
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),o=__dirname+'/../img/05-',src=fs.readFileSync(__dirname+'/05-appli.html','utf8');
const bon=src.replace('achat = { nom: achat.nom, remise };','achat = { ...achat, prix: achat.prix * (1 - remise) };');if(bon==src)throw Error('ligne du bug introuvable');const tmp=__dirname+'/05-tmp.html';fs.writeFileSync(tmp,bon);
const a=await b.newPage({viewport:{width:932,height:1356},deviceScaleFactor:1.5});a.on('pageerror',e=>console.log('erreur dans la page :',e.message));const s=n=>a.screenshot({path:o+n+'.jpg',type:'jpeg',quality:93});
for(const v of[0,1]){await a.goto('file://'+(v?tmp:__dirname+'/05-appli.html'));await a.evaluate(()=>document.fonts.ready);if(!v)await s('avant');await a.click('#ap');await a.mouse.move(5,5);await s(v?'repare':'bug');await a.click('#payer');await a.mouse.move(5,5);await s(v?'paye':'bug-clic');
console.log(JSON.stringify(await a.evaluate(()=>Object.fromEntries(['msg','ap','code','tot','payer','res'].map(i=>{const e=document.getElementById(i),r=e.getBoundingClientRect();return[i,[e.innerText,r.x|0,r.y|0,r.width|0,r.height|0]]})))))}
fs.unlinkSync(tmp);await b.close()})()
