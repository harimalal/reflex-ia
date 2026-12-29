import json,subprocess as sp
Q=["Je vends des carnets en ligne. Trouve-moi trois idées de promo pour janvier.","Développe la deuxième.","Écris le mail pour l'annoncer.","Raccourcis-le.","Propose trois objets de mail.","Écris le post Instagram qui va avec.","Donne une version plus drôle.","Écris la réponse à une cliente qui demande si la promo marche sur les frais de port.","Écris la fiche produit du carnet ligné.","Et celle du carnet à points.","Fais-moi un planning de publication sur une semaine.","Résume tout ça en cinq lignes."]
S="Tu es Claude, un assistant utile. Réponds en français."
def go(q,rid=None):
    a=['claude','-p',q,'--model','sonnet','--tools','','--system-prompt',S,'--effort','low','--output-format','json']+(['--resume',rid] if rid else [])
    d=json.loads(sp.run(a,stdin=sp.DEVNULL,capture_output=True,text=True).stdout);u=d['usage'];return d['session_id'],u['input_tokens']+u['cache_read_input_tokens']+u['cache_creation_input_tokens'],u['output_tokens'],u,d['result']
import sys
R=[]
if sys.argv[1]=='long':
    s=None
    for i,q in enumerate(Q): s,i_,o,u,r=go(q,s);R.append(dict(q=q,entree=i_,sortie=o,cache=u['cache_read_input_tokens'],r=r));print(i+1,i_,o,u['cache_read_input_tokens'],flush=True)
else:
    s,i_,o,u,r=go("\n".join(f"{i+1}. {q}" for i,q in enumerate(Q)));R=[dict(entree=i_,sortie=o,r=r)];print('groupé',i_,o)
print(sys.argv[1],'total entrée',sum(x['entree'] for x in R),'sortie',sum(x['sortie'] for x in R));json.dump(R,open('t6-'+sys.argv[1]+'.json','w'),ensure_ascii=False,indent=1)
