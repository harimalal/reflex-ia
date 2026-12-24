/* ---------- sons (un par geste, sobres) ---------- */
const EV=[]; const ev=(type,t,o={})=>EV.push({type,t:+t.toFixed(3),...o});
ev('ticks',.12,{n:12,dur:1.9});
ev('pop',S('s1')-.05); ev('ticks',WT('s1','ai'),{n:9,dur:.9}); ev('ding',S('s2')+.2,{f:988});
ev('whoosh',TA1,{dur:.45,up:true});
for(let i=0;i<9;i++) ev('tick',S('s3')+.05+i*.05,{f:1500+i*60});
ev('pop',S('s4')+.25);
for(let j=0;j<6;j++) ev('pop',S('s5')+.2+j*.34);
for(let i=0;i<8;i++) ev('tick',S('s6')+.1+i*.095,{f:1700+i*45});
ev('tick',TCL1,{f:1900}); ev('pop',TCL1+.08); for(let j=0;j<5;j++) ev('tick',TCL1+.2+j*.11,{f:1400+j*70});
ev('pop',TCL2); ev('whoosh',TCL2+.04,{dur:.35,up:true}); ev('ding',WT('s7','lien')+.05,{f:1108});
ev('pop',S('s8')-.04);
ev('whoosh',TA2,{dur:.45,up:true}); ev('ticks',S('s9'),{n:12,dur:.9}); [0,1,2].forEach(i=>ev('pop',S('s9')+.75+i*.12)); ev('ding',S('s9')+1.7,{f:1046});
ev('pop',S('s10')); ev('tick',S('s10')+.2,{f:1800});
ev('whoosh',TA3,{dur:.45,up:true}); for(let i=0;i<SKL.length;i++) ev('tick',S('s11')+i*.09,{f:1500+i*50}); ev('pop',WT('s11','skill')+.1); ev('ding',WT('s11','skill')+.5,{f:1174});
ev('whoosh',TA4,{dur:.45,up:true}); ev('pop',WT('s12','livre')-.05); ev('ding',WT('s12','note')+.25,{f:988}); ev('pop',WT('s12','lien')); ev('ding',WT('s12','lien')+.35,{f:1108}); ev('pop',WT('s12','pourquoi')); ev('ding',WT('s12','pourquoi')+.4,{f:1244});
ev('pop',S('s13')-.04); ev('whoosh',TA5,{dur:.45,up:true}); [0,1,2].forEach(i=>ev('pop',TA5+.3+i*.12)); [ 'court','moyen','long' ].forEach((w,i)=>ev('tick',WT('s14',w),{f:1400+i*250})); ev('ding',WT('s14','terme')+.2,{f:1318});
ev('whoosh',TA6,{dur:.45,up:true}); ev('ticks',TYP2[0],{n:9,dur:.8}); ev('tick',SND,{f:1700}); ev('pop',SND+.1); ev('whoosh',SND+.1,{dur:.3,up:true});
ev('ding',WT('s17','compare')+.45,{f:988}); ev('ding',WT('s17','comble')+.35,{f:1108}); ev('pop',WT('s17','trous')-.2); ev('pop',WT('s17','trous')+.15);
ev('whoosh',TA7,{dur:.45,up:true}); ev('pop',TA7+.15); ev('whoosh',CS0,{dur:.45,up:true}); ev('ticks',TYP[0],{n:7,dur:.5}); ev('tick',PUB,{f:1700}); ev('pop',PUB+.08); ev('ding',CARDT+.1,{f:1046});
window.EVENTS=EV.slice().sort((a,b)=>a.t-b.t);
/* ---------- couvertures : window.__cover(n) ---------- */
window.__cover=(n)=>{
 document.getElementById('sub').style.display='none';
 const st=document.getElementById('stage');
 const frame=(label,body,bg)=>`<div class="win" style="top:670px;height:900px"><div class="bar"><i style="background:#FF6058"></i><i style="background:#FFBD2E"></i><i style="background:#28C940"></i><div class="u">${label}</div></div><div class="wb" style="${bg||''}">${body}</div></div>`;
 const pill=`<div style="position:absolute;left:50%;top:300px;transform:translateX(-50%);background:#fff;border-radius:999px;padding:10px 22px;font:800 26px Inter;letter-spacing:1px;box-shadow:0 2px 8px rgba(40,40,90,.08);white-space:nowrap;z-index:40">REFLEX IA · N°34</div>`;
 const ttl=h=>`<div class="ttl2" style="top:372px;height:260px;font-size:98px;letter-spacing:-3.6px"><div>${h}</div></div>`;
 const T={1:[`Tu as ${mk(9,0,'perdu')} combien<br>d'artefacts Claude ?`,frame('claude.ai · Artefacts',ARTV(2.0))],
  2:[`<span class="num" style="font-size:112px;letter-spacing:-4px">132</span> artefacts.<br>${mk(9,0,'Tous retrouvés.')}`,frame('Cockpit personnel',`<div style="position:absolute;inset:0;background:#F6F5F1">${CK1(S('s5')+2.6)}</div>`)],
  3:[`Tout Claude<br>${mk(9,0,'au même endroit')}`,frame('Cockpit personnel · en chiffres',`<div style="position:absolute;inset:0;background:#FAF9F5">${STV(S('s10')-.1)}</div>`)]}[n];
 st.innerHTML=pill+ttl(T[0])+T[1]; };
window.__ready=Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>i.onload=i.onerror=r)));
render(0);
