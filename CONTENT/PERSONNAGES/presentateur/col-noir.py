"""Liseré clair de h1 remplacé par le bleu du polo + couture noire pointillée. python3 col-noir.py"""
import cv2,numpy as np
im=cv2.imread('v8/h1-base.png');h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV)
G=[(358,112),(360,180),(378,240),(408,298),(450,350),(505,395),(520,430),(527,500),(535,552),(500,546),(440,508),(388,458),(340,390),(308,320),(290,245)]
D=[(1042,112),(1036,185),(1008,258),(962,328),(902,385),(878,420),(872,500),(866,550),(905,540),(960,505),(1018,440),(1068,362),(1098,295),(1112,238)]
ch=[np.array([(230+x/3,480+y/3) for x,y in p],np.float32) for p in (G,D)]
z=np.zeros(im.shape[:2],np.uint8)
for p in ch:cv2.polylines(z,[p.round().astype(np.int32)],False,1,9)
clair=(h[...,2]>=80)&~((h[...,0]>=95)&(h[...,0]<=130)&(h[...,1]>=110))&~((h[...,0]<=14)&(h[...,1]>=55)&(h[...,2]<200))&~((h[...,1]<14)&(h[...,2]>238))
m=cv2.dilate(((z>0)&clair).astype(np.uint8),np.ones((3,3),np.uint8))>0
navy=np.median(im[(h[...,0]>=100)&(h[...,0]<=122)&(h[...,1]>=120)],axis=0)
im[m]=navy
k=4;g=cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC)
for p in ch:
    pts=[]
    for a,b in zip(p[:-1],p[1:]):
        n=max(2,int(np.linalg.norm(b-a)*4));pts+=list(a+(b-a)*np.linspace(0,1,n,endpoint=False)[:,None])
    s=0;prev=pts[0]
    for q in pts[1:]:
        s+=np.linalg.norm(q-prev)
        if s%7<4.6:cv2.line(g,tuple((prev*k).astype(int)),tuple((q*k).astype(int)),(14,11,10),int(1.7*k),cv2.LINE_AA)
        prev=q
cv2.imwrite('v9/j0-base.png',cv2.resize(g,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_AREA))
