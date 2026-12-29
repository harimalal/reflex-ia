# Le devis : prix écrit une seule fois dans les instructions (CLAUDE.md du projet). Base : les mêmes 32 demandes, avec huit VRAIES fiches Skills installées (dossier .claude/skills), et non collées dans la consigne.
import re,json,os,subprocess as sp,tempfile,concurrent.futures as cf
ICI=os.path.dirname(os.path.abspath(__file__));src=open(ICI+'/t.py').read()
ns={};exec('\n'.join(l for l in src.split('\n') if l.startswith(('F=','D='))),ns);F,D=ns['F'],ns['D']
T=tempfile.mkdtemp()
for k,v in F.items():
    os.makedirs(f'{T}/.claude/skills/{k}');t,c=v.split(' : ',1);open(f'{T}/.claude/skills/{k}/SKILL.md','w').write(f'---\nname: {k}\ndescription: {t}. À utiliser dès que la demande s\'y rapporte.\n---\n# {t}\n{c}\n')
def un(j):
    k,q=j;o=''
    for _ in range(2):
        try:o=sp.run(['claude','-p',q,'--model','opus','--effort','low','--setting-sources','project','--allowedTools','Skill','--disallowedTools','Bash,Write,Edit,WebSearch,WebFetch,Agent','--output-format','stream-json','--verbose','--no-session-persistence','--max-turns','4'],stdin=sp.DEVNULL,capture_output=True,text=True,timeout=170,cwd=T).stdout
        except sp.TimeoutExpired: continue
        if '"result"' in o: break
    S=[];r='';c=0
    for l in o.split('\n'):
        try:d=json.loads(l)
        except Exception:continue
        if d.get('type')=='assistant': S+=[b['input'].get('skill') for b in d['message']['content'] if b.get('type')=='tool_use' and b['name']=='Skill']
        if d.get('type')=='result': r=d.get('result','');c=d.get('total_cost_usd',0)
    return dict(q=q,attendu=k,ouvertes=S,r=r,cout=c)
open(T+'/CLAUDE.md','w').write("Tu es l'assistant de ma petite entreprise. Mes prix : accompagnement, 110 € de l'heure.\n")
Q="Fais le devis de Paul : 3 heures d'accompagnement."
with cf.ThreadPoolExecutor(6) as p: R=list(p.map(un,[('devis',Q)]*6))
json.dump(R,open(ICI+'/devis-skills.json','w'),ensure_ascii=False,indent=1)
for x in R: print(x['ouvertes'],'330' in x['r'],x['r'][:500].replace('\n',' '),'\n--')
