/* ===== n°27 non-codeurs : FR, 3 ouvertures A/B/C + corps ajusté ===== */
document.head.insertAdjacentHTML('beforeend',`<style>
.chat{background:#FAF9F5;height:calc(100% - 60px);padding:24px 30px;position:relative;overflow:hidden}
.day{font:800 24px Inter;color:#A39E92;text-align:center;margin:8px 0 12px;letter-spacing:.06em;text-transform:uppercase}
.chat .ubub{font-size:31px;max-width:88%}
.arep{font:500 28px/1.4 Inter;color:#6B6860;margin:0 0 14px 4px}
.rules{position:absolute;background:#FFFDF8;border:3px solid #fff;border-radius:44px;padding:34px 40px;
 box-shadow:0 60px 80px -40px rgba(40,40,70,.38),0 16px 26px -10px rgba(40,40,70,.14)}
.rules h3{font:900 72px Inter;letter-spacing:-.035em;display:flex;align-items:baseline;gap:18px}
.rules h3 small{font:700 26px 'JetBrains Mono',monospace;color:#8A93A8;letter-spacing:0}
.rules .r{display:flex;align-items:center;gap:18px;font:700 44px/1.2 Inter;margin-top:26px;color:#1E2333}
.rules .r i{width:46px;height:46px;border-radius:50%;background:var(--okbg);color:#1F8A55;font:900 26px Inter;font-style:normal;display:flex;align-items:center;justify-content:center;flex:none}
.rules .r.pen{color:#9AA2B4}.rules .r.pen i{background:#EEF0F5;color:#B6BCCA}
.chips{display:flex;gap:14px;margin-top:30px;flex-wrap:wrap}
.chip{font:800 30px Inter;border-radius:22px;padding:10px 20px;background:#EEF0F5;color:#9AA2B4}
.chip.ok{background:var(--okbg);color:#1F8A55}
.room small{display:block;font:700 24px 'JetBrains Mono',monospace;color:#8A93A8;margin-top:-4px;margin-bottom:10px}
.mf{display:inline-block;width:66px;height:48px;border-radius:10px;margin:8px 10px 0 0;position:relative;background:linear-gradient(165deg,#EEE9FF,#B6A6F6);box-shadow:0 10px 14px -8px rgba(90,60,200,.45)}
.mf:before{content:'';position:absolute;left:0;top:-8px;width:28px;height:10px;border-radius:6px 6px 0 0;background:#B9A9F6}
.lbl{position:absolute;font:700 26px 'JetBrains Mono',monospace;color:#8A93A8;z-index:31}
</style>`);
const NOBRAND=(x,y,w,h,inner,extra='')=>`<div class="win" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${extra}"><div class="bar"><i class="tl r"></i><i class="tl y"></i><i class="tl g"></i><div class="url" style="justify-content:center">Nouvelle conversation</div></div><div class="chat">${inner}</div></div>`;
const RAP='Rappel : réponds en français. Pas de chiffres inventés. Phrases courtes.';
const REPEAT=(n,strike=false)=>['Lundi','Mardi','Mercredi'].slice(0,n).map((d,i)=>`<div class="day">${d}</div><div class="ubub" style="${strike?'opacity:.55':''}">${RAP}</div>${i<n-1?'<div class="arep">D\'accord, c\'est noté.</div>':''}`).join('');
const RULES=(x,y,w,k=3,days=0,extra='')=>`<div class="rules" style="left:${x}px;top:${y}px;width:${w}px;${extra}"><h3>Tes règles <small>(CLAUDE.md)</small></h3>
 ${['Jamais de données inventées','Vérifier le site avant de publier','Messages courts, en français'].map((r,i)=>`<div class="r ${i<k?'':'pen'}"><i>${i<k?'✓':''}</i>${r}</div>`).join('')}
 ${days?`<div class="chips">${['Lundi','Mardi','Mercredi'].map((d,i)=>`<span class="chip ${i<days?'ok':''}">${d} ${i<days?'✓ relu':'…'}</span>`).join('')}</div>`:''}</div>`;
const OVER=(blurOthers=false)=>FOLDER(250,330,580,'.claude','',0)+
 `<div class="lbl" style="left:330px;top:770px">ton dossier Claude</div>
 <div class="room" style="left:40px;top:860px;width:480px"><h4><span class="ico i-mem">✎</span>Tes règles</h4><small>(CLAUDE.md)</small><p style="font:600 26px Inter">écrites une fois</p></div>
 <div class="room" style="left:560px;top:860px;width:480px;${blurOthers?'filter:blur(6px)':''}"><h4><span class="ico i-sk">▤</span>Tes méthodes</h4><small>(skills)</small><div><i class="mf"></i><i class="mf"></i><i class="mf"></i><i class="mf"></i></div></div>
 <div class="room" style="left:300px;top:1180px;width:480px;${blurOthers?'filter:blur(8px)':''}"><h4><span class="ico i-ag">★</span>Tes experts</h4><small>(agents)</small><p style="font:600 26px Inter">qui travaillent à la chaîne</p></div>`;
const APPFR=(k=4)=>`<div class="app"><div class="ahd"><img src="${L.claude}">reflex-ia</div>
 <div class="seg"><span>Chat</span><span class="on">Code</span></div>
 <div style="margin-bottom:20px"><span class="live"><i></i>Ordi fermé · ça continue</span></div>
 <div class="ubub">Fabrique le reel n°27</div>
 ${[['c','A relu tes règles'],['c','Méthode chargée'],['c','Expert : l\'accroche'],['w','Expert : le texte…']].slice(0,k).map(([c,t])=>`<div class="tool" style="font-family:Inter;font-weight:700"><span class="${c}">${c==='c'?'✓':''}</span>${t}</div>`).join('')}
 <div class="comp">Répondre à Claude…</div></div>`;
const HA='Tu réexpliques tout à ton IA ?';
const HC="Claude Code ne sert pas qu'à coder.";
const S1='Avec Claude Code, tu l\'écris une seule fois.';
const S1C='Il garde tes règles : tu les écris une seule fois.';
const S2='Un : tes règles, dans un fichier. Il le relit à chaque conversation.';
const S3='Tu ne répètes plus rien.';
const S4='Deux : tes méthodes, rangées en dossiers. Il prend la bonne quand il en a besoin.';
const S6='Trois : des experts que tu crées, qui travaillent à la chaîne.';
const S8='Et ça continue même ordi fermé.';
const S9='À une condition : tout vit dans ton dossier en ligne, sur GitHub.';
const S10A='Enregistre… et tu n\'expliques plus rien deux fois.';
const S10C='Enregistre… Claude Code, pas que pour coder.';
const TA=(n=99)=>T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`,170);
const TC=()=>T(`Claude Code<br>ne sert pas<br><span class="mk">qu'à coder.</span>`,170);
const BRAND=`<div class="brand">REFLEX<i>•</i>IA</div>`;
const RACC={t:6.8,sub:[S2,2],cam:{s:1,x:0,y:40},scene:()=>RULES(70,520,940,3,0)+`<div style="filter:blur(5px);opacity:.6">${NOBRAND(140,1180,800,340,`<div class="ubub">${RAP}</div>`)}</div>`,hud:()=>BLK(1,'Tes règles')+T(`Écrites<br><span class="mk g">une seule fois.</span>`,240,'s')};
const GOLD=(sh)=>`<div class="gold" style="top:1360px;--sh:${sh}%">🔖 Enregistre-le</div>`;
const FINA=()=>`<div style="filter:blur(5px);opacity:.55">${NOBRAND(90,560,900,560,REPEAT(3,true))}</div>`+
 [0,1,2].map(i=>`<div class="strike" style="left:150px;top:${720+i*150}px;width:780px"></div>`).join('')+
 BROWSER(150,760,780,470,'claude.ai/code',`<div class="chat"><div class="ubub">Fais-moi le post de demain</div><div class="tool" style="font-family:Inter;font-weight:700"><span class="c">✓</span>A relu tes règles (CLAUDE.md)</div><div class="tool" style="font-family:Inter;font-weight:700"><span class="c">✓</span>Méthode chargée</div></div>`);
const FR=[
/* ===== A : même ligne, cadre = le problème (bulles répétées) ===== */
{row:'A',t:0,sub:null,cam:{},cap:['(silence, couverture)','Titre-question + conversation générique : la même consigne collée lundi, mardi, mercredi ; REFLEX·IA ici seulement','fixe','silence'],
 scene:()=>NOBRAND(90,640,900,880,REPEAT(3)),hud:()=>BRAND+T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`,230)},
{row:'A',t:0.5,sub:null,cam:{s:1.03,y:10},cap:['(silence)','Couverture qui respire','PUSH-IN lent (×1 → ×1,03)','montée légère'],
 scene:()=>NOBRAND(90,640,900,880,REPEAT(3)),hud:()=>BRAND+T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`,230)},
{row:'A',t:1.0,sub:[HA,1],cam:{s:1.08,y:-40},cap:['« Tu réexpliques… »','Titre net ; la bulle de lundi tombe (chute + rebond)','DOLLY-IN vers les bulles','pop'],
 scene:()=>NOBRAND(90,560,900,960,REPEAT(1)),hud:()=>TA()},
{row:'A',t:2.0,sub:[HA,4],cam:{s:1.12,y:-90},cap:['« …tout à ton IA ? »','Mardi, mercredi : la même consigne recopiée ; tampon « ×3 »','DOLLY-IN fin + rack focus sur le tampon','pop, pop + tampon'],
 scene:()=>NOBRAND(90,560,900,960,REPEAT(3)),hud:()=>TA()+ST('×3',760,1300,'st-c',-10)},
{row:'A',t:3.0,sub:[S1,2],cam:{s:1,x:-300,blur:6,streak:1},cap:['« Avec Claude Code… »','Les bulles filent à gauche, le dossier entre par la droite','WHIP-PAN (flou de bougé)','whoosh'],
 scene:()=>`<div style="opacity:.6">${NOBRAND(-500,560,900,960,REPEAT(3))}</div>`+FOLDER(560,640,580,'.claude'),hud:()=>''},
{row:'A',t:5.0,sub:[S1,6],cam:{s:1,y:0},cap:['« …tu l\'écris une seule fois. »','Le dossier s\'ouvre : Tes règles / Tes méthodes (4 dossiers violets) / Tes experts, mots français, terme exact entre parenthèses','PLONGÉE (crane-down)','pop ×3'],
 scene:()=>OVER(),hud:()=>T(`Tu l'écris<br><span class="mk g">une seule fois.</span>`,170,'s')},
{row:'A',...RACC,cap:['« Un : tes règles, dans un fichier. »','Raccord bloc 1 : la carte « Tes règles (CLAUDE.md) », vraies règles du dépôt en français','TILT léger vers le bas','frappe clavier']},
{row:'A',t:42.0,sub:[S10A,5],cam:{s:.94,y:20},cap:['« Enregistre… et tu n\'expliques plus rien deux fois. »','Miroir : les 3 bulles barrées au fond, une seule demande + « ✓ A relu tes règles » ; bouton doré','ZOOM ARRIÈRE final','même pop qu\'à l\'ouverture + ding doré'],
 scene:()=>FINA(),hud:()=>T(`Tu n'expliques plus<br><span class="mk g">rien deux fois.</span>`,170,'s')+GOLD(65)},
/* ===== B : même ligne, cadre = la solution d'abord (fiche relue) ===== */
{row:'B',t:0,sub:null,cam:{},cap:['(silence, couverture)','Même titre ; la fiche « Tes règles (CLAUDE.md) » et 3 jours « ✓ relu » ; REFLEX·IA ici seulement','fixe','silence'],
 scene:()=>RULES(70,700,940,3,3),hud:()=>BRAND+T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`,230)},
{row:'B',t:0.5,sub:null,cam:{s:1.03,y:10},cap:['(silence)','La fiche respire','PUSH-IN lent','montée légère'],
 scene:()=>RULES(70,700,940,3,3),hud:()=>BRAND+T(`Tu réexpliques<br><span class="mk c">tout</span> à ton IA ?`,230)},
{row:'B',t:1.0,sub:[HA,1],cam:{s:1.06,y:-30},cap:['« Tu réexpliques… »','La fiche se vide puis se réécrit : 1re règle cochée','DOLLY-IN sur la fiche','frappe clavier'],
 scene:()=>RULES(70,620,940,1,0),hud:()=>TA()},
{row:'B',t:2.0,sub:[HA,4],cam:{s:1.08,y:-60},cap:['« …tout à ton IA ? »','3 règles cochées ; lundi, mardi « ✓ relu »','DOLLY-IN fin','tics + tampon'],
 scene:()=>RULES(70,620,940,3,2),hud:()=>TA()},
{row:'B',t:3.0,sub:[S1,2],cam:{s:.9,y:120,rx:8},cap:['« Avec Claude Code… »','La fiche glisse dans le dossier qui s\'ouvre en dessous','TILT vers le bas + recul','glissé'],
 scene:()=>RULES(90,330,900,3,3,'transform:scale(.92) rotate(-3deg)')+FOLDER(250,1020,580,'.claude'),hud:()=>''},
{row:'B',t:5.0,sub:[S1,6],cam:{s:1},cap:['« …tu l\'écris une seule fois. »','Même vue d\'ensemble que A','PLONGÉE (crane-down)','pop ×3'],
 scene:()=>OVER(),hud:()=>T(`Tu l'écris<br><span class="mk g">une seule fois.</span>`,170,'s')},
{row:'B',...RACC,cap:['« Un : tes règles, dans un fichier. »','Raccord identique à A','TILT léger','frappe clavier']},
{row:'B',t:42.0,sub:[S10A,5],cam:{s:.94,y:20},cap:['« Enregistre… et tu n\'expliques plus rien deux fois. »','Miroir : la fiche de la couverture, 3 jours « ✓ relu » ; bouton doré','ZOOM ARRIÈRE final','ding doré'],
 scene:()=>RULES(70,560,940,3,3),hud:()=>T(`Tu n'expliques plus<br><span class="mk g">rien deux fois.</span>`,170,'s')+GOLD(65)},
/* ===== C : même cadre que B, ligne changée ===== */
{row:'C',t:0,sub:null,cam:{},cap:['(silence, couverture)','« Claude Code ne sert pas qu\'à coder. » + la fiche « Tes règles » ; REFLEX·IA ici seulement','fixe','silence'],
 scene:()=>RULES(70,760,940,3,3),hud:()=>BRAND+T(`Claude Code<br>ne sert pas<br><span class="mk">qu'à coder.</span>`,230)},
{row:'C',t:0.5,sub:null,cam:{s:1.03,y:10},cap:['(silence)','Couverture qui respire','PUSH-IN lent','montée légère'],
 scene:()=>RULES(70,760,940,3,3),hud:()=>BRAND+T(`Claude Code<br>ne sert pas<br><span class="mk">qu'à coder.</span>`,230)},
{row:'C',t:1.0,sub:[HC,1],cam:{s:1.06,y:-30},cap:['« Claude Code ne sert… »','La fiche se réécrit : 1re règle','DOLLY-IN sur la fiche','frappe clavier'],
 scene:()=>RULES(70,680,940,1,0),hud:()=>TC()},
{row:'C',t:2.0,sub:[HC,5],cam:{s:1.08,y:-60},cap:['« …pas qu\'à coder. »','3 règles ; lundi, mardi « ✓ relu »','DOLLY-IN fin','tics'],
 scene:()=>RULES(70,680,940,3,2),hud:()=>TC()},
{row:'C',t:3.2,sub:[S1C,2],cam:{s:.9,y:120,rx:8},cap:['« Il garde tes règles… »','La fiche glisse dans le dossier','TILT vers le bas + recul','glissé'],
 scene:()=>RULES(90,330,900,3,3,'transform:scale(.92) rotate(-3deg)')+FOLDER(250,1020,580,'.claude'),hud:()=>''},
{row:'C',t:5.2,sub:[S1C,8],cam:{s:1},cap:['« …tu les écris une seule fois. »','Vue d\'ensemble des 3 pièces','PLONGÉE','pop ×3'],
 scene:()=>OVER(),hud:()=>T(`Tu l'écris<br><span class="mk g">une seule fois.</span>`,170,'s')},
{row:'C',...RACC,t:7.4,cap:['« Un : tes règles, dans un fichier. »','Raccord identique (≈ +0,6 s : relance plus longue)','TILT léger','frappe clavier']},
{row:'C',t:42.0,sub:[S10C,4],cam:{s:.94,y:20},cap:['« Enregistre… Claude Code, pas que pour coder. »','Miroir : le dossier et ses 3 pièces, titre de la couverture ; bouton doré','ZOOM ARRIÈRE final','ding doré'],
 scene:()=>`<div style="transform:scale(.82) translateY(-60px);transform-origin:540px 300px">${OVER()}</div>`,hud:()=>T(`Claude Code,<br><span class="mk">pas que pour coder.</span>`,170,'s')+GOLD(65)},
/* ===== corps ajusté (passages modifiés) ===== */
{row:'K',t:9.2,sub:[S2,10],cam:{s:1,y:-30},cap:['« …il le relit à chaque conversation. »','La fiche + claude.ai/code : 3 conversations « ✓ a relu tes règles » (au lieu de « Read CLAUDE.md »)','TILT bas','3 tampons'],
 scene:()=>RULES(70,330,940,3,0)+BROWSER(70,920,940,560,'claude.ai/code',`<div class="chat">${['Conversation de lundi','Conversation de mardi','Conversation de mercredi'].map(n=>`<div class="tool" style="font-family:Inter;font-weight:700;justify-content:space-between"><span>${n}</span><span style="color:#1F8A55">✓ a relu tes règles</span></div>`).join('')}</div>`),hud:()=>BLK(1,'Tes règles')+ST('✓ relu',770,1340,'st-g',-6)},
{row:'K',t:11.6,sub:[S3,3],cam:{s:1.06},cap:['« Tu ne répètes plus rien. »','Rack focus : la conversation répétée (floue, barrée) devant, la fiche nette derrière ; tampon « C\'EST ÉCRIT »','RACK FOCUS','rature + tampon'],
 scene:()=>RULES(70,520,940,3,3)+`<div style="filter:blur(7px);opacity:.75">${NOBRAND(120,1140,840,380,`<div class="ubub">${RAP}</div><div class="ubub">${RAP}</div>`)}</div><div class="strike" style="left:160px;top:1260px;width:760px"></div><div class="strike" style="left:160px;top:1400px;width:760px"></div>`,hud:()=>BLK(1,'Tes règles')+T(`Tu ne répètes<br><span class="mk g">plus rien.</span>`,250,'s')+ST("C'EST ÉCRIT",600,1020,'st-b',-8)},
{row:'K',t:15.4,sub:[S4,9],cam:{s:1,ry:0},cap:['« …il prend la bonne quand il en a besoin. »','Étagère des 10 vraies méthodes (skills), une seule allumée ; demande en français dans claude.ai/code, pas de terminal','ORBITE 3D (milieu)','ding'],
 scene:()=>SK.slice(0,6).map((n,i)=>SKF(80+(i%3)*320,560+Math.floor(i/3)*300,n,i===0)).join('')+BROWSER(90,1170,900,360,'claude.ai/code',`<div class="chat"><div class="ubub">Fais-moi un reel sur Notion</div><div class="tool" style="font-family:Inter;font-weight:700"><span class="c">✓</span>Méthode : reel-factory-reflexia · les autres restent rangées</div></div>`),hud:()=>BLK(2,'Tes méthodes')+T(`Rangées<br><span class="mk v">en dossiers.</span>`,230,'s')+`<div class="lbl" style="left:640px;top:330px">(skills)</div>`},
{row:'K',t:23.0,sub:[S6,5],cam:{s:1,x:-330},cap:['« …des experts que tu crées… »','Chaîne des 3 experts (agents) : « trouve l\'accroche » → « écrit le texte » → « découpe les plans » ; plus de bandeau terminal','TRAVELLING latéral','tic + glissé'],
 scene:()=>[['expert-hook','Trouve l\'accroche','HOOKS.md'],['expert-script','Écrit le texte','SCRIPT.md'],['expert-structure','Découpe les plans','la planche']].map(([n,d,f],i)=>`<div class="agc" style="left:${120+i*720}px;top:${640+i*80}px;${i>1?'opacity:.55;filter:blur(3px)':''}"><h5><span class="ico i-ag" style="width:64px;height:64px;font-size:30px">${i+1}</span>${d}</h5><p style="font-family:'JetBrains Mono';font-size:26px;color:#8A93A8">(${n})</p><div class="st ${i<1?'ok':'run'}">${i<1?'✓ fait':'en cours'}</div><div style="margin-top:14px;font:600 24px Inter;color:#6B7385">→ ${f}</div></div>`).join('')+[0,1].map(i=>`<div class="flow" style="left:${780+i*720}px;top:${800+i*80}px;width:60px"></div>`).join(''),
 hud:()=>BLK(3,'Tes experts')+T(`Ils travaillent<br><span class="mk g">à la chaîne.</span>`,230,'s')+`<div class="lbl" style="left:600px;top:120px">(agents)</div>`},
{row:'K',t:32.2,sub:[S8,3],cam:{s:1},cap:['« Et ça continue même ordi fermé. »','Le capot se ferme ; l\'iPhone (app Claude, onglet Code) continue, étapes en français','RACK FOCUS ordi → téléphone','clac + 4 tics'],
 scene:()=>`<div style="filter:blur(8px);opacity:.8">${MAC(-260,1180,700,-90)}</div>`+PHONE(250,500,560,APPFR(4),0),hud:()=>T(`Ordi fermé,<br><span class="mk g">ça continue.</span>`,170,'s')+ST('✓ ordi fermé',640,1330,'st-g',-6)},
{row:'K',t:35.4,sub:[S9,8],cam:{s:1,y:10},cap:['« …tout vit dans ton dossier en ligne, sur GitHub. »','Vraie page du dépôt, « ton dossier en ligne (dépôt GitHub) » ; ~/.claude grisé : « ce qui reste sur ton ordi ne te suit pas »','GRUE vers le haut','3 flux + verrou'],
 scene:()=>BROWSER(50,330,980,640,'github.com/harimalal/reflex-ia',GHREPO(true))+`<div class="card" style="left:60px;top:1030px;width:960px;padding:26px 34px;font:900 40px Inter">Ton dossier en ligne <span style="font:700 26px 'JetBrains Mono';color:#8A93A8">(dépôt GitHub)</span></div><div class="card" style="left:160px;top:1200px;width:760px;padding:24px 32px;filter:grayscale(1);opacity:.85"><div style="font:800 36px 'JetBrains Mono'">~/.claude</div><div style="font:700 27px Inter;color:#6B7385;margin-top:6px">ce qui reste sur ton ordi ne te suit pas</div></div>`,
 hud:()=>T(`À une <span class="mk c">condition.</span>`,190,'s')+ST('RESTE ICI',640,1330,'st-c',-8)},
];
