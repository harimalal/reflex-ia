def sifflet():
    d=.62;t=tt(d);tr=.55+.45*np.sin(2*np.pi*31*t);e=np.clip(t/.02,0,1)*np.clip((d-t)/.06,0,1)*np.where((t>.17)&(t<.23),.05,1)
    return nrm((np.sin(2*np.pi*2750*t+3*np.sin(2*np.pi*31*t))+.5*np.sin(2*np.pi*2960*t)+.35*bp(no(d),2200,5200))*tr*e)
def plante(): # panneau lourd planté dans la place
    t=tt(.55);x=1.3*np.sin(2*np.pi*(52+95*np.exp(-t*38))*t)*np.exp(-t*9)+.8*bp(no(.55),160,2400)*np.exp(-t*38);k=np.zeros(len(t));i=int(.1*SR);k[i:]=(.35*bp(no(.55),900,4200)*np.exp(-t*60))[:-i];return nrm(x+k)
def visseuse():
    d=.36;t=tt(d);f=np.clip(t/.07,0,1)*150+95;p=2*np.pi*np.cumsum(f)/SR;x=np.sign(np.sin(p))*.5+np.sin(p*7)*.45+.35*bp(no(d),1800,6500);x[int(.31*SR):]*=.25;return nrm(lp(x,5200)*np.clip(t/.02,0,1)*np.clip((d-t)/.05,0,1))
def clochette():
    d=.42;t=tt(d);return nrm(sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((2480,1,13),(5240,.5,20),(7900,.25,30)))+.4*bp(no(d),3000,9000)*np.exp(-t*300))
def bulle():
    t=tt(.11);return nrm(np.sin(2*np.pi*(320+2600*t*r.uniform(.8,1.3))*t)*np.exp(-t*34)+.25*bp(no(.11),1500,5000)*np.exp(-t*120))
def lettre(): # lettre en bois qui bascule
    t=tt(.26);f=r.uniform(.8,1.25);return nrm(np.sin(2*np.pi*150*f*t)*np.exp(-t*28)+.7*np.sin(2*np.pi*410*f*t)*np.exp(-t*45)+.7*bp(no(.26),700,4200)*np.exp(-t*70))
def brouhaha(): # murmure de foule fabriqué, sans mots
    d=2.4;t=tt(d);x=np.zeros(len(t))
    for _ in range(26):
        f0=r.uniform(95,230);ph=np.cumsum(f0*(1+.08*np.sin(2*np.pi*r.uniform(1,3)*t+r.uniform(0,6))))/SR;s=2*(ph%1)-1;a=r.uniform(350,800);v=bp(s,a,a*1.5)+.6*bp(s,a*2.6,a*3.4);g=np.clip(np.sin(2*np.pi*r.uniform(2.5,5)*t+r.uniform(0,6))+r.uniform(-.2,.4),0,1);x+=v*g*r.uniform(.4,1)
    return nrm(x)*np.clip(t/.3,0,1)*np.clip((d-t)/.7,0,1)
def petitspas():
    d=.9;x=np.zeros(int(d*SR))
    for _ in range(11):
        p=pas()*r.uniform(.3,1);i=int(r.uniform(0,d-.13)*SR);x[i:i+len(p)]+=p
    return nrm(x)
def galop(): # la foule qui court
    d=1.1;x=np.zeros(int(d*SR));t=tt(d)
    for _ in range(64):
        p=pas()*r.uniform(.3,1);i=int(r.uniform(0,d-.13)*SR);x[i:i+len(p)]+=p
    return nrm(x+.35*bp(no(d),60,260))*np.clip(t/.08,0,1)*np.clip((d-t)/.15,0,1)
def grince():
    d=.4;t=tt(d);return nrm(bp(np.sign(np.sin(2*np.pi*np.cumsum(330+190*np.sin(2*np.pi*2.4*t))/SR)),700,3600)*np.sin(np.pi*t/d))
def tole(): # plaque métallique
    t=tt(.5);return nrm(sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((410,1,12),(930,.8,16),(1710,.6,20),(2890,.4,28)))+.8*bp(no(.5),500,5000)*np.exp(-t*55))
def souffle():
    d=.5;t=tt(d);return nrm(bp(no(d),250,1900)*np.sin(np.pi*np.clip(t/d,0,1)**1.6)**2)
def peinture():
    d=.4;t=tt(d);return nrm(bp(no(d),900,4200)*np.sin(np.pi*t/d)**.7)
