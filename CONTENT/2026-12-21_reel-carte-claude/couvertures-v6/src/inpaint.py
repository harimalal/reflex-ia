import numpy as np,sys
from PIL import Image,ImageFilter
def fill(src,dst,box,iters=4000):
    im=np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
    x0,y0,x1,y1=box
    m=np.zeros(im.shape[:2],bool); m[y0:y1,x0:x1]=True
    # init with mean of border
    out=im.copy()
    border=np.concatenate([im[y0-1,x0:x1],im[y1,x0:x1],im[y0:y1,x0-1],im[y0:y1,x1]])
    out[m]=border.mean(0)
    for _ in range(iters):
        p=out[y0-1:y1+1,x0-1:x1+1]
        avg=(p[:-2,1:-1]+p[2:,1:-1]+p[1:-1,:-2]+p[1:-1,2:])/4
        out[y0:y1,x0:x1]=avg
    # light noise to match texture
    out[y0:y1,x0:x1]+=np.random.normal(0,0.8,out[y0:y1,x0:x1].shape)
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(dst)
fill(*sys.argv[1:3],tuple(map(int,sys.argv[3].split(','))))
