// Fabrique un dossier de factures FICTIVES. Tirages au hasard ; la vérité part dans verite.json (à n'ouvrir qu'après le test).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const R=(a,b)=>a+crypto.randomInt(b-a+1),P=a=>a[crypto.randomInt(a.length)];
const mel=a=>{for(let i=a.length-1;i>0;i--){const j=crypto.randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const p2=n=>String(n).padStart(2,'0'),eur=c=>(Math.floor(c/100)+'').replace(/\B(?=(\d{3})+$)/g,' ')+','+p2(c%100)+' €';
const MO=['janvier','février','mars','avril','mai','juin'];
const F={ // nom, gabarit, couleur, activité, lignes possibles (libellé, prix HT en centimes)
 vasselin:['Imprimerie Vasselin','bloc','#1d3a8a','Imprimeur',[['200 flyers A5',7800],['50 affiches A3',11200],['Kakémono 80 × 200',9400],['Autocollants × 300',6150]]],
 loriot:['Papeterie du Loriot','cadre','#1f6b4a','Fournitures de bureau',[['Ramettes A4 × 5',2745],['Cartouches encre',6390],['Classeurs × 10',3120],['Enveloppes × 200',1860],['Stylos × 24',1490]]],
 montbrun:['Garage Montbrun','bande','#a3271f','Mécanique et pneus',[['Vidange et filtre',10900],['Pneus avant × 2',15800],['Main-d’œuvre 1 h',6800],['Plaquettes de frein',8450]]],
 petitquai:['Hôtel du Petit Quai','centre','#3b3a5c','Hôtel trois étoiles',[['Nuit chambre simple',8900],['Petit déjeuner × 2',2200],['Parking une nuit',1200]]],
 cobalt:['Atelier Cobalt','geant','#1b4fd1','Photographie',[['Portraits, demi-journée',34000],['Retouche × 12 images',18000],['Tirages 30 × 40 × 4',9600]]],
 nordane:['Télécom Nordane','cadre','#5b2a86','Internet et mobile',[['Forfait fibre pro',3490],['Ligne mobile',1590],['Appels hors forfait',412]]],
 tasseau:['Menuiserie Tasseau','bloc','#7a4a1e','Bois sur mesure',[['Étagère chêne 120 cm',21500],['Pose sur place',9000],['Plan de travail',28700]]],
 amarante:['Traiteur Amarante','centre','#8a1f4b','Buffets et plateaux',[['Plateaux repas × 6',8700],['Buffet 12 personnes',19800],['Boissons',3650]]],
 belleroche:['Transports Belleroche','bande','#0f5c66','Livraison régionale',[['Course urgente',4200],['Palette 80 × 120',6900],['Assurance colis',850]]],
 orlu:['Cabinet Orlu','geant','#23302b','Comptabilité',[['Tenue du mois',18000],['Déclaration de TVA',6500],['Bulletin de paie × 2',4400]]],
 tanneurs:['SCI des Tanneurs','loyer','#23302b','Location de locaux',[]],
};
const T={sardine:['Café Sardine',[['Café',180],['Plat du jour',1390],['Tarte',620],['Eau 50 cl',320]]],mirabel:['Taxi Mirabel',[['Course',2340],['Supplément bagage',200]]],pivot:['Quincaillerie Pivot',[['Vis inox × 100',890],['Perceuse forets',1650],['Cheville × 50',540]]],passepage:['Librairie Passe-Page',[['Livre pratique',2490],['Carnet',1250]]],grandouest:['Station Grand-Ouest',[['Gazole 38,2 L',6418],['Lave-glace',590]]]};
const docs=[];const an=2026;
const dt=(m,d)=>({m,d,iso:`${an}-${p2(m)}-${p2(d)}`,fr:`${p2(d)}/${p2(m)}/${an}`,lg:`${d} ${MO[m-1]} ${an}`});
const pref={vasselin:'FA26-',loriot:'L',montbrun:'2026/',petitquai:'PQ-',cobalt:'C26-',nordane:'TN',tasseau:'MT-',amarante:'AM-',belleroche:'BR',orlu:'ORL-26'};
function fac(k,m,o={}){const f=F[k],j=o.date||dt(m,R(1,27));let L=o.L||mel([...f[4]]).slice(0,R(1,3));const ht=L.reduce((s,l)=>s+l[1],0),tva=Math.round(ht*.2);const e=new Date(Date.UTC(an,j.m-1,j.d+30));
 const d={type:'facture',k,nom:f[0],date:j,num:o.num||pref[k]+R(112,989),L,ht,tva,ttc:ht+tva,ech:`${p2(e.getUTCDate())}/${p2(e.getUTCMonth()+1)}/${e.getUTCFullYear()}`,paye:o.paye!==undefined?o.paye:(R(0,2)?null:dt(Math.min(j.m+0,6),Math.min(j.d+R(1,9),28)).fr)};docs.push(d);return d}
function loyer(n,m){docs.push({type:'loyer',k:'tanneurs',nom:F.tanneurs[0],date:dt(m,1),num:String(n),m,ttc:64000})}
function tic(k,m,o={}){const t=T[k],L=mel([...t[1]]).slice(0,R(1,t[1].length));const d={type:'ticket',k,nom:t[0],date:dt(m,R(1,28)),h:`${p2(R(8,20))}:${p2(R(0,59))}`,num:R(1000,9999)+'',L,ttc:L.reduce((s,l)=>s+l[1],0),...o};docs.push(d);return d}
// 5 loyers : n° 14 à 19 sans le 17
[[14,1],[15,2],[16,3],[18,5],[19,6]].forEach(a=>loyer(...a));
// la facture payée deux fois
const V={date:dt(3,12),num:'FA26-311',L:[['500 cartes de visite',16500],['200 dépliants',24000]]};
const A=fac('vasselin',3,{...V,paye:'20/03/2026'}),B=fac('vasselin',3,{...V,paye:'09/04/2026'});B.scan42=true;
const ill=tic('sardine',R(1,6),{illisible:true});
['vasselin','loriot','loriot','loriot','montbrun','petitquai','petitquai','cobalt','nordane','nordane','nordane','nordane','tasseau','amarante','amarante','belleroche','belleroche','orlu','orlu','orlu'].forEach(k=>fac(k,R(1,6)));
['sardine','sardine','mirabel','mirabel','pivot','pivot','passepage','grandouest','grandouest','mirabel','sardine'].forEach(k=>tic(k,R(1,6)));
// noms de fichiers
const noms=mel(['scan_0031','scan_0032','scan_0033','scan_0034','scan_0036','scan_0037','scan_0038','scan_0039','scan_0040','scan_0041','scan_0043','scan_0044','scan_0045','IMG_8829','IMG_8830','IMG_8831','IMG_8832','IMG_8834','IMG_8835','IMG_8840','IMG_8841','IMG_8902','facture','facture (1)','facture (2)','facture (3)','facture-2','Document sans titre','Document sans titre (2)','A PAYER !!','ticket','ticket 2','pour le compta','nouveau scan','imprimeur','download (4)','PJ mail','sans nom']);
docs.forEach(d=>{d.f=d.scan42?'scan_0042':null});
const cand=docs.filter(d=>!d.scan42);cand.forEach((d,i)=>{d.f=noms[i]});
const f3=cand.find(d=>d.f=='facture (3)');if(f3&&f3.type!='facture'){const o=cand.find(d=>d.type=='facture'&&d!==A);[f3.f,o.f]=[o.f,f3.f]}
docs.forEach(d=>{const img=/^(scan|IMG|ticket|nouveau)/.test(d.f)||d.type=='ticket';d.scan=img||!!d.paye;d.rot=d.scan42?180:(d.scan&&d.type!='ticket'&&R(0,5)==0?P([90,180]):0)});
const css=`*{margin:0;box-sizing:border-box}body{width:1240px;height:1754px;background:#fff;color:#1c1b19;font:27px/1.45 "S4";position:relative;overflow:hidden}
@font-face{font-family:S4;src:url(FONTS/source-serif-4-latin-400-normal.woff2)}@font-face{font-family:S4;font-weight:700;src:url(FONTS/source-serif-4-latin-600-normal.woff2)}
@font-face{font-family:AN;src:url(FONTS/archivo-narrow-latin-500-normal.woff2)}@font-face{font-family:AN;font-weight:700;src:url(FONTS/archivo-narrow-latin-700-normal.woff2)}
@font-face{font-family:DM;src:url(FONTS/dm-mono-latin-400-normal.woff2)}@font-face{font-family:AT;src:url(FONTS/anton-latin-400-normal.woff2)}@font-face{font-family:FR;font-weight:100 900;src:url(FONTS/fraunces-latin-full-normal.woff2)}
.p{padding:100px}table{width:100%;border-collapse:collapse;margin-top:60px;font-family:AN;font-size:31px}td,th{padding:17px 10px;text-align:left;border-bottom:2px solid #ccc8bf}th{font-size:23px}td:last-child,th:last-child{text-align:right}
.tot{margin:46px 0 0 auto;width:500px;font-family:AN;font-size:31px}.tot div{display:flex;justify-content:space-between;padding:8px 10px}.tot .t{font-weight:700;font-size:42px;border-top:5px solid var(--c);margin-top:10px;padding-top:16px}
.ft{position:absolute;left:100px;right:100px;bottom:70px;font:22px AN;color:#5b5750;border-top:2px solid #ccc8bf;padding-top:16px}
.py{position:absolute;right:120px;top:1180px;transform:rotate(-9deg);border:7px solid #c0392b;color:#c0392b;font:700 46px/1.15 AN;padding:14px 26px;border-radius:12px;text-align:center;opacity:.86}
.two{display:flex;justify-content:space-between;gap:40px;font-family:AN;font-size:29px;margin-top:44px}`;
function html(d){const f=F[d.k]||[];const c=f[2]||'#111';let b='';
 const cli=`<div><b>Studio Marelle</b><br>9 rue de l’Exemple<br>00000 Villefictive</div>`;
 if(d.type=='loyer')b=`<div class=p style="font-family:FR"><div style="border:4px solid #23302b;padding:60px;height:1450px;position:relative"><div style="font-size:30px">SCI des Tanneurs, bailleur</div><div style="font-size:92px;font-weight:600;line-height:1;margin-top:60px">Facture<br>de loyer</div><div style="position:absolute;right:60px;top:60px;text-align:right;font-size:30px">n°<div style="font-size:190px;font-weight:700;line-height:.9">${d.num}</div></div><div style="font-size:32px;margin-top:70px">Émise le ${d.date.fr}<br>Locataire : Studio Marelle<br>Local : 9 rue de l’Exemple, atelier 2</div><div style="margin-top:110px;font-size:64px;font-weight:600">${MO[d.m-1][0].toUpperCase()+MO[d.m-1].slice(1)} ${an}</div><div style="display:flex;justify-content:space-between;border-top:4px solid;margin-top:30px;padding-top:30px;font-size:50px"><span>Loyer et charges</span><b>${eur(d.ttc)}</b></div><div style="position:absolute;bottom:50px;font:22px AN">TVA non applicable. Document fictif, créé pour une démonstration.</div></div></div>`;
 else if(d.type=='ticket')b=`<div style="width:620px;margin:0 auto;padding:60px 46px;font:31px/1.5 DM"><div style="text-align:center;font:58px/1.1 AT;text-transform:uppercase">${d.nom}</div><div style="text-align:center;margin-top:16px">Ticket ${d.num}<br>${d.date.fr} ${d.h}</div><div style="border-top:3px dashed;margin:30px 0"></div>${d.L.map(l=>`<div style="display:flex;justify-content:space-between"><span>${l[0]}</span><span>${eur(l[1])}</span></div>`).join('')}<div style="border-top:3px dashed;margin:30px 0"></div><div style="display:flex;justify-content:space-between;font-size:46px"><b>TOTAL</b><b>${eur(d.ttc)}</b></div><div style="margin-top:20px">Carte bancaire<br>TVA incluse</div><div style="text-align:center;margin-top:40px;font-size:24px">Merci de votre visite<br>ticket fictif</div></div>`;
 else{const g=f[1];const meta=`<div><b>Facture ${d.num}</b><br>Date : ${d.date.fr}<br>Échéance : ${d.ech}</div>`;
  const H={bloc:`<div style="background:${c};color:#fff;margin:-100px -100px 0;padding:80px 100px;display:flex;justify-content:space-between;align-items:end"><div style="font:100px/.95 AT;text-transform:uppercase;width:700px">${d.nom}</div><div style="font:30px AN;text-align:right">${f[3]}</div></div>`,
   cadre:`<div style="border:6px solid ${c};color:${c};padding:36px 44px;display:flex;justify-content:space-between;align-items:center"><div style="font:700 62px FR">${d.nom}</div><div style="font:28px AN">${f[3]}</div></div>`,
   bande:`<div style="position:absolute;left:0;top:0;bottom:0;width:46px;background:${c}"></div><div style="font:700 78px/1 AN;color:${c};text-transform:uppercase">${d.nom}</div><div style="font:30px AN;margin-top:10px">${f[3]}</div>`,
   centre:`<div style="text-align:center;color:${c}"><div style="font:italic 30px S4">${f[3]}</div><div style="font:400 84px/1.1 FR">${d.nom}</div><div style="width:120px;border-top:6px solid ${c};margin:26px auto 0"></div></div>`,
   geant:`<div style="font:600 150px/.86 FR;letter-spacing:-5px;color:${c}">${d.nom.split(' ').join('<br>')}</div><div style="font:30px AN;margin-top:20px">${f[3]}</div>`}[g];
  b=`<div class=p>${H}<div class=two>${meta}${cli}</div><table><tr><th>Désignation</th><th>Prix HT</th></tr>${d.L.map(l=>`<tr><td>${l[0]}</td><td>${eur(l[1])}</td></tr>`).join('')}</table><div class=tot><div><span>Total HT</span><span>${eur(d.ht)}</span></div><div><span>TVA 20 %</span><span>${eur(d.tva)}</span></div><div class=t><span>Total TTC</span><span>${eur(d.ttc)}</span></div></div></div>${d.paye?`<div class=py>PAYÉ<br><span style="font-size:36px">le ${d.paye}</span></div>`:''}<div class=ft>${d.nom}, entreprise inventée. Document fictif, créé pour une démonstration.</div>`}
 return `<meta charset=utf8><style>${css.replaceAll('FONTS','../../video/fonts')}</style><body style="--c:${c}">${b}`}
(async()=>{fs.mkdirSync(__dirname+'/dossier',{recursive:true});fs.mkdirSync(__dirname+'/pages',{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:1240,height:1754}});
 for(const d of docs){fs.writeFileSync(__dirname+'/t.html',html(d));await p.goto('file://'+__dirname+'/t.html');await p.evaluate(()=>document.fonts.ready);
  if(d.type=='ticket'){d.hpx=await p.evaluate(()=>document.querySelector('body>div').offsetHeight)}
  await p.screenshot({path:`${__dirname}/pages/${d.f}.png`,clip:d.type=='ticket'?{x:310,y:0,width:620,height:d.hpx}:undefined});
  if(!d.scan)await p.pdf({path:`${__dirname}/dossier/${d.f}.pdf`,width:'1240px',height:'1754px',printBackground:true,pageRanges:'1'})}
 await b.close();fs.unlinkSync(__dirname+'/t.html');fs.writeFileSync(__dirname+'/verite.json',JSON.stringify(docs));console.log('documents',docs.length)})();
