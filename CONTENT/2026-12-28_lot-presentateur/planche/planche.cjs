const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:4640,height:2400},deviceScaleFactor:.5});p.on('pageerror',e=>console.log(e.message));await p.goto('file://'+__dirname+'/planche.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const n of [60,61,62,63,64,65])await p.locator('#r'+n).screenshot({path:`${__dirname}/r${n}.jpg`,type:'jpeg',quality:88});
console.log(await p.evaluate(()=>[...document.querySelectorAll('.st')].filter(e=>e.offsetWidth>1040).map(e=>e.textContent)));await b.close()})()
