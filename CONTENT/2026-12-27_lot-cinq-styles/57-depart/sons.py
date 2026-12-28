# Bruits de la gare. Signature : la palette, un clac sec de plastique + un petit corps grave.
_pal=np.random.default_rng(57)
def _un(f=1.,g=1.):
    t=tt(.05);a=_pal.uniform(.85,1.2)*f
    return g*(bp(no(.05),1700*a,7200)*np.exp(-t*230)*.9+.55*np.sin(2*np.pi*1150*a*t)*np.exp(-t*170)+.5*np.sin(2*np.pi*330*a*t)*np.exp(-t*110))
def _serie(d,dens,forme):
    x=np.zeros(int((d+.1)*SR));n=int(d*dens)
    for i in range(n):
        p=(i+_pal.uniform(-.4,.4))/n;p=min(max(p,0),1);k=int(p*d*SR);y=_un(g=_pal.uniform(.35,1)*forme(p));x[k:k+len(y)]+=y
    return x
def palette(): return nrm(_un(.9))
def vague(): return nrm(_serie(.42,85,lambda p:.35+.65*p))
def fou(): return nrm(_serie(.66,110,lambda p:np.sin(np.pi*min(1,p*1.1+.12))**.6))
def claque():
    t=tt(.26);x=1.1*np.sin(2*np.pi*(105+80*np.exp(-t*60))*t)*np.exp(-t*24)+.8*bp(no(.26),900,6500)*np.exp(-t*75)
    for k in range(7):
        i=int(_pal.uniform(0,.035)*SR);y=_un(g=_pal.uniform(.4,.9));x[i:i+len(y)]+=y
    return nrm(x)
def volet():
    t=tt(.12);return nrm(bp(no(.12),700,4200)*np.exp(-t*70)+.7*np.sin(2*np.pi*240*t)*np.exp(-t*60))
def aiguille():
    x=np.zeros(int(1.25*SR))
    for i in range(12):
        y=tictac();k=int((i*.098)*SR);x[k:k+len(y)]+=y*(.6+.4*(i%2))
    return nrm(x)
def valise():
    t=tt(.24);return nrm(1.*np.sin(2*np.pi*(88+60*np.exp(-t*45))*t)*np.exp(-t*22)+.5*bp(no(.24),350,2600)*np.exp(-t*60)+.25*np.sin(2*np.pi*2900*t)*np.exp(-t*90))
def plaque():
    t=tt(.2);return nrm(.8*np.sin(2*np.pi*410*t)*np.exp(-t*42)+.35*np.sin(2*np.pi*1230*t)*np.exp(-t*60)+.6*bp(no(.2),1200,6000)*np.exp(-t*120))
def trait():
    d=.24;t=tt(d);return nrm(bp(no(d),2200,6500)*np.sin(np.pi*t/d)**.7)
def sifflet():
    d=.42;t=tt(d);e=np.clip(t/.02,0,1)*np.clip((d-t)/.07,0,1);b=1+.35*np.sin(2*np.pi*34*t);ph=2*np.pi*(2480*t+6*np.sin(2*np.pi*34*t)/34)
    return nrm((np.sin(ph)+.35*np.sin(2.02*ph)+.18*bp(no(d),2000,5200))*e*b)
def demarre():
    d=1.1;t=tt(d);x=.7*lp(no(d),170)*3*np.clip(t/.15,0,1)
    for k in(0,.2,.36,.49,.6,.7,.79,.87,.95):
        i=int(k*SR);u=tt(.14);y=np.sin(2*np.pi*74*u)*np.exp(-u*30)+.35*bp(no(.14),300,1800)*np.exp(-u*55);x[i:i+len(y)]+=y[:len(x)-i]
    return nrm(x*np.clip((d-t)/.3,0,1))
def freins():
    d=.7;t=tt(d);return nrm(bp(no(d),1500,5200)*np.sin(np.pi*np.clip(t/d,0,1))**1.4)
def passage():
    d=.62;t=tt(d);e=np.exp(-((t-.27)/.13)**2);x=(lp(no(d),420)*2.2+.5*bp(no(d),500,3200))*e
    for k in(.14,.24,.34,.44):
        i=int(k*SR);u=tt(.1);x[i:i+len(u)]+=.9*np.sin(2*np.pi*92*u)*np.exp(-u*38)
    return nrm(x)
def roulis():
    d=1.7;t=tt(d);x=.35*lp(no(d),260)*2*np.sin(np.pi*t/d)**.5
    for b in np.arange(.1,1.55,.36):
        for q in(0,.085):
            i=int((b+q)*SR);u=tt(.09);y=np.sin(2*np.pi*120*u)*np.exp(-u*45)+.4*bp(no(.09),700,3000)*np.exp(-u*80);y=y[:len(x)-i];x[i:i+len(y)]+=y
    return nrm(x)
def casq():
    t=tt(.22);return nrm(np.sin(2*np.pi*(130+60*np.exp(-t*50))*t)*np.exp(-t*28)+.7*bp(no(.22),300,2400)*np.exp(-t*48))
def casq2():
    t=tt(.12);return nrm(np.sin(2*np.pi*170*t)*np.exp(-t*45)+.5*bp(no(.12),300,2000)*np.exp(-t*70))
def souffle():
    d=.5;t=tt(d);return nrm(bp(no(d),350,2600)*np.sin(np.pi*t/d)**2)
