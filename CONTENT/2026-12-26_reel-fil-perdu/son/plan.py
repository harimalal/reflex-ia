"""Montage piloté par la voix : prise.wav -> voix.wav + ../video/temps.json (débuts de plans, repères, sous-titres)."""
import json,subprocess,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
P='prise.wav'
# id, début, fin dans la prise, silence avant, sous-titre, mot fort
V=[('s1',10.83,11.69,.14,'',''),('s2',12.02,13.23,.32,'Le début se défait.','défait.'),
('s3',13.71,15.20,.62,'Au début, tu lui dis :','dis'),('s4',15.35,16.66,.15,'cinq cents euros, maximum.','maximum.'),
('s5',17.36,18.03,.55,'Une heure après,','heure'),('s5b',18.03,18.86,0,"elle t'en propose neuf cents.",'neuf'),
('s6',19.44,20.76,.60,'Mais à chaque message,','Mais'),('s6b',20.98,21.66,.20,'elle relit tout,','tout,'),('s6c',22.03,22.73,.32,'depuis le début.','début.'),
('s7',23.43,24.80,.62,'Sauf que sa place est limitée.','limitée.'),
('s8',25.27,25.81,.50,"Plus c'est long,",'long,'),('s8b',26.00,26.58,.24,'plus elle lit mal.','mal.'),
('s9',27.28,28.60,.62,'Et le début finit résumé,','résumé,'),('s9b',28.76,29.24,.24,'ou coupé.','coupé.'),
('s10',30.21,31.16,.80,'Trois gestes, ce soir.','Trois'),('s11',31.73,31.95,.45,'Un :','Un'),('s11b',32.38,33.87,.30,'un sujet, une conversation.','conversation.'),
('s12',34.82,35.24,.65,'Deux :','Deux'),('s12b',35.47,36.63,.24,'avant de repartir, écris :','écris'),
('s13',36.81,37.89,.30,'',''),('s13b',38.07,39.60,.20,'',''),
('s14',40.37,40.86,.62,'Tu copies,','copies,'),('s14b',41.38,41.62,.36,'tu colles.','colles.'),
('s15',42.57,42.94,.70,'Trois :','Trois'),('s15b',43.12,44.16,.22,'ce qui ne change jamais,','jamais,'),('s15c',44.53,45.48,.30,'mets-le dans un projet.','projet.'),
('s16',46.29,46.57,.66,'Et là,','là,'),('s16b',46.81,47.76,.24,'',''),
('s17',48.48,50.13,.72,'Écris FIL','FIL'),('s17b',50.29,51.25,.18,"je t'envoie la phrase.",'phrase.')]
t=0;R=[]
for i,a,b,g,s,f in V: t+=g;R.append((i,t,b-a,a,b,s,f));t+=b-a
total=round(t+1.0,2);D={r[0]:r[1] for r in R}
pl=[('1',0),('2',D['s3']-.16),('3',D['s5']-.16),('4',D['s6']-.16),('5',D['s7']-.16),('51',D['s8']-.12),('6',D['s9']-.16),('7',D['s10']-.18),('80',D['s12']-.16),('8',D['s13']-.12),('9',D['s14']-.16),('10',D['s15']-.18),('11',D['s16']-.18),('12',D['s17']-.16)]
st=[]
for k,r in enumerate(R):
    if not r[5]: continue
    n=R[k+1][1]-.05 if k+1<len(R) else total; pf=min([p[1] for p in pl if p[1]>r[1]]+[total]); st.append([round(r[1]-.05,3),round(min(n,r[1]+r[2]+.45,pf),3),r[5],r[6]])
json.dump(dict(total=total,plans=[[p,round(a,3)] for p,a in pl],rep={k:round(v,3) for k,v in D.items()},st=st),open('../video/temps.json','w'),ensure_ascii=False,indent=0)
fl=''.join(f"[0:a]atrim={max(0,r[3]-(.03 if r[0]!='s5b' else 0)):.3f}:{r[4]+(.07 if r[0]!='s5' else 0):.3f},asetpts=PTS-STARTPTS,aresample=48000,{'afade=t=in:d=0.012,' if r[0]!='s5b' else ''}{'afade=t=out:st=%.3f:d=0.07,'%(r[4]-r[3]+.03) if r[0]!='s5' else ''}adelay={int((r[1]-(.03 if r[0]!='s5b' else 0))*1000)}[v{k}];" for k,r in enumerate(R))
fl+=''.join(f'[v{k}]' for k in range(len(R)))+f'amix=inputs={len(R)}:normalize=0:duration=longest,apad=whole_dur={total}[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',P,'-filter_complex',fl,'-map','[o]','-ac','1','voix.wav'],check=True)
print(total,[(p,round(a,2)) for p,a in pl])
