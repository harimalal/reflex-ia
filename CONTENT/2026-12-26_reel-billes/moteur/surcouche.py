# Écrit la liste des textes, les fait dessiner par Chromium (PNG transparents) et calcule quand chacun s'affiche.
import json,os,subprocess,sys; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import montage as M
ICI=os.path.dirname(os.path.abspath(__file__)); OUT=ICI+'/../work/surcouche'; os.makedirs(OUT,exist_ok=True)
seg={s['id']:s for s in json.load(open(ICI+'/../son/segments.json'))}; L=[]
S=[(seg[k]['debut']+d,seg[k]['fin'],M.insec(t)) for k,d,t in M.SOUS]
bornes=[M.DEB[p[0]] for p in M.PLANS]+[M.TOTAL]
for i,(a,f,t) in enumerate(S):
    b=min([x for x in bornes if x>a+.05]+[S[i+1][0]-.04 if i+1<len(S) else 1e9]+[f+.45]); L.append({'type':'st','texte':t,'y':1556 if M.DEB['ramasse']-.05<=a<M.DEB['choix']-.05 else 1486,'debut':round(a-.04,3),'fin':round(b,3)})
for pl,a,b,t in M.MENTIONS: d=M.DEB[pl]; D=next(p[1] for p in M.PLANS if p[0]==pl); L.append({'type':'mn','texte':M.insec(t),'debut':round(d+a,3),'fin':round(d+min(b,D),3)})
json.dump(L,open(OUT+'/liste.json','w'),ensure_ascii=False,indent=1)
js="""const {chromium}=require('playwright');const fs=require('fs');const O=process.argv[1],H=process.argv[2];const L=JSON.parse(fs.readFileSync(O+'/liste.json'));(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+H);await p.evaluate(()=>document.fonts.ready);let i=0;for(const x of L){const r=await p.evaluate(([t,s,y])=>t=='st'?st_(s,y):mn_(s),[x.type,x.texte,x.y]);await p.evaluate(()=>document.fonts.ready);if(r.left<70||r.right>1000)console.log('LARGE',x.texte,Math.round(r.left),Math.round(r.right));if(!i)console.log(JSON.stringify(r));await p.screenshot({path:O+'/'+i+'.png',omitBackground:true});i++}await b.close()})()"""
subprocess.run(['node','-e',js,OUT,ICI+'/surcouche.html'],check=True)
