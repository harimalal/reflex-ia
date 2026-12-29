import json,subprocess as sp,sys,concurrent.futures as cf,re
SYS="Tu es Claude, un assistant utile. Tu réponds en français, brièvement."
def ask(q,m='haiku',effort='low',sysp=SYS):
    for _ in range(2):
        r=sp.run(['claude','-p',q,'--model',m,'--tools','','--system-prompt',sysp,'--effort',effort,'--output-format','json','--no-session-persistence'],stdin=sp.DEVNULL,capture_output=True,text=True,timeout=150)
        try: d=json.loads(r.stdout); return dict(q=q,m=list(d['modelUsage'])[0],effort=effort,r=d['result'],cout=d['total_cost_usd'],tok=d['usage']['output_tokens'])
        except Exception as e: err=str(e)+r.stderr[-200:]
    return dict(q=q,m=m,effort=effort,r='ERREUR '+err,cout=0,tok=0)
def lot(jobs,out,w=6):
    with cf.ThreadPoolExecutor(w) as p: R=list(p.map(lambda j:ask(*j),jobs))
    json.dump(R,open(out,'w'),ensure_ascii=False,indent=1);print('coût',round(sum(x['cout'] for x in R),3));return R
