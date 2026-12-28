# Bruits de console, courts et sans mélodie : ondes carrées, bruit écrasé en 5 bits, chutes de hauteur.
def _ph(f):return np.cumsum(f)/SR
def _ca(f,r_=.5):return np.where(_ph(f)%1<r_,1.,-1.)
def _tri(f):return 4*np.abs(_ph(f)%1-.5)-1
def _bits(x,n=5):return np.round(x*(2**(n-1)))/2**(n-1)
def _br(d,pas=6): # bruit « 16 bits » : échantillons tenus
    n=int(d*SR);return np.repeat(r.uniform(-1,1,n//pas+2),pas)[:n]
def _fin(x,a=.004):
    k=int(a*SR);x=x.copy();x[:k//4]*=np.linspace(0,1,k//4);x[-k:]*=np.linspace(1,0,k);return nrm(x)
def _doux(x,f=7500):return lp(x,f)
def choc():
    t=tt(.55);f=38+150*np.exp(-t*22);return _fin(1.1*_tri(f)*np.exp(-t*7)+.7*_doux(_br(.55,14),3200)*np.exp(-t*13)+.35*_doux(_br(.55,40),1500)*np.exp(-t*7))
def boum8():
    t=tt(.35);return _fin(_tri(55+120*np.exp(-t*30))*np.exp(-t*12)+.6*_doux(_br(.35,20),2500)*np.exp(-t*24))
def saut():
    t=tt(.17);return _fin(_doux(_ca(230+1500*t+3500*t*t,.25))*np.exp(-t*9))
def rugit():
    t=tt(.6);f=95+30*np.sin(2*np.pi*31*t)-60*t;return _fin(_doux(_bits(.6*_ca(f,.35)+.6*_br(.6,18)*(.5+.5*np.sin(2*np.pi*27*t)),4),2600)*np.clip(t/.06,0,1)*np.clip((.6-t)/.2,0,1))
def iris():
    t=tt(.34);return _fin(_doux(_br(.34,8),6000)*np.sin(np.pi*t/.34)**2*.6+.4*_doux(_ca(900-2100*t+60*np.sin(2*np.pi*40*t),.5),4000)*np.sin(np.pi*t/.34))
def glisse():
    t=tt(.24);return _fin(bp(_br(.24,4),700,6500)*np.sin(np.pi*(t/.24)**.7)**2)
def valide():
    t=tt(.11);return _fin(_doux(_ca(740+260*(t>.035),.25))*np.exp(-t*26))
def touche8():
    f=r.uniform(.9,1.12);t=tt(.032);return _fin(_doux(_ca(620*f+0*t,.5),5000)*np.exp(-t*80)+.3*_br(.032,3)*np.exp(-t*160),.003)
def lettre8():
    t=tt(.2);return _fin(_tri(70+190*np.exp(-t*45))*np.exp(-t*20)+.55*_doux(_br(.2,9),4500)*np.exp(-t*50))
def reveille():
    t=tt(.4);return _fin(_doux(_ca(140+900*t**1.5+90*np.sin(2*np.pi*24*t),.3),5000)*np.clip(t/.02,0,1)*np.exp(-t*5))
def fusee():
    t=tt(.6);return _fin(bp(_br(.6,5),300,5200)*np.clip(t/.05,0,1)*np.exp(-t*4.2)+.45*_doux(_ca(120+1500*t*t*2,.25),4200)*np.exp(-t*5))
def carton8():
    t=tt(.13);return _fin(bp(_br(.13,5),900,6000)*np.exp(-t*42)+.7*_tri(210-500*t)*np.exp(-t*34))
def piece8():
    t=tt(.13);return _fin(_doux(_ca(1450+900*np.exp(-t*60),.12),9000)*np.exp(-t*30)+.4*np.sin(2*np.pi*4300*t)*np.exp(-t*36))
def pichenette():
    t=tt(.2);return _fin(_doux(_ca(1700-6200*t,.3),7000)*np.exp(-t*14)+.5*_br(.2,3)*np.exp(-t*120))
def touche_coup():
    t=tt(.26);return _fin(_doux(_br(.26,11),4600)*np.exp(-t*20)+.8*_ca(330*np.exp(-t*9)+45,.5)*np.exp(-t*15))
def barre8(): # la jauge se vide cran par cran
    t=tt(.4);return _fin(_doux(_ca(520-700*(np.floor(t*20)/20),.5),3800)*(.5+.5*(np.mod(t*20,1)<.55))*np.clip((.4-t)/.1,0,1))
def aspire():
    t=tt(.6);return _fin(bp(_br(.6,4),500,3600)*(t/.6)**2.2)
def souffle8():
    t=tt(1.15);return _fin(bp(_br(1.15,4),260,4200)*np.clip(t/.05,0,1)*(.8+.2*np.sin(2*np.pi*13*t))*np.clip((1.15-t)/.5,0,1))
def part():
    f=r.uniform(.85,1.2);t=tt(.18);return _fin(_doux(_ca((950*f-3300*t),.25),6000)*np.exp(-t*11))
def gagne8(): # gerbe d'étincelles, sans air
    t=tt(.5);x=np.zeros(len(t))
    for i in range(13):
        k=int(r.uniform(0,.34)*SR);u=tt(.12);y=_ca(r.uniform(900,2900)+0*u,.25)*np.exp(-u*34);x[k:k+len(y)]+=y[:len(x)-k]
    return _fin(_doux(x,8000)+.5*bp(_br(.5,3),2500,9000)*np.exp(-t*8))
def compte():
    t=tt(.045);return _fin(_doux(_ca(1180+0*t,.25),7000)*np.exp(-t*60),.004)
def gronde():
    t=tt(1.);return _fin(_doux(_br(1.,60),420)*np.sin(np.pi*t)**.8+.4*_tri(44+5*np.sin(2*np.pi*9*t))*np.sin(np.pi*t))
def foule8(): # quatre cents petits pas
    t=tt(1.);x=np.zeros(len(t))
    for i in range(90):
        k=int(r.uniform(0,.9)*SR);u=tt(.03);y=(_ca(r.uniform(180,480)+0*u)*.6+_br(.03,8))*np.exp(-u*110)*r.uniform(.3,1);x[k:k+len(y)]+=y[:len(x)-k]
    return _fin(_doux(x,3600)*np.clip(t/.25,0,1))
def tuile8():
    t=tt(.22);return _fin(_tri(95+260*np.exp(-t*50))*np.exp(-t*17)+.6*_doux(_br(.22,7),6500)*np.exp(-t*48)+.3*_ca(480+0*t,.25)*np.exp(-t*45))
def papier8():
    t=tt(.1);return _fin(bp(_br(.1,2),1800,9500)*np.sin(np.pi*t/.1)**.6*r.uniform(.6,1))
def vague8():
    t=tt(.6);return _fin(bp(_br(.6,3),500,8000)*np.clip(t/.22,0,1)**2*np.clip((.6-t)/.25,0,1)*(.7+.3*np.sin(2*np.pi*38*t)))
def chute8(): # l'ampoule s'éteint : une seule descente
    t=tt(.7);return _fin(_doux(_ca(420*np.exp(-t*3.6)+38,.5),2800)*np.clip((.7-t)/.3,0,1)*(.6+.4*(np.mod(t*17,1)<.6)))
def tic8():
    t=tt(.09);return _fin(_doux(_ca(310+0*t,.5),3200)*np.exp(-t*38)+.4*_br(.09,6)*np.exp(-t*130))
def roule8():
    t=tt(.24);return _fin(_doux(_br(.24,7),6000)*(np.mod(t*42,1)<.35)*.9+.3*_ca(240+0*t)*(np.mod(t*42,1)<.2))
def equipe():
    t=tt(.3);return _fin(sum(a*np.sin(2*np.pi*q_*t)*np.exp(-t*k) for q_,a,k in((2150,.8,16),(3410,.5,22),(5230,.3,30)))+.8*_br(.3,4)*np.exp(-t*70)+.6*_tri(130+0*t)*np.exp(-t*30))
def porte8():
    t=tt(.34);return _fin(_doux(_br(.34,16),2600)*np.exp(-((t-.05)/.05)**2)+_tri(75+100*np.exp(-np.clip(t-.16,0,1)*40))*(t>.16)*np.exp(-np.clip(t-.16,0,1)*18))
def pare():
    f=r.uniform(.92,1.1);t=tt(.24);return _fin(sum(a*np.sin(2*np.pi*q_*f*t)*np.exp(-t*k) for q_,a,k in((1870,1,20),(2990,.7,26),(4710,.4,34)))+.7*_br(.24,3)*np.exp(-t*90))
def disparait():
    t=tt(.45);return _fin(_doux(_br(.45,5),7000)*(np.mod(t*24,1)<.5)*np.exp(-t*5)*.8+.4*_doux(_ca(1300-2300*t,.25))*np.exp(-t*6))
def grince():
    t=tt(.42);return _fin(_doux(_ca(150+190*t+26*np.sin(2*np.pi*21*t),.12),3000)*np.sin(np.pi*t/.42)**.7)
