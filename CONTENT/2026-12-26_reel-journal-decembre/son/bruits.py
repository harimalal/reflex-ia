"""Son de l'imprimerie, entièrement synthétisé (numpy) : un geste = un son. Lit temps.json -> bruits.wav, rotative.wav (48 kHz stéréo)."""
import json,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
T=json.load(open('temps.json'))['S'];SR=48000;N=int(SR*T['total']);r=np.random.default_rng(39)
fx=np.zeros((N,2));bed=np.zeros((N,2))
tt=lambda d:np.arange(int(d*SR))/SR
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,min(b,23000)],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
no=lambda d:r.standard_normal(int(d*SR))
def put(t,x,g=1,p=0,dst=None):
    dst=fx if dst is None else dst;i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];a=(p+1)*np.pi/4;dst[i:i+len(x),0]+=x*g*np.cos(a)*1.3;dst[i:i+len(x),1]+=x*g*np.sin(a)*1.3
nrm=lambda x:x/(np.abs(x).max()+1e-9)
def frappe(): # marteau sur papier + caisse
    t=tt(.13);f=r.uniform(.93,1.07);return nrm(bp(no(.13),1800,7000)*np.exp(-t*170)+.8*np.sin(2*np.pi*310*f*t)*np.exp(-t*70)+.55*np.sin(2*np.pi*128*f*t)*np.exp(-t*42)+.25*np.sin(2*np.pi*2450*f*t)*np.exp(-t*90))
def cloche(f=2350,d=1.1):
    t=tt(d);return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in((1,1,4.2),(2.76,.45,8),(5.4,.2,14)))/1.6
def papier(d=.45,a=900,b=7000,froisse=.5): # feuille qui glisse : souffle + craquements
    t=tt(d);env=np.sin(np.pi*np.clip(t/d,0,1)**.7)**1.6;x=bp(no(d),a,b)*env
    c=np.zeros(len(t))
    for _ in range(int(d*70*froisse)):
        i=r.integers(0,max(1,len(t)-500));k=np.exp(-np.arange(500)/r.uniform(20,90));c[i:i+500]+=r.standard_normal(500)*k*r.uniform(.2,1)*env[i]
    return nrm(x*.8+bp(c,1800,11000)*1.3)
def pose(g=1): # papier plaqué sur la table
    t=tt(.22);return nrm(bp(no(.22),500,5200)*np.exp(-t*55)+.9*np.sin(2*np.pi*(95+70*np.exp(-t*60))*t)*np.exp(-t*26))
def tampon():
    t=tt(.4);return nrm(1.2*np.sin(2*np.pi*(58+90*np.exp(-t*40))*t)*np.exp(-t*13)+.6*bp(no(.4),200,2600)*np.exp(-t*50))
def snip():
    t=tt(.19);fr=bp(no(.19),3200,12000)*(np.clip(t/.11,0,1)**1.5)*(t<.115);cl=np.where(t>=.115,np.exp(-(t-.115)*110),0)
    return nrm(fr*.7+cl*(np.sin(2*np.pi*4100*t)+.7*np.sin(2*np.pi*6350*t)+bp(no(.19),3000,12000)))
def pli(): # carton plié
    d=.26;t=tt(d);c=np.zeros(len(t))
    for _ in range(26):
        i=int(abs(r.normal(.07,.05))*SR)%(len(t)-900);c[i:i+900]+=r.standard_normal(900)*np.exp(-np.arange(900)/110)*r.uniform(.3,1)
    return nrm(bp(c,350,4200)+.6*np.sin(2*np.pi*170*t)*np.exp(-t*34))
def touche(): 
    t=tt(.1);f=r.uniform(.8,1.3);return nrm(bp(no(.1),1200,5200)*np.exp(-t*110)+.8*np.sin(2*np.pi*620*f*t)*np.exp(-t*75)+.4*np.sin(2*np.pi*1380*f*t)*np.exp(-t*95))
def clac():
    t=tt(.3);return nrm(np.sin(2*np.pi*(120+130*np.exp(-t*55))*t)*np.exp(-t*20)+.8*bp(no(.3),900,5200)*np.exp(-t*85))
def porcelaine():
    t=tt(.7);return nrm(sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((1890,1,11),(3120,.6,15),(4870,.35,22)))+.3*bp(no(.7),400,2000)*np.exp(-t*60))
A,B,N4,N3,N2,N1,FIN,CTA=[T[k] for k in('A','B','N4','N3','N2','N1','FIN','CTA')]
# la une : une frappe par lettre, puis la clochette du chariot
for k in range(15):put(.0+k*.07,frappe(),.62+.12*(k%3==0),-.25 if k%2 else .25)
put(1.10,cloche(),.30,.35);put(B-.02,papier(.75,600,6500,.8),.62,0)
put(B+.92,pose(),.5,0)
for i in range(4):put(B+.62+i*.42+.27,pose(),.75,[-.4,.4,-.4,.4][i])
put(T['B1']-.05,papier(.55,1200,9000,1.),.55,.35);put(T['B1']+.3,papier(.3,500,3500,.3),.25,0)
def crayon(d):
    t=tt(d);return nrm(bp(no(d),1500,5200)*(.55+.45*np.sin(2*np.pi*r.uniform(17,24)*t))*np.sin(np.pi*np.clip(t/d,0,1))**.5)
# 4
put(N4,papier(.55,700,7000,.6),.55,-.6);put(N4+.03,papier(.55,700,7000,.6),.55,.6);put(N4+.55,pose(),.7);put(N4+1.02,pose(),.55,-.2);put(N4+1.7,pose(),.45,-.3)
Z=T['N4b']-.22;q0=N4+1.45;q1=Z-.35
for i in range(4):put(q0+(q1-q0)*i/4+.12,papier((q1-q0)/4*.8,1500,5500,.12),.2,[-.4,-.1,.2,.4][i])
put(Z-.02,papier(.4,900,9000,1.2),.5,.2);put(Z+.38,pose(),.5);put(Z+.62,crayon(.4),.3,-.1);put(Z+1.2,pose(),.45,-.3);put(Z+1.35,papier(.4,700,6000,.5),.35)
for i in range(18):put(Z+1.72+i*.68/18+r.uniform(-.01,.01),frappe(),.17,r.uniform(-.15,.15))
put(Z+2.50,tampon(),.95);put(Z+2.50,pose(),.5)
# 3 : l'objet arrive, s'ouvre, se decoupe, se replie
put(N3,papier(.45,500,6500,.6),.6);put(N3+.48,pose(),.6);put(N3+.86,papier(.4,1200,9000,.8),.35,.2)
for d in(1.2,1.38,1.56,1.72):put(N3+d,pli(),.5,(d-1.45)*1.5)
for i in range(3):put(N3+1.86+i*2*np.pi/15,snip(),.5,.45)
put(N3+2.0,pose(),.35,-.3);put(N3+2.62,papier(.35),.3,.5)
for d in(2.95,3.18,3.42,3.66):put(N3+d,pli(),.62,(d-3.3)*.8)
for i in range(4):put(N3+4.02+i*.13,pose(),.42,.1*i)
put(N3+4.95,pose(),.45);put(N3+5.45,crayon(.45),.28)
# 2
put(N2,papier(.5,500,6000,.7),.6)
for i in range(4):put(N2+.36+i*.21,pli(),.55,-.45+.3*i);put(N2+.36+i*.21,papier(.22,1500,9000,1.),.35,-.45+.3*i)
put(N2+1.35,pose(),.55);put(N2+1.72,pose(),.5,.2);put(N2+1.8,pose(),.35,-.2);put(T['N2b']+.24,clac(),.45);put(T['N2b']+.5,papier(.3,800,4000,.2),.3,-.5)
t=tt(.5);put(T['N2c']-.02,nrm(sum(np.sin(2*np.pi*f*(t-o))*np.clip((t-o)/.01,0,1)*(t>o)*np.exp(-np.clip(t-o,0,9)*9) for f,o in((784,0),(1047,.09)))),.28);put(T['N2c']+.18,pose(),.5,-.2)
# 1
put(N1,papier(.45,600,6500,.6),.6,.4);put(N1+.48,pose(),.55);put(N1+.7,pose(),.45)
D=T['N1a']-N1-.1
for i,j in[(i,j) for i,n in enumerate((6,6,6,2)) for j in range(n)]:
    d=D+((i*7+j*11)%17)*.04;put(N1+d,touche(),.32,-.6+.24*j);put(N1+d+.52,touche(),.13,r.uniform(-.6,.6))
put(N1+D+.55,papier(.5,300,3000,.1),.3);put(N1+D+1.40,clac(),.95);put(N1+D+1.74,pose(),.42,-.4);put(N1+D+1.9,pose(),.42,-.4)
b=T['N1b'];put(b,papier(.9,800,6500,.5),.45,.3);put(b+.7,pose(),.4)
for i in range(31):put(b+.95+i*2.0/31+r.uniform(-.012,.012),frappe(),.17,r.uniform(-.15,.15))
put(b+2.2,clac(),.35);put(b+2.25,papier(.4,900,7000,.6),.35,-.4);put(b+2.58,pose(),.55);put(b+3.35,crayon(.45),.26,-.2);put(b+3.95,papier(.4,900,7000,.6),.35,-.3);put(CTA+.95,crayon(.55),.32)
# chute
put(FIN,papier(.7,500,7000,.9),.65);put(FIN+.6,pose(),.6);put(FIN+1.13,clac(),.4);put(FIN+1.46,porcelaine(),.32,.05);put(T['TP']-.06+.12,tampon(),1.);put(T['TP']+.06,pose(),.6)
put(CTA-.05,papier(.4,300,2600,.3),.22);put(CTA+.02,papier(.3,900,8000,.5),.2,.5);put(CTA+.50,pose(),.30);put(T['total']-.9,cloche(2350,.9),.22,.3)
# rotative : presse feutrée à 112 à la minute + contrebasse pincée
bt=60/112;q=0
sc=[[48,55,52,55],[45,52,48,52],[50,57,53,57],[43,50,47,50]]
midi=lambda m:440*2**((m-69)/12)
while q*bt<T['total']:
    t0=q*bt;bar=sc[(q//4)%4]
    d=.38;t=tt(d);f=midi(bar[q%4]-0)
    put(t0,nrm(np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*16))*np.exp(-t*7)*np.clip(t/.004,0,1)*np.clip((d-t)/.05,0,1),.34,-.1,bed)
    if q%2:
        for m in (bar[0]+16-(1 if (q//4)%4 in(1,2) else 0),bar[1]+12):t=tt(.16);put(t0,np.sin(2*np.pi*midi(m)*t)*np.exp(-t*24)*np.clip(t/.003,0,1),.13,.3,bed)
    t=tt(.12);put(t0,lp(no(.12),240)*np.exp(-t*34)*4,.20,0,bed)
    for h in(0,.5):t=tt(.13);put(t0+h*bt,bp(no(.13),2600,8200)*np.sin(np.pi*t/.13)**2,.055+.03*(h>0),.45 if h else -.45,bed)
    q+=1
f=np.clip(np.arange(N)/SR/.25,0,1)*np.clip((N/SR-np.arange(N)/SR)/.7,0,1);bed*=f[:,None]
fx[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))[:,None]
for n,x,g in(('bruits',fx,.8),('rotative',bed,.7)):wavfile.write(n+'.wav',SR,(np.clip(x/np.abs(x).max()*g,-1,1)*32767).astype('int16'))
