"""Montage piloté par la voix : morceaux de la prise unique -> voix.wav, ../video/temps.js (plans + sous-titres)."""
import json,subprocess
P='audio/voice-raw/prise-posee.wav'
# id, début, fin dans la prise, silence avant (s), sous-titre (| = ligne, *surligné*)
V=[('v00',10.5,11.47,.08,'Tu tapes encore|tout *à la main* ?'),
('v01a',12.33,14.42,.68,'En décembre, Claude|a appris *quatre choses*.'),('v02',15.2,16.24,.46,'La dernière|te *libère les mains*.'),
('v03a',17.32,17.58,.92,'*Quatre.*'),('v03b',17.91,19.3,.42,'Ta boîte perso,|ta *boîte pro* ?'),('v04',20.04,21.2,.42,'Claude fouille|*les deux* d’un coup.'),('v05',21.86,23.83,.78,'Ce soir, demande-lui|qui *attend ta réponse*.'),
('v06a',24.73,24.94,1.0,'*Trois.*'),('v06b',25.71,26.75,.40,'Il te manque|un *présentoir* ?'),('v07a',27.23,27.81,.42,'*Décris-le.*'),('v07b',28.43,29.5,.36,'Claude le dessine|*en 3D*,'),('v07c',29.91,30.89,.40,'avec le patron|*à découper*.'),
('v08a',31.93,32.18,1.30,'*Deux.*'),('v08b',32.76,33.72,.45,'Un client|parle *espagnol* ?'),('v09',34.54,35.5,.42,'Pose ton téléphone|*entre vous*.'),('v10a',36.38,37.02,.50,'Claude traduit,'),('v10b',37.22,37.65,.26,'*à voix haute*.'),
('v11a',38.53,39.04,1.02,'Et *la une*.'),('v11b',39.4,40.54,.48,'Garde *une touche*|enfoncée,'),('v11c',40.96,41.25,.42,'*parle*.'),
('v12',42.06,43.71,.62,'Claude écrit là où est|*ton curseur*.'),('v13a',44.55,45.07,.52,'Tu te reprends ?'),('v13b',45.44,45.9,.36,'Il *corrige*.'),
('v14a',46.84,47.84,1.42,'Alors,|tu *tapes encore* ?'),('v15',48.44,49.13,.52,'*Tu parles !*'),('v16a',50.19,51.18,.62,'Commente|*DÉCEMBRE*,'),('v16b',51.61,52.42,.20,'et je t’envoie|*la fiche*.')]
t=0;R=[]
for i,a,b,g,s in V: t+=g;R.append([i,round(t,3),round(t+b-a,3),a,b,s]);t+=b-a
total=round(t+.95,2);D={r[0]:r[1] for r in R};F={r[0]:r[2] for r in R}
S=dict(A=0,B=round(D['v01a']-.18,2),B1=D['v02'],N4=round(D['v03a']-.22,2),N4b=round(D['v05']-.1,2),N3=round(D['v06a']-.2,2),N3b=round(D['v07a'],2),N2=round(D['v08a']-.2,2),N2b=D['v09'],N2c=D['v10a'],N1=round(D['v11a']-.2,2),N1a=D['v11b'],N1p=D['v11c'],N1b=round(D['v12']-.3,2),N1c=D['v13a'],FIN=round(D['v14a']-.22,2),TP=D['v15'],CTA=round(D['v16a']-.12,2),total=total)
sub=[]
for k,r in enumerate(R):
    a=max(0,r[1]-.06);n=R[k+1][1]-.06 if k+1<len(R) else total
    sub.append([round(a,2),round(min(n,max(r[2]+.45,a+.62)),2),r[5]])
sub[0][0]=0
for s in sub: assert s[1]-s[0]>=.6,s
open('../video/temps.js','w').write('export const S='+json.dumps(S)+';\nexport const SUB='+json.dumps(sub,ensure_ascii=False)+';\n')
json.dump(dict(S=S,V=[r[:3] for r in R]),open('temps.json','w'))
fl=''.join(f"[0:a]atrim={max(0,r[3]-.03):.3f}:{r[4]+.07:.3f},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.012,afade=t=out:st={r[4]-r[3]+.03:.3f}:d=0.07,adelay={int((r[1]-.03)*1000)}[v{k}];" for k,r in enumerate(R))
fl+=''.join(f'[v{k}]' for k in range(len(R)))+f'amix=inputs={len(R)}:normalize=0:duration=longest,apad=whole_dur={total}[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',P,'-filter_complex',fl,'-map','[o]','-ac','1','voix.wav'],check=True)
print(S);print('min sous-titre',min(s[1]-s[0] for s in sub))
