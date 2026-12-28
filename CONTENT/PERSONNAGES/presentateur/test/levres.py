"""Ramène les lèvres des 4 bouches à la teinte du modèle validé (v10/05). python3 test/levres.py"""
import cv2,numpy as np
def lab(f):return cv2.cvtColor(cv2.imread(f),cv2.COLOR_BGR2LAB).astype(np.float32)
zone=np.zeros((1200,896),np.uint8);cv2.ellipse(zone,(461,496),(64,36),0,0,360,1,-1)
ref=lab('v10/05-base.png')
def levres(x):
    peau=np.median(x[430:445,330:370].reshape(-1,3),axis=0)     # joue
    m=(zone>0)&(x[...,0]>peau[0]+6)&(x[...,0]<215)&(x[...,1]>peau[1]-1)
    return cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
cible=np.median(ref[levres(ref)],axis=0)
for b in ('ferme','petit','grand','rond'):
    x=lab(f'test/v/{b}.png');m=levres(x);d=cible-np.median(x[m],axis=0)
    p=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)[...,None]
    cv2.imwrite(f'test/v05/{b}.png',cv2.cvtColor(np.clip(x+d*p,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR));print(b,int(m.sum()),d.round())
