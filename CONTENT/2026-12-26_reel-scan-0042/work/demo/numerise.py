# Transforme les pages en « scans » : gris, bruit, travers, bougé. PDF image, sans aucun texte dedans.
import json,os,shutil,numpy as np
from PIL import Image,ImageFilter
H=os.path.dirname(os.path.abspath(__file__));D=json.load(open(H+'/verite.json'));rg=np.random.default_rng()
for d in D:
    if not d['scan']: continue
    im=Image.open(f"{H}/pages/{d['f']}.png").convert('RGB')
    if d.get('illisible'):
        a=np.asarray(im).astype(float); h,w=a.shape[:2]
        fade=np.clip(.05+.30*np.exp(-np.linspace(0,1,h)/.09),0,1)[:,None,None]   # seul l'en-tête a tenu
        a=246-(246-a)*fade; im=Image.fromarray(a.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(3.2)); im.save(f"{H}/pages/{d['f']}.png")
    pad=Image.new('RGB',(im.width+120,im.height+120),(222,220,215)); pad.paste(im,(60,60))
    im=pad.rotate(float(rg.uniform(-2.2,2.2)),Image.BICUBIC,fillcolor=(222,220,215)); 
    if d['rot']: im=im.rotate(d['rot'],expand=True)
    im=im.resize((int(im.width*.72),int(im.height*.72)),Image.LANCZOS)
    a=np.asarray(im).astype(float); h,w=a.shape[:2]; g=np.linspace(rg.uniform(.86,.95),1,w)[None,:,None]
    a=a*g*.96+rg.normal(0,5,(h,w,1)); Image.fromarray(a.clip(0,255).astype('uint8')).save(f"{H}/dossier/{d['f']}.pdf",resolution=108,quality=70)
shutil.copy(H+'/dossier/facture (3).pdf',H+'/dossier/facture (3) FINAL.pdf')
print(len(os.listdir(H+'/dossier')),'fichiers')
