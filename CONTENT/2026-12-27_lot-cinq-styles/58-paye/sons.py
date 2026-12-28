# Bruits d'atelier d'imprimerie : presse, plomb, massicot, trappe, ressort. Aucune note tenue.
def _e(t,k):return np.exp(-t*k)
def sourd(): # masse de plomb sur le marbre
    t=tt(.55);return nrm(1.3*np.sin(2*np.pi*(44*t+3.2*(1-_e(t,26))))*_e(t,8.5)+.5*bp(no(.55),90,900)*_e(t,30)+.35*bp(no(.55),1500,6000)*_e(t,130))
def presse(): # claquement de presse typographique : deux contacts métal
    d=.2;t=tt(d);a=bp(no(d),1400,8000)*_e(t,120)+.7*np.sin(2*np.pi*190*t)*_e(t,40);b=np.zeros(len(t));i=int(.045*SR);b[i:]=(bp(no(d),2200,9500)*_e(t,170)+.5*np.sin(2*np.pi*1230*t)*_e(t,110))[:len(t)-i];return nrm(a+.6*b)
def clap():
    t=tt(.14);return nrm(bp(no(.14),700,5200)*_e(t,75)+.7*np.sin(2*np.pi*150*t)*_e(t,48))
def type():
    t=tt(.05);f=r.uniform(.85,1.2);return nrm(bp(no(.05),2200,9000)*_e(t,190)+.5*np.sin(2*np.pi*1500*f*t)*_e(t,150))
def goutte(): # le point qui rebondit
    t=tt(.08);f=r.uniform(.92,1.1);return nrm(np.sin(2*np.pi*(420*f*t+1.6*(1-_e(t,60))))*_e(t,62)+.25*bp(no(.08),1500,6000)*_e(t,200))
def petitpas():
    t=tt(.07);f=r.uniform(.9,1.15);return nrm(bp(no(.07),1200,5200)*_e(t,130)+.5*np.sin(2*np.pi*480*f*t)*_e(t,100))
def casse(): # poignée de caractères secoués
    x=np.zeros(int(.4*SR))
    for _ in range(16):
        q=type();i=int(r.uniform(0,.3)**1.4*SR);x[i:i+len(q)]+=q[:len(x)-i]*r.uniform(.3,1)
    return nrm(x)
def glisse(d=.3):
    t=tt(d);return nrm(bp(no(d),500,4200)*np.sin(np.pi*(t/d)**.6)**2)
def plonge():
    d=.5;t=tt(d);x=no(d);return nrm(bp(x,180,900)*(t/d)**2*np.clip((d-t)/.05,0,1)+.6*bp(x,1200,5000)*(t/d)**4*np.clip((d-t)/.04,0,1))
def massicot(): # lame qui descend puis tranche
    d=.36;t=tt(d);a=bp(no(d),3000,11000)*np.clip(t/.16,0,1)**2*(t<.17);b=np.where(t>=.17,_e(t-.17,70),0);return nrm(.5*a+b*(bp(no(d),900,8000)+.8*np.sin(2*np.pi*120*t)))
def grince():
    d=.4;t=tt(d);g=np.sin(2*np.pi*(38+22*t/d)*t)>.6;return nrm(bp(no(d)*g,300,1900)*np.sin(np.pi*t/d))
def ecrase():
    d=.26;t=tt(d);return nrm(bp(no(d),250,1700)*_e(t,17)*(.6+.4*np.sin(2*np.pi*55*t))+.4*np.sin(2*np.pi*(300*t-420*t*t))*_e(t,18))
def affaisse():
    x=np.zeros(int(.6*SR))
    for i in range(7):
        q=clap()*(.35+.1*i);k=int((.05+i*.055)*SR);x[k:k+len(q)]+=q[:len(x)-k]
    return nrm(lp(x,2600))
def fouet():
    d=.26;t=tt(d);return nrm(bp(no(d),700,3800)*np.sin(np.pi*(t/d))**3)
def coup(): # shoot
    t=tt(.4);return nrm(1.2*np.sin(2*np.pi*(62*t+4*(1-_e(t,34))))*_e(t,13)+.9*bp(no(.4),400,4200)*_e(t,52))
def trappe(): # deux battants de bois
    x=np.zeros(int(.42*SR))
    for k,f,g in((0,165,1),(.07,132,.85),(.17,118,.35)):
        t=tt(.24);q=g*(np.sin(2*np.pi*f*t)*_e(t,24)+.7*np.sin(2*np.pi*f*2.7*t)*_e(t,42)+.6*bp(no(.24),300,3000)*_e(t,60));i=int(k*SR);x[i:i+len(q)]+=q[:len(x)-i]
    return nrm(x)
def tend():
    x=np.zeros(int(.5*SR))
    for i in range(11):
        q=type();k=int((.02+.04*i-.0009*i*i)*SR);x[k:k+len(q)]+=q[:len(x)-k]*(.4+.06*i)
    return nrm(x)
def ressort(): # lame qui vibre et s'arrête vite
    d=.5;t=tt(d);m=np.sin(2*np.pi*(27*t-9*t*t));return nrm((np.sin(2*np.pi*175*t+2.2*m)+.5*np.sin(2*np.pi*410*t+3*m))*_e(t,8.5)*(.55+.45*np.abs(m))+.5*bp(no(d),800,5000)*_e(t,90))
def aspire():
    d=.55;t=tt(d);x=no(d);return nrm((bp(x,300,1200)*(1-t/d)+bp(x,1200,5200)*(t/d)**1.5)*np.clip(t/.06,0,1)*np.clip((d-t)/.03,0,1))
def pop():
    t=tt(.14);return nrm(np.sin(2*np.pi*(150*t+5.5*(1-_e(t,30))))*_e(t,30)+.4*bp(no(.14),900,4200)*_e(t,120))
def toc(): # caractère de bois qui tombe sur le tas
    t=tt(.13);f=r.uniform(.8,1.3);return nrm(np.sin(2*np.pi*230*f*t)*_e(t,48)+.6*np.sin(2*np.pi*610*f*t)*_e(t,75)+.5*bp(no(.13),900,5200)*_e(t,110))
def courbe():return papier(.32,500,3000,.2)
def bascule(): # gros interrupteur
    t=tt(.16);return nrm(bp(no(.16),1500,8000)*_e(t,150)+np.sin(2*np.pi*210*t)*_e(t,42)+.4*np.sin(2*np.pi*890*t)*_e(t,85))
