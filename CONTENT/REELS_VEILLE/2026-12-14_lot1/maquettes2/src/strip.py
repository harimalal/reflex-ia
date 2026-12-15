import sys
from PIL import Image
n=sys.argv[1]
ims=[Image.open('opt%s-%d.png'%(n,i)).resize((360,640)) for i in range(1,7)]
w=Image.new('RGB',(360*6,640));[w.paste(im,(i*360,0)) for i,im in enumerate(ims)];w.save('/tmp/p%s.png'%n)
