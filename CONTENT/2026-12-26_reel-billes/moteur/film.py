# Rendu du film. python film.py brouillon|final [plans…]  — reprise : une image déjà faite n'est pas refaite.
import sys,os,time,json,fcntl; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import montage as M; from plans import *; from bpy_extras.object_utils import world_to_camera_view as wc
Q=sys.argv[1]; NOMS=sys.argv[2:] or [p[0] for p in M.PLANS]; W=ICI+'/../work/img-'+Q
PCT,SPP,PAS=(30,3,2) if Q=='brouillon' else (200/3,8,1)
EXTRA={'deborde':8,'fin':6}
def verrou():
    # partage de la machine : le verrou commun est pris image par image ; après 45 s d'attente on continue quand même
    f=open('/tmp/render.lock','w'); t=time.time()
    while time.time()-t<45:
        try: fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB); break
        except OSError: time.sleep(1)
    return f
def rendu(sc,ch):
    if os.path.exists(ch): return False
    f=verrou() if Q=='final' else None; sc.render.filepath=ch+'.tmp.png'; bpy.ops.render.render(write_still=True); os.replace(ch+'.tmp.png',ch)
    if f: f.close()
    return True
def cadre(sc,p,n,off):
    # rectangle qui contient tout ce qui bouge (billes projetées, avec marge pour ombres et reflets), en fractions d'image
    X=[];Y=[]; cam=sc.camera
    B=p.B; a=B.a; i0=round(off*30)
    for k in range(a.shape[1]):
        v=a[i0:i0+n+1,k,:3]; ok=~np.isnan(v[:,0]); 
        if ok.sum()<1: continue
        if ok.all() and np.abs(v-v[0]).max()<.02: continue
        for q in v[ok][::2]:
            c=wc(sc,cam,B.loc+Vector(q.tolist())*B.ech)
            if -.05<c.x<1.05 and -.05<c.y<1.05: X.append(c.x);Y.append(c.y)
    if hasattr(p,'num'):
        p.num.data.body=str(len(B.o)); bpy.context.view_layer.update()
        for v in p.num.bound_box: c=wc(sc,cam,p.num.matrix_world@Vector(v)); X.append(c.x);Y.append(c.y)
    x0,x1,y0,y1=min(X)-.075,max(X)+.12,min(Y)-.05,max(Y)+.05
    if p.__class__.__name__=='Ramasse': x0,x1,y1=0,1,1
    if p.__class__.__name__=='Regle': x0,y0=0,.12
    return [max(0,x0),min(1,x1),max(0,y0),min(1,y1)]
for nom,dur,n,off,_,_ in M.PLANS:
    if nom not in NOMS: continue
    d=f'{W}/{nom}'; os.makedirs(d,exist_ok=True); lot=[f for f in range(0,n,PAS)]
    if n-1 not in lot: lot.append(n-1)
    if os.path.exists(d+'/FINI'): continue
    bpy.app.handlers; sc=neuf(pct=PCT,spp=EXTRA.get(nom,SPP) if Q=='final' else SPP); p=PLANS[nom](sc); c=sc.cycles
    if Q=='brouillon': c.max_bounces=6;c.transmission_bounces=6;c.diffuse_bounces=1
    simt=(lambda f: f/30) 
    off2=3.25 if nom=='ramasse' else 0
    if nom=='ramasse': 
        base=p.pose
    if Q=='final' and nom!='deborde':
        for lab,f in (('A',0),('B',n-1)):
            p.pose(simt(f)); rendu(sc,f'{d}/plaque{lab}.png')
            x,y,s=sc.render.resolution_x,sc.render.resolution_y,c.samples; sc.render.resolution_x,sc.render.resolution_y,c.samples=1080,1920,16
            rendu(sc,f'{d}/hd{lab}.png'); sc.render.resolution_x,sc.render.resolution_y,c.samples=x,y,s
        if nom in ('zapier','n8n','make','regle'):
            p.pose(0); b=cadre(sc,p,n,0); rx,ry=sc.render.resolution_x,sc.render.resolution_y; px=[int(b[0]*rx),int(np.ceil(b[1]*rx)),int(b[2]*ry),int(np.ceil(b[3]*ry))]
            json.dump(px,open(d+'/cadre.json','w')); r=sc.render; r.use_border=True; r.use_crop_to_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=px[0]/rx,px[1]/rx,px[2]/ry,px[3]/ry; print('CADRE',nom,px,flush=True)
    t0=time.time(); k=0
    for f in lot:
        ch=f'{d}/{f:04d}.png'
        if os.path.exists(ch): continue
        p.pose(simt(f)); rendu(sc,ch); k+=1
        if k%10==0: print('AVANCE',nom,f,'/',n,round((time.time()-t0)/k,1),'s/image',time.strftime('%H:%M'),flush=True)
    open(d+'/FINI','w').write('ok'); print('PLAN',nom,'fait',round(time.time()-t0),'s',time.strftime('%H:%M'),flush=True)
print('FILM FINI',flush=True)
