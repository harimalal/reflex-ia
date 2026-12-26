"""Corrections de la critique : poses réparées, clients assis redétourés, ondes du micro une par une, enveloppe sans cœur."""
import sys; sys.argv=[sys.argv[0],'rien']
exec(open(__file__.replace('retouches','poses')).read().split("if veut('poses')")[0])
def ell(shape,cx,cy,rx,ry,f=.25): yy,xx=np.mgrid[:shape[0],:shape[1]]; return np.clip((1-np.hypot((xs_:=xx-cx)/rx,(yy-cy)/ry))/f,0,1)[...,None]
def pose(a,nom,l): p=ecrit(a,nom); fond(nom,p,l); os.remove(p)
o,b=recale(lit('bureau_a'),lit('bureau_c2')); pose(o,'bureau_c',1300)
r=lit('trois')
for s,n in (('trois2','trois'),('trois_c2','trois_c')): o,b=recale(r,lit(s)); print(s,b); pose(signe(o,.575,.64),n,1500)
W,Hh=768,1376; ux,uy=W/613,Hh/1100
# lunettes du violet dans la pose « salut »
A=lit('nuage'); B,b=recale(A,lit('nuage_b')); m=ell(A.shape,.497*W,.4615*Hh,.074*W,.026*Hh,.30); Image.fromarray((A[int(.40*Hh):int(.56*Hh),int(.36*W):int(.66*W)]).astype('uint8')).save(sys.argv[0]+'.a.png') if 0 else None
B=B*(1-m)+A*m; pose(B,'nuage_b',1300)
# nœud papillon du géant, un peu plus bas sous la bouche ronde
G=lit('gros'); C,b=recale(G,lit('gros_c')); x0,x1,y0,y1=int(250*ux),int(346*ux),int(576*uy),int(634*uy); dy=int(32*uy); pa=G[y0:y1,x0:x1]; de=C[y0+dy:y1+dy,x0:x1]
red=nd.binary_fill_holes(nd.binary_closing(pa[...,0]>pa[...,2]+10,iterations=3)); red=nd.binary_opening(red,iterations=2); omb=nd.binary_dilation(nd.shift(red.astype(float),(4,4),order=0)>.5,iterations=3); mk=np.maximum(nd.gaussian_filter(red.astype(float),1),nd.gaussian_filter(omb.astype(float),3))[...,None]
gain=np.median(de[:6].reshape(-1,3),0)/np.median(pa[:6].reshape(-1,3),0); C[y0+dy:y1+dy,x0:x1]=de*(1-mk)+np.where(red[...,None],pa,np.clip(pa*gain,0,255))*mk; pose(C,'gros_c',1300)
# cinq clients assis, détourés sur fond uni
print(sprites('assis',[f'vol{i}' for i in range(5)],marge=16))
for i in range(5):
    q=np.asarray(Image.open(f'{OUT}/s_vol{i}.png')).astype(float); ins=nd.distance_transform_edt(q[...,3]>128); idx=nd.distance_transform_edt(ins<6,return_distances=False,return_indices=True); c=nd.gaussian_filter(q[...,:3],(1,1,0))[tuple(idx)]; w=np.clip((7-ins)/3,0,1)[...,None]
    q[...,:3]=q[...,:3]*(1-w)+c*w; q[...,3]=nd.gaussian_filter((ins>2).astype(float),.9)*255; Image.fromarray(q.clip(0,255).astype('uint8'),'RGBA').save(f'{OUT}/s_vol{i}.png')
# ondes : trois paires d'arcs en vraie pâte procédurale, chacune indépendante (plus aucune découpe)
info=[]
for nom,sg in (('G',-1),('D',1)):
    for j_,rad in enumerate((208,286,364)):
        S=2; cx,cy=540,722; th=np.linspace(-.46,.46,60); P=[(cx+sg*rad*np.cos(t),cy+rad*np.sin(t)) for t in th]; e=20; X0,Y0=min(p[0] for p in P)-70,min(p[1] for p in P)-70; w_,h_=int(max(p[0] for p in P)-X0+70),int(max(p[1] for p in P)-Y0+70)
        m=Image.new('L',(w_*S,h_*S),0); D_=ImageDraw.Draw(m); Q=[((x-X0)*S,(y-Y0)*S) for x,y in P]; D_.line(Q,fill=255,width=e*2*S,joint='curve')
        for x,y in (Q[0],Q[-1]): D_.ellipse((x-e*S,y-e*S,x+e*S,y+e*S),fill=255)
        rgb,al=lettre(np.asarray(m),190,'#CC6A44',70+j_*3+(sg>0),fp=4); avec_ombre(rgb,al,16,11,.40).save(f'{OUT}/s_onde{nom}{j_}.png'); info.append([nom,j_,round(X0,1),round(Y0,1),w_,h_])
json.dump(info,open(f'{OUT}/ondes.json','w'))
# enveloppe ouverte sans cœur : le haut droit devient le miroir du haut gauche
q=np.asarray(Image.open(f'{OUT}/s_envO.png')).copy(); al=q[...,3]>128; ys,xs=np.where(al[int(al.shape[0]*.6)]*np.ones((1,1),bool)); cols=np.where(al[int(al.shape[0]*.6)])[0]; cx=(cols.min()+cols.max())//2
cr=(q[...,0]>q[...,1].astype(int)+55)&al; hy=np.where(cr)[0]; hx=np.where(cr)[1]; print('coeur',hx.min(),hx.max(),hy.min(),hy.max(),'axe',cx,q.shape); Y=hy.max()+14; w=min(cx,q.shape[1]-cx-1); q[:Y,cx:cx+w]=q[:Y,cx-w:cx][:,::-1]; q[:Y,cx+w:]=0
Image.fromarray(q).save(f'{OUT}/s_envN.png')
