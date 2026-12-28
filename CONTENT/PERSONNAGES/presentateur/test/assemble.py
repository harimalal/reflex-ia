"""Recolle les bouches sur chaque position, puis R et polo via dessin.py. POLICE=<.woff2> python3 test/assemble.py <dossier>"""
import cv2,numpy as np,sys,os,subprocess,shutil,json
from concurrent.futures import ThreadPoolExecutor
D=sys.argv[1]
base=cv2.imread('v11/m-base.png')
def masque(c,r,f):
    m=np.zeros(base.shape[:2],np.float32);cv2.ellipse(m,c,r,0,0,360,1,-1);return cv2.GaussianBlur(m,(0,0),f)[...,None]
visage=masque((448,390),(112,150),4);bouche=masque((461,494),(70,46),5)
poses={'pouce':base}
for p in ('paume','haut'):
    b=cv2.imread(f'test/v/{p}.png');poses[p]=(base*visage+b*(1-visage)).astype(np.uint8)
jobs=[]
for p,im in poses.items():
    for b in ('ferme','petit','grand','rond'):
        n=f'{D}/{p}-{b}-base.png';cv2.imwrite(n,(cv2.imread(f'test/v/{b}.png')*bouche+im*(1-bouche)).astype(np.uint8));jobs.append(n)
env=dict(os.environ,CFG=json.dumps({'m':'uni','c':None,'r':[0.675,0.655],'k':0.68}))
def go(n):subprocess.run(['python3','dessin.py',n],env=env,check=True,capture_output=True,timeout=100)
with ThreadPoolExecutor(4) as e:list(e.map(go,jobs))
print(len(jobs),'images')
