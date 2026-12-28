# Bruits du film n°59 : tapis, faisceau, bip, tunnel, bac, alarme. Aucune note tenue, aucune mélodie.
def moteur(): # tapis qui roule : grondement + joints qui passent sur les rouleaux
    d=1.5;t=tt(d);e=np.clip(t/.18,0,1)*np.clip((d-t)/.5,0,1);x=lp(no(d),260)*2.4+bp(no(d),500,1500)*.22
    c=np.zeros(len(t))
    for k in np.arange(.08,d-.15,.135):
        i=int(k*SR);n=int(.05*SR);u=np.arange(n)/SR;c[i:i+n]+=(np.sin(2*np.pi*190*u)*np.exp(-u*90)+.5*r.standard_normal(n)*np.exp(-u*220))*.5
    return nrm((x+c*.8)*e)
def ronron(): # la valise dans le tunnel
    d=.85;t=tt(d);e=np.sin(np.pi*t/d)**.8;return nrm(bp(no(d),90,420)*(.6+.4*np.sign(np.sin(2*np.pi*27*t)))*e)
def faisceau(): # le balayage : souffle électrique qui se déplace
    d=.7;t=tt(d);x=bp(no(d),2200,6200)*np.sin(np.pi*t/d)**2;return nrm(x*(.7+.3*np.sin(2*np.pi*50*t)))
def vent():
    d=.42;t=tt(d);return nrm(bp(no(d),300,2400)*np.sin(np.pi*(t/d)**.7)**2)
def bip(): # détection
    t=tt(.11);return nrm((np.sin(2*np.pi*1850*t)+.35*np.sin(2*np.pi*3700*t))*np.clip(t/.004,0,1)*np.clip((.11-t)/.03,0,1))
def alarme(): # deux coups secs, avec l'écho du hall pour ne pas couper net
    d=.62;t=tt(d);m=np.zeros(len(t))
    for a in(0,.2):
        u=t-a;m=np.maximum(m,np.where(u<0,0,np.where(u<.12,np.clip(u/.004,0,1),np.exp(-np.maximum(u-.12,0)*34))))
    x=np.tanh(2.4*(np.sin(2*np.pi*690*t)+.6*np.sin(2*np.pi*923*t)));return nrm(x*m*np.clip((d-t)/.05,0,1))
def arret(): # le tapis pile
    t=tt(.38);return nrm(np.sin(2*np.pi*(62+80*np.exp(-t*35))*t)*np.exp(-t*15)+.6*bp(no(.38),700,3400)*np.exp(-t*34)*(.5+.5*np.sin(2*np.pi*70*t)))
def poseLettre():
    a=papier(.3,1100,8000,.6)*.5;b=pose();x=np.zeros(int(.5*SR));x[:len(a)]+=a;i=int(.2*SR);x[i:i+len(b)]+=b;return nrm(x)
def copie(): # feuille qui se détache
    return papier(.28,1500,9500,.9)
def glisse():return papier(.42,700,5200,.25)
def film1(): # film radio souple
    d=.4;t=tt(d);x=papier(d,1800,9000,.3);return nrm(x+.5*lp(no(d),420)*np.sin(2*np.pi*13*t)*np.exp(-t*8)*3)
def rabat(): # rabat + fermoir
    x=np.zeros(int(.45*SR));a=clac();x[:len(a)]+=a;t=tt(.12);b=nrm(bp(no(.12),2600,9000)*np.exp(-t*120)+.7*np.sin(2*np.pi*2900*t)*np.exp(-t*80));i=int(.09*SR);x[i:i+len(b)]+=b*.6;return nrm(x)
def bouton():
    x=np.zeros(int(.2*SR))
    for k,g in((0,1),(.085,.6)):
        t=tt(.08);b=bp(no(.08),1400,5200)*np.exp(-t*150)+.8*np.sin(2*np.pi*430*t)*np.exp(-t*90);i=int(k*SR);x[i:i+len(b)]+=b*g
    return nrm(x)
def plaque(): # plaque vissée sur la machine
    t=tt(.55);return nrm(1.1*np.sin(2*np.pi*(74+70*np.exp(-t*40))*t)*np.exp(-t*14)+sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in((612,.35,24),(1147,.22,32),(1893,.14,40)))+.6*bp(no(.55),600,4200)*np.exp(-t*60))
def retourne(): # étiquette qui pivote et claque
    x=np.zeros(int(.5*SR));a=papier(.26,900,6500,.4)*.6;x[:len(a)]+=a;b=clac();i=int(.24*SR);n=min(len(b),len(x)-i);x[i:i+n]+=b[:n];return nrm(x)
def bac(): # objet dans un bac en plastique
    t=tt(.34);f=r.uniform(.9,1.12);x=np.sin(2*np.pi*(150*f+60*np.exp(-t*50))*t)*np.exp(-t*22)+.45*np.sin(2*np.pi*520*f*t)*np.exp(-t*38)+.6*bp(no(.34),900,5000)*np.exp(-t*75)
    i=int(.11*SR);x[i:]+=.35*x[:-i];return nrm(x)
def vert(): # relais qui bascule, la barrière s'ouvre
    x=np.zeros(int(.3*SR))
    for k,g,f in((0,.8,900),(.1,1,620)):
        t=tt(.12);b=bp(no(.12),1000,6000)*np.exp(-t*130)+np.sin(2*np.pi*f*t)*np.exp(-t*70);i=int(k*SR);x[i:i+len(b)]+=b*g
    return nrm(x)
def grince(): # chaînes de l'enseigne
    d=.3;t=tt(d);return nrm(bp(no(d),2400,7000)*np.clip(np.sin(2*np.pi*31*t),0,1)**3*np.sin(np.pi*t/d))
