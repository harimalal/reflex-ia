# Une seule prise ; seules les pauses entre phrases sont resserrées. Écrit voix.wav, temps.json et ../video/temps.js
import json,numpy as np
from scipy.io import wavfile
sr,x=wavfile.read('audio/voice-raw/prise.wav');x=x/32768.
# id, début, fin dans la prise, pause avant
C=[('hook',10.86,12.74,.30),('vrac',13.41,16.27,.24),('appli',16.95,20.40,.22),('demande',21.23,26.02,.24),('lit',26.78,31.82,.95),('range',32.52,34.05,.75),('sauf',34.77,36.34,.85),('m17',36.85,39.02,.42),('ticket',39.61,42.28,.42),('scan',43.07,43.97,.50),('tampons',44.30,45.14,1.0),('fois',45.43,46.28,.30),('relis',46.87,47.92,.95),('cta',48.37,50.74,.30)]
t=0;out=[];S={};pos=0
for i,a,b,g in C:
    out.append(np.zeros(int(g*sr)));y=x[int(a*sr):int(b*sr)].copy();f=int(.012*sr);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);t+=int(g*sr)/sr;S[i]=t;out.append(y);t+=len(y)/sr
FIN=round(t+1.15,2);out.append(np.zeros(int((FIN-t)*sr)));wavfile.write('voix.wav',sr,(np.concatenate(out)*32767).astype('int16'))
M={i:a for i,a,b,g in C};at=lambda i,r:round(S[i]+r-M[i],2)   # instant final d'un mot repéré dans la prise
K=dict(date=at('lit',27.92),fourn=at('lit',28.77),mont=at('lit',29.65),nom=at('lit',31.47),fin=FIN)
P=[0]+[round(S[i]-d,2) for i,d in(('vrac',.08),('appli',.08),('demande',.06),('lit',.14),('range',.14),('sauf',.10),('m17',.12),('ticket',.12),('scan',.14),('relis',.20))]
r=lambda i,d=0:round(S[i]+d,2)
ST=[[r('vrac'),'Quarante fichiers,'],[at('vrac',14.88),'et pas <b>un nom</b> qui parle.'],[r('appli'),'Ouvre <b>Claude Code</b>.'],[at('appli',18.6),'Dans l’appli d’ordinateur,<br>rien à coder.'],[r('demande'),'Sur une <b>copie</b> du dossier,<br>tu écris :'],[at('demande',22.93),'lis, renomme, range.'],[at('demande',25.05),'Et dis-moi <b>ce qui cloche</b>.'],[r('lit')-.1,'Il ouvre chaque feuille.'],[K['date'],'Date, fournisseur, montant :'],[at('lit',30.58),'elle a enfin <b>un nom</b>.'],[r('range'),'<b>Une minute</b> plus tard,<br>c’est rangé.',392],[r('sauf'),'Sauf que ranger,<br>c’était <b>le plus facile</b>.'],[r('m17'),'Il te manque <b>la 17</b> :'],[at('m17',38.14),'ton loyer d’avril.'],[r('ticket'),'Ce ticket, presque effacé ?'],[at('ticket',41.28),'Il te demande <b>de vérifier</b>.'],[r('scan'),'Et scan 42 ?'],[r('tampons'),'<b>Deux tampons.</b>'],[r('fois'),'Tu l’as payée <b>deux fois</b> ?'],[r('relis'),'Relis <b>avant de valider</b>.'],[r('cta',-.05),''],[at('cta',49.85),'et je t’envoie <b>la demande</b>.',1510]]
open('../video/temps.js','w').write('// écrit par son/plan.py\nwindow.P=%s;window.FIN=%s;window.S=%s;window.K=%s;\nwindow.ST=%s;\n'%(P,FIN,json.dumps({k:round(v,2) for k,v in S.items()}),json.dumps(K),json.dumps(ST,ensure_ascii=False)))
json.dump(dict(P=P,S=S,K=K),open('temps.json','w'));print('durée',FIN,'\nP',P,'\n',{k:round(v,2) for k,v in S.items()},K)
