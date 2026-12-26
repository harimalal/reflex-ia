"""Son du n°42, entièrement synthétisé : un geste = un son. temps.json -> bruits.wav, fond.wav (48 kHz stéréo)."""
import json,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
T=json.load(open('temps.json'))['T'];SR=48000;N=int(SR*T['fin']);r=np.random.default_rng(42)
fx=np.zeros((N,2));bed=np.zeros((N,2));tt=lambda d:np.arange(int(d*SR))/SR
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,min(b,23000)],'band',fs=SR,output='sos'),x)
lp=lambda x,f:sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
no=lambda d:r.standard_normal(int(d*SR));nrm=lambda x:x/(np.abs(x).max()+1e-9)
def put(t,x,g=1,p=0,dst=None):
    dst=fx if dst is None else dst;i=int(t*SR)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,N-i)];a=(p+1)*np.pi/4;dst[i:i+len(x),0]+=x*g*np.cos(a)*1.3;dst[i:i+len(x),1]+=x*g*np.sin(a)*1.3
def clac(): # tapette : ressort qui part, acier sur bois, lames qui vibrent
    t=tt(.55);c=bp(no(.55),1400,9000)*np.exp(-t*150)+1.1*np.sin(2*np.pi*(105+170*np.exp(-t*75))*t)*np.exp(-t*24)+.5*np.sin(2*np.pi*930*t)*np.exp(-t*60)
    v=sum(a*np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*31*t))*np.exp(-t*k) for f,a,k in((2130,.22,12),(3370,.13,17),(5210,.07,24)));return nrm(np.tanh(1.7*(c+v)))
def plume(d,co=11): # bec sur papier : grattement par traits
    t=tt(d);m=np.abs(np.sin(np.pi*co*t+.6*np.sin(2*np.pi*2.3*t)))**.7;return nrm(bp(no(d),2600,9000)*m*np.sin(np.pi*np.clip(t/d,0,1))**.3+.25*bp(no(d),700,1600)*m)
def feutre(d): # surligneur : souffle feutré + petit crissement qui monte
    t=tt(d);e=np.clip(t/.04,0,1)*np.clip((d-t)/.06,0,1);f=760+520*(t/d)+30*np.sin(2*np.pi*13*t);return nrm(bp(no(d),900,4200)*e+.16*np.sin(2*np.pi*np.cumsum(f)/SR)*e*(.6+.4*np.sin(2*np.pi*27*t)))
def papier(d=.45,a=900,b=7000,fr=.6):
    t=tt(d);e=np.sin(np.pi*np.clip(t/d,0,1)**.7)**1.6;c=np.zeros(len(t))
    for _ in range(int(d*70*fr)):
        i=r.integers(0,max(1,len(t)-500));k=np.exp(-np.arange(500)/r.uniform(20,90));c[i:i+500]+=r.standard_normal(500)*k*r.uniform(.2,1)*e[i]
    return nrm(bp(no(d),a,b)*e*.8+bp(c,1800,11000)*1.3)
def souffle(d,a=200,b=1500): t=tt(d);return nrm(bp(no(d),a,b)*np.sin(np.pi*(t/d)**1.6)**2)
def pose():t=tt(.22);return nrm(bp(no(.22),500,5200)*np.exp(-t*55)+.9*np.sin(2*np.pi*(95+70*np.exp(-t*60))*t)*np.exp(-t*26))
def sourd(f=62):t=tt(.5);return nrm(np.sin(2*np.pi*(f+60*np.exp(-t*35))*t)*np.exp(-t*11)+.4*bp(no(.5),150,1800)*np.exp(-t*45))
def clic():t=tt(.12);return nrm(np.sin(2*np.pi*(520+500*np.exp(-t*90))*t)*np.exp(-t*48)+.4*bp(no(.12),1500,6000)*np.exp(-t*160))
def ressort(d=.5):t=tt(d);return nrm(sum(a*np.sin(2*np.pi*f*t+4*np.sin(2*np.pi*22*t))*np.exp(-t*k) for f,a,k in((410,1,8),(1230,.4,12))))
g=lambda k,d=0:T[k]+d
# accroche
put(.0,souffle(1.15,500,3000),.10,.3);put(.62,ressort(.55),.10);put(g('accroche',1.20),clac(),1.0);put(1.27,papier(.3,1500,9000,1.4),.18)
# résumé : deux traits, un saut, un trait, clac dans le vide
R=T['resume'];put(R-.05,papier(.35,500,6000,.4),.28);put(R+.12,feutre(.5),.42,-.2);put(R+.74,feutre(.51),.42,.1);put(R+1.27,souffle(.66,300,2400),.34);put(R+1.95,feutre(.65),.42);put(R+1.3,ressort(.5),.12);put(R+3.13,clac(),.85,.2)
# téléphone
C=T['carnet'];put(C-.03,souffle(.5,250,1800),.3);put(C+.1,papier(2.2,700,6500,.35),.30);put(C+2.1,papier(2.9,700,5500,.3),.18);put(C+2.27,clic(),.35);put(C+3.42,clic(),.28)
# q1
Q=T['q1'];put(Q+.02,plume(1.15),.26,-.2);put(Q,lp(no(2.0),260)*np.sin(np.pi*np.clip(tt(2.0)/2.0,0,1))*2.2,.5)
for k in range(9):put(Q+.05+.2*k+.004*k*k,clic(),.13,-.5+.12*k)
put(Q+1.0,feutre(.7),.26,.2)
# q2
Q=T['q2'];put(Q+.05,plume(1.7),.24,-.2);put(Q+.1,papier(1.6,900,5000,.15),.2);put(Q+1.78,clac(),.9)
# q3 : trois chiffres et l'euro sortent
Q=T['q3'];put(Q+.05,plume(1.05),.22,-.2)
for k,f in enumerate((58,65,73,87)):put(Q+.40+.13*k,sourd(f),.62,-.45+.3*k)
# q4
Q=T['q4'];put(Q+.05,plume(1.45),.22,-.2);put(Q+.9,sourd(70),.45,-.4);put(Q+.92,clac(),.8,-.3);put(Q+1.45,feutre(.55),.36)
# clic, plongée
Q=T['clic'];put(Q-.03,papier(.35),.22);put(Q+2.24,clic(),.7);put(Q+2.55,souffle(.95,180,2600),.65)
Q=T['ligne'];put(Q+.0,souffle(.5,150,1200),.3);put(Q+.52,pose(),.55,-.4);put(Q+.75,feutre(.4),.42);put(Q+1.1,feutre(.45),.42)
Q=T['page'];put(Q-.02,papier(.5,500,6500,.8),.45)
for i in range(4):put(Q+.05+i*.2,feutre(.26),.24,-.3)
for i in range(4):put(Q+.18+i*.22,plume(.3,16),.18,.4)
# chute : le ressort s'agite, plus rien ne claque
Q=T['chute'];put(Q+.02,feutre(.35),.32);put(Q+.35,feutre(.4),.32);put(Q+.82,ressort(.7),.16)
for i in range(9):put(Q+1.12+i*.045,pose(),.20,-.5+.12*i)
Q=T['appel'];put(Q+.15,plume(1.1,9),.40,.1);put(Q+1.5,souffle(1.2,400,2200),.10,.3)
# fond : contrebasse pincée très discrète, qui se tait après chaque claquement
CL=[1.2,T['resume']+3.13,T['q2']+1.78,T['q4']+.92];bt=60/104;mid=lambda m:440*2**((m-69)/12);sc=[38,45,41,45,38,45,43,45]
q=0
while q*bt<T['fin']:
    t0=q*bt;d=.42;t=tt(d);f=mid(sc[q%8]);put(t0,nrm(np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.22*np.sin(6*np.pi*f*t)*np.exp(-t*15))*np.exp(-t*6.5)*np.clip(t/.004,0,1)*np.clip((d-t)/.05,0,1),.5,0,bed)
    if q%2:t=tt(.07);put(t0,bp(no(.07),3000,9000)*np.exp(-t*70),.07,.3,bed)
    q+=1
tm=np.arange(N)/SR;e=np.clip(tm/.2,0,1)*np.clip((N/SR-tm)/.5,0,1)
for c in CL:e*=1-np.where((tm>c-.05)&(tm<c+1.0),np.clip((tm-c+.05)/.03,0,1)*np.clip((c+1.0-tm)/.35,0,1),0)
bed*=e[:,None];fx[-int(.2*SR):]*=np.linspace(1,0,int(.2*SR))[:,None]
for n,x,k in(('bruits',fx,.8),('fond',bed,.7)):wavfile.write(n+'.wav',SR,(np.clip(x/np.abs(x).max()*k,-1,1)*32767).astype('int16'))
