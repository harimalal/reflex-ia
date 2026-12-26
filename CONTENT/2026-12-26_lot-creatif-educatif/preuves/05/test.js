const {chromium}=require('playwright');
const path=require('path');
const file='file://'+path.resolve(__dirname,'../page-paiement/paiement.html'), tag=process.argv[2];
(async()=>{
 const b=await chromium.launch();
 async function run(name,steps){
  const p=await b.newPage({viewport:{width:932,height:1356}}); const errs=[];
  p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
  await p.goto(file);
  const state=()=>p.evaluate(()=>({msg:msg.textContent,classe:msg.className,total:tot.textContent,res:res.innerText.replace(/\n+/g,' | ')}));
  console.log(`[${name}] départ`,JSON.stringify(await state()));
  let i=0;
  for(const s of steps){await p.click(s); i++; console.log(`[${name}] clic ${s}`,JSON.stringify(await state()));
   await p.screenshot({path:`${__dirname}/${tag}-${name}-${i}.png`});}
  console.log(`[${name}] erreurs`,JSON.stringify(errs)); await p.close();
 }
 await run('code-puis-payer',['#ap','#payer']);
 await run('sans-code',['#payer']);
 await run('code-2-fois',['#ap','#ap','#payer']);
 await b.close();
})();
