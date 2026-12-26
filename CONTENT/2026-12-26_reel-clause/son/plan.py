"""La voix pilote : prise unique -> voix.wav, temps.json, ../video/temps.js"""
import json,subprocess
V=[('hook',11.09,11.86,.10,''),('plus',12.89,13.43,.95,''),
('res',14.28,15.19,.95,'Alors tu demandes|*un résumé*.'),('saut',15.99,17.66,.60,'Mais un résumé|*peut sauter*~la ligne|*qui mord*.'),
('donne',18.45,20.14,.85,'Donne ton contrat à|*Gemini Notebook*.'),('grat',20.78,22.81,.50,'Gratuit, et il répond|*depuis ton document*.'),('pose',23.54,24.55,.40,'Pose-lui|*quatre questions*.'),
('q1',25.47,26.43,.62,''),('q2',27.13,28.79,1.15,''),('q3',29.68,30.56,1.15,''),('q4',31.37,32.75,1.25,''),
('sauf',33.57,34.63,1.15,'Sauf que lui aussi|*peut se tromper*.'),('clic',35.45,36.51,.45,'Clique|*le petit numéro* :'),('ouvre',36.66,37.77,.72,'il t’ouvre|*la ligne exacte*.'),
('gros',38.51,39.0,.80,'Gros contrat ?'),('jur',39.57,40.65,.32,'Montre-le aussi|*à un juriste*.'),('sais',41.58,43.13,.95,'Maintenant, tu sais|*ce que tu signes*.'),
('com',43.98,44.77,1.15,''),('env',45.16,45.835,.28,'je t’envoie|*les questions*.')]
t=0;R=[]
for i,a,b,g,s in V: t+=g;R.append((i,round(t,3),round(t+b-a,3),a,b,s));t+=b-a
D={r[0]:r[1] for r in R};fin=round(t+1.25,2)
T=dict(accroche=0,resume=D['res']-.18,carnet=D['donne']-.2,q1=D['q1']-.12,q2=D['q2']-.15,q3=D['q3']-.15,q4=D['q4']-.15,clic=D['sauf']-.15,ligne=D['ouvre']-.22,page=D['gros']-.2,chute=D['sais']-.3,appel=D['com']-.15,fin=fin)
T={k:round(round(v*30)/30,4) for k,v in T.items()}
ST=[]
for k,r in enumerate(R):
    if not r[5]: continue
    a=r[1]-.05;n=R[k+1][1]-.05 if k+1<len(R) else fin;b=min(n,r[2]+.5);p=r[5].split('~')
    if len(p)==2: m=r[1]+(16.93-r[3]);ST+=[[a,m]+p[0].split('|'),[m,b]+p[1].split('|')]
    else: ST.append([a,b]+p[0].split('|'))
for s in ST:s[0]=round(s[0],2);s[1]=round(s[1],2)
open('../video/temps.js','w').write('// écrit par son/plan.py à partir de la vraie voix\nexport const T='+json.dumps(T)+';\nexport const ST='+json.dumps(ST,ensure_ascii=False)+';\n')
json.dump(dict(T=T,V=[r[:3] for r in R]),open('temps.json','w'))
fl=''.join(f"[0:a]atrim={r[3]-.03:.3f}:{min(r[4]+(.0 if r[0]=='env' else .07),45.84):.3f},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.012,afade=t=out:st={r[4]-r[3]-(.03 if r[0]=='env' else -.03):.3f}:d=0.06,adelay={int((r[1]-.03)*1000)}[v{k}];" for k,r in enumerate(R))
fl+=''.join(f'[v{k}]' for k in range(len(R)))+f'amix=inputs={len(R)}:normalize=0:duration=longest,apad=whole_dur={fin}[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','prise.wav','-filter_complex',fl,'-map','[o]','-ac','1','voix.wav'],check=True)
print(T);print([(r[0],r[1],r[2]) for r in R])
