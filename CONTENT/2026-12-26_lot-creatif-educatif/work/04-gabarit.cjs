// Gabarit commun aux sujets 04, 08, 09 : fenêtre de conversation Claude, polices, captures mesurées
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
global.window={};const R=path.join(__dirname,'../../../.claude/skills/video-moteur/');eval(fs.readFileSync(R+'icones.js','utf8'));eval(fs.readFileSync(R+'logos.js','utf8'));const {ICONES,LOGOS}=window;
const ic=(n,s=28,c='currentColor',w=2)=>{if(!ICONES[n])throw Error('icone '+n);return`<svg width=${s} height=${s} viewBox="0 0 24 24" fill=none stroke="${c}" stroke-width=${w} stroke-linecap=round stroke-linejoin=round style="flex:none;display:block">${ICONES[n]}</svg>`};
const logo=(s,c='#D97757')=>`<span style="display:block;width:${s}px;height:${s}px;color:${c};flex:none">${LOGOS.claude.replace('<svg',`<svg width=${s} height=${s} fill="${c}"`)}</span>`;
const P='file://'+__dirname+'/04-polices/';
const face=(n,f,ws)=>ws.map(w=>`@font-face{font-family:"${n}";src:url(${P}${f}-${w}.woff2);font-weight:${w}}`).join('');
const polices=face('Archivo','archivo',[400,500,600,700,800,900])+face('Work','work-sans',[400,500,600,700,800])+face('Brico','bricolage-grotesque',[400,500,600,700,800])+face('Figtree','figtree',[400,500,600,700,800])+face('Fraunces','fraunces',[400,500,600,700])+`@font-face{font-family:Reenie;src:url(${P}reenie.woff2)}@font-face{font-family:Nanum;src:url(${P}nanum.woff2)}`;
const base=`*{box-sizing:border-box;margin:0}body{-webkit-font-smoothing:antialiased;overflow:hidden}`+polices;
const page=(css,corps)=>`<!doctype html><html lang=fr><meta charset=utf-8><style>${base}${css}</style><body>${corps}</body></html>`;
// --- conversation Claude : barre latérale 300 px, colonne de 700 px centrée (760 à 1460)
const cssChat=`body{width:1920px;height:1404px;background:#FAF9F5;font-family:Figtree;color:#1F1E1B;position:relative}
.lat{position:absolute;left:0;top:0;width:300px;bottom:0;background:#F3F1EA;border-right:1.5px solid #E2DED3;padding:26px 18px;font-size:21px;font-weight:500}
.lat h1{font:500 32px Fraunces;letter-spacing:-.02em;padding:0 12px 22px}.lat p{display:flex;gap:14px;align-items:center;padding:11px 12px;border-radius:10px;white-space:nowrap;overflow:hidden}.lat small{display:block;font-size:17px;color:#807B70;padding:28px 12px 8px}.lat .a{background:#E5E1D5}
.fil{position:absolute;left:760px;width:700px;display:flex;flex-direction:column;gap:26px}.fil.pan{left:330px;width:690px}
.moi{align-self:flex-end;max-width:640px;background:#EDE9DE;border-radius:22px;padding:20px 26px 22px;font-size:25px;line-height:1.38;font-weight:500}
.lui{font-size:26px;line-height:1.45;font-weight:500}.dt{align-self:center;font-size:20px;color:#8A8579;font-weight:600}
.carte{display:flex;align-items:center;gap:18px;border:1.5px solid #DAD5C8;background:#fff;border-radius:16px;padding:16px 20px;font-size:23px;font-weight:600}.carte span small{display:block;font-size:19px;color:#857F73;font-weight:500;margin-top:2px}.carte .b{margin-left:auto;border:1.5px solid #CFC9BA;border-radius:11px;padding:9px 18px 11px;font-size:21px;white-space:nowrap}
.sai{position:absolute;left:760px;width:700px;background:#fff;border-radius:28px;border:1.5px solid #D9D4C7;box-shadow:0 6px 26px rgba(60,45,20,.08);padding:26px 28px 88px;font-size:32px;line-height:1.36;font-weight:500;letter-spacing:-.01em}.sai.pan{left:330px;width:690px}
.sai.et{left:855px;width:510px;font-size:36px;line-height:1.3;padding:26px 28px 92px}.fil.et{left:855px;width:510px}.fil.et .moi{max-width:470px}.fil.et .carte{font-size:22px;gap:14px;padding:16px 16px}.sal.et{left:855px;width:510px;font-size:48px;white-space:nowrap}.pj.x{gap:10px}
.sai .bas{position:absolute;left:24px;right:20px;bottom:18px;display:flex;align-items:center;gap:16px;font-size:21px;color:#6B665B}.sai .env{margin-left:auto;width:54px;height:54px;border-radius:15px;background:#D97757;display:grid;place-items:center}
.sai .vide{color:#9A9486}.car{display:inline-block;width:3px;height:1.05em;background:#1F1E1B;vertical-align:-.18em;margin-left:2px}
.pj{display:flex;gap:14px;margin-bottom:20px;flex-wrap:wrap}.pj>div{border:1.5px solid #DDD8CB;border-radius:14px;overflow:hidden;background:#FAF9F5;font-size:19px;font-weight:600;line-height:1.2}
.sal{position:absolute;left:760px;width:700px;text-align:center;font:400 54px Fraunces;letter-spacing:-.02em;display:flex;justify-content:center;gap:20px;align-items:center;color:#33302A}
.haut{position:absolute;left:300px;right:0;top:0;height:70px;display:flex;align-items:center;padding:0 32px;font-size:23px;font-weight:600;color:#3A372F}`;
const lateral=(rec,a=0)=>`<div class=lat><h1>Claude</h1><p>${ic('plus',26,'#D97757',2.6)}Nouvelle discussion</p><p>${ic('search',26)}Rechercher</p><p>${ic('messages-square',26)}Discussions</p><p>${ic('folder',26)}Projets</p><small>Récents</small>${rec.map((r,i)=>`<p class="${i==a?'a':''}">${r}</p>`).join('')}</div>`;
// texte tapé : part 0..1, la partie entre ** porte la classe cle (à mesurer)
const tape=(t,part=1)=>{const brut=t.replace(/\*/g,'');const n=Math.round(brut.length*part);let k=0,o='',c=0;for(const x of t){if(x=='*'){o+=c?'</span>':'<span class=cle>';c=!c;continue}if(k++<n)o+=x;else o+=`<i style="visibility:hidden;font-style:normal">${x}</i>`;if(k==n)o+='<!--c-->'}if(c)o+='</span>';if(!n)return`<span class=vide>Comment puis-je t’aider ?</span>`;return o};
const saisie=(t,part,{top,pj='',pan='',h=''}={})=>`<div class="sai ${pan}" id=sai style="top:${top}px;${h}">${pj?`<div class=pj>${pj}</div>`:''}<div id=txt>${tape(t,part)}</div><div class=bas>${ic('plus',32,'#5B574D')}<span style="margin-left:auto">Claude</span><span class=env id=env style="margin-left:4px;${part?'':'opacity:.45'}">${ic('arrow-up',34,'#fff',2.6)}</span></div></div>`;
const chat=(rec,corps,a=0)=>page(cssChat,lateral(rec,a)+corps);
async function captures(f){const b=await chromium.launch({args:['--lang=fr-FR','--allow-file-access-from-files'],env:{...process.env,LANGUAGE:'fr_FR',LANG:'fr_FR.UTF-8'}});const pos={};
 const shot=async(nom,html,{l=1920,h=1404,e=1.5,q=84,mes={},avant}={})=>{const c=await b.newContext({viewport:{width:l,height:h},deviceScaleFactor:e,locale:'fr-FR'});const p=await c.newPage();p.on('pageerror',x=>console.log(nom,x.message));let u=html;if(html.startsWith('<')){u=path.join(__dirname,nom+'.html');fs.writeFileSync(u,html)}await p.goto(u.startsWith('file:')?u:'file://'+u);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);if(avant)await avant(p);
  for(const[k,s]of Object.entries(mes)){const r=await p.locator(s).evaluateAll(es=>es.flatMap(e=>[...e.getClientRects()].map(r=>[r.x,r.y,r.width,r.height].map(Math.round))));if(!r.length)console.log('NON TROUVÉ',nom,k,s);pos[nom+'.'+k]=r.length==1?r[0]:r}
  await p.screenshot({path:path.join(__dirname,'../img',nom+'.jpg'),type:'jpeg',quality:q});await c.close()};await f(shot);await b.close();return pos}
module.exports={ic,logo,page,chat,lateral,saisie,tape,captures,polices,base,cssChat,P,fs,path};
