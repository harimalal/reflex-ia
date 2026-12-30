# Vérifications demandées par le juge : python3 -B essais_v2.py cout | skill
#  cout  : détail des jetons et du prix pour le tri des 20 mails (103/couts.json)
#  skill : le même skill, installé comme un vrai fichier SKILL.md, sans le citer dans la demande (101/mails-skill-installe.json)
import sys,json,subprocess as sp,concurrent.futures as cf,os
sys.dont_write_bytecode=True;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from essais import TRI,P,S
from q import SYS,VIDE
def j(a,d):
    r=sp.run(['claude','-p']+a+['--output-format','stream-json','--verbose','--no-session-persistence'],stdin=sp.DEVNULL,capture_output=True,text=True,timeout=170,cwd=d)
    L=[json.loads(x) for x in r.stdout.splitlines() if x.startswith('{')];return L
def cout(m):
    f=[x for x in j([TRI,'--model',m,'--tools','','--system-prompt',SYS,'--effort','low'],VIDE) if x.get('type')=='result'][0]
    return dict(m=m,cout=f['total_cost_usd'],usage={k:v for k,v in f['usage'].items() if 'token' in k},par_modele={a:{k:b[k] for k in b if 'oken' in k or 'cost' in k} for a,b in f['modelUsage'].items()})
def skill(_):
    L=j([P,'--model','sonnet','--effort','low','--allowedTools','Skill','--setting-sources','project'],DOS);u=[b.get('input') for x in L if x.get('type')=='assistant' for b in x['message']['content'] if b.get('type')=='tool_use' and b.get('name')=='Skill']
    return dict(q=P,skill_appele=u,r=[x for x in L if x.get('type')=='result'][0]['result'])
if sys.argv[1]=='cout':
    with cf.ThreadPoolExecutor(2) as p:R=list(p.map(cout,['haiku','opus']))
    json.dump(R,open('103/couts.json','w'),ensure_ascii=False,indent=1);print(json.dumps(R,indent=1))
else:
    DOS=sys.argv[2];open(DOS+'/.claude/skills/mail-apres-appel/SKILL.md','w').write(S[S.index('---'):])
    with cf.ThreadPoolExecutor(3) as p:R=list(p.map(skill,range(6)))
    json.dump(R,open('101/mails-skill-installe.json','w'),ensure_ascii=False,indent=1)
    for x in R:print(bool(x['skill_appele']),len(x['r'].split()),x['r'].count('?'),'|',x['r'][:90].replace('\n',' '))
