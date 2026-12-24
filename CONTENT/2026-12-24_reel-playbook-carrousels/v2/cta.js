/* ---------- curseur + CTA ---------- */
function CUR(x,y,t,click,o=1){ let r='';
 if(click!=null&&t>=click&&t<click+.6){ const k=eo(P(t,click,.55)); r=`<div style="position:absolute;z-index:46;left:${f1(x-60*k)}px;top:${f1(y-60*k)}px;width:${f1(120*k)}px;height:${f1(120*k)}px;border-radius:50%;border:4px solid rgba(30,30,45,${f3(.45*(1-k))});background:rgba(30,30,45,${f3(.10*(1-k))})"></div>`; }
 const pr=click!=null&&t>=click&&t<click+.15?.86:1;
 return r+`<svg style="position:absolute;z-index:47;left:${f1(x-6)}px;top:${f1(y-4)}px;opacity:${f3(o)};transform:scale(${pr});transform-origin:6px 4px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.28))" width="46" height="60" viewBox="0 0 23 30"><path d="M2 2v22l6-5.5 4 9 3.6-1.6-4-8.8H20z" fill="#111" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>`; }
const MV=(t,a,d,x0,y0,x1,y1)=>{ const k=ios(P(t,a,d)); return [lerp(x0,x1,k),lerp(y0,y1,k)]; };
const TYP=[CS0+.55,CS0+1.05], PUB=CS0+1.4, CARDT=CS0+2.0;
function CTA(t){
 if(t<CS0) return '';
 const k=eo(P(t,CS0,.45)); const typed=TYPE('CARROUSEL',t,TYP[0],TYP[1]); const posted=t>=PUB+.08;
 const kw=eo(P(t,CS0+.15,.45));
 let h=`<div class="win" style="left:200px;top:330px;width:680px;height:470px;opacity:${f3(kw)};transform:translateY(${f1(40*(1-kw))}px)"><div class="bar"><i style="background:#EC6A5E"></i><i style="background:#F4BF4F"></i><i style="background:#61C554"></i><span style="margin-left:8px">Playbook · Carrousels Instagram</span></div><div class="vp"><img src="${IMG}cap-hero.png" style="width:680px"></div></div>`;
 h+=`<div class="cs" style="transform:translateY(${f1(640*(1-k))}px)"><div class="hdl"></div><div class="ht">Commentaires</div>
  ${posted?`<div class="cm" style="opacity:${f3(P(t,PUB+.08,.25))};background:${t<PUB+.9?'#F5F8FF':'transparent'}"><div class="av" style="background:#D97757">toi</div><div><div class="who">toi<span>à l'instant</span></div><div class="tx"><span class="mk" style="--p:${f3(ios(P(t,PUB+.2,.3)))}">CARROUSEL</span></div></div></div>`:''}
  <div class="cm"><div class="av" style="background:#7FA7E8">CM</div><div><div class="who">camille.design<span>3 min</span></div><div class="tx">CARROUSEL</div></div></div>
  <div class="ci"><div class="av" style="width:72px;height:72px;background:#D97757">toi</div><div class="f">${posted||t<TYP[0]?'<span class="ph">Ajouter un commentaire…</span>':typed+CAR(t)}</div><div class="pub ${typed.length&&!posted?'on':''}">Publier</div></div></div>`;
 const [cx,cy]=MV(t,TYP[1]-.05,.3,700,1450,975,1530);
 if(t>=TYP[1]-.1&&t<PUB+.5) h+=CUR(cx,cy,t,PUB);
 if(t>=CARDT){ const kk=back(P(t,CARDT,.45));
  h+=`<div class="card2" style="left:540px;top:836px;opacity:${f3(cl(kk))};transform:translateX(-50%) translateY(${f1(24*(1-kk))}px) scale(${f3(lerp(.85,1,kk))})"><span class="chip" style="width:46px;height:46px;border-radius:50%;background:${FL.g}">${IC('check',24,'#fff',2.8)}</span>Le playbook · envoyé en message</div>`; }
 return h; }
