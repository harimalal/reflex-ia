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
