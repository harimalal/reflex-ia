// Couvertures sur le fond clair Reflex IA : titre, scène du film descendue dans le carré central, présentateur.
// node couvertures/couvertures.cjs [71 72…]   (avatars : python3 couvertures/avatars.py nom pose g|d polo bouche humeur)
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync:x}=require('child_process');
const D=path.join(__dirname,'..'),L=require('./couvertures.json'),q=process.argv.slice(2);
(async()=>{const b=await chromium.launch();for(const n of q.length?q:Object.keys(L)){const c=L[n],f=fs.readdirSync(D).find(d=>d.startsWith(n+'-')),T=fs.mkdtempSync(os.tmpdir()+'/couv-');
 fs.cpSync(`${D}/${f}`,`${T}/${f}`,{recursive:true,dereference:true,filter:s=>!/\/(tex|contenu-voix)(\/|$)|\.mp4$/.test(s)||/\/tex$/.test(s)&&false});
 let h=fs.readFileSync(`${T}/${f}/film.html`,'utf8');h=h.replace('<body>',`<style>h1,.halo,.com,.pil{display:none!important}html,body{background:none!important}</style><body>`);fs.writeFileSync(`${T}/${f}/film.html`,h);
 x('node',[D+'/../../.claude/skills/video-libre/rendre.cjs',`${T}/${f}`,'couverture',`${T}/s.png`,'--t',String(c.t)],{stdio:'ignore',timeout:90000});
 const u=p=>'data:image/png;base64,'+fs.readFileSync(p).toString('base64'),css=fs.readFileSync(D+'/outils/clair.css','utf8');
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(`<style>${css}
 h1{top:446px!important;font:900 ${c.c||132}px/1.04 Inter!important;letter-spacing:-6px!important;left:0!important;width:1080px!important;text-align:center;white-space:nowrap}h1>span{display:block}
 .s{position:absolute;left:0;top:${c.y||360}px;width:1080px;height:1920px;mix-blend-mode:multiply;-webkit-mask:linear-gradient(transparent 318px,#000 340px,#000 ${(c.m||1235)-40}px,transparent ${c.m||1290}px)}.av{position:absolute;width:860px;left:${c.x}px;top:${c.ay||1190}px;filter:drop-shadow(0 26px 34px rgba(10,5,50,.28))}</style>
 <img class="s" src="${u(T+'/s.png')}"><h1><span>${c.h[0]}</span><span><b>${c.h[1]}</b></span></h1><img class="av" src="${u(`${__dirname}/avatars/${n}.png`)}">`);await p.evaluate(()=>document.fonts.ready);
 const o=await p.evaluate(()=>{const r=[...document.querySelectorAll('h1 span')].map(s=>{const g=document.createRange();g.selectNodeContents(s);return g.getBoundingClientRect()});return{h:r[0].top,b:r[1].bottom,l:Math.min(...r.map(a=>a.left)),d:Math.max(...r.map(a=>a.right))}});
 if(o.h<420||o.b>1500||o.l<56||o.d>1024){console.log(n,'TITRE HORS DU CARRÉ CENTRAL',o);process.exitCode=1}
 await p.screenshot({path:`${__dirname}/couverture-${n}.png`});await p.close();fs.rmSync(T,{recursive:true});console.log(n)}await b.close()})();
