# Contrôle du cadrage sans rendu : boîtes à l'écran (pixels 1080×1920) des textes et des bocaux.
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from plans import *
from bpy_extras.object_utils import world_to_camera_view as wc
for nom in (sys.argv[1].split(',') if len(sys.argv)>1 else PLANS):
    sc=neuf(pct=100); p=PLANS[nom](sc); p.pose(3.5 if nom!='hook' else 0)
    if hasattr(p,'num'): p.num.data.body=str(len(p.B.o))
    bpy.context.view_layer.update(); print('==',nom)
    for o in bpy.data.objects:
        if o.type=='FONT' or o.name.startswith('bocal'):
            c=[wc(sc,sc.camera,o.matrix_world@Vector(v)) for v in o.bound_box]; X=[v.x*1080 for v in c]; Y=[(1-v.y)*1920 for v in c]
            print(f"  {(o.data.body if o.type=='FONT' else 'BOCAL')!r:22} x {min(X):5.0f}-{max(X):5.0f}  y {min(Y):5.0f}-{max(Y):5.0f}")
