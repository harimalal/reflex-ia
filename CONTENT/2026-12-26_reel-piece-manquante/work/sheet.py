import sys
from PIL import Image
o=sys.argv[1]; ims=[Image.open(p).convert('RGB') for p in sys.argv[2:]]; h=1100
ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]; W=sum(i.width+10 for i in ims)
s=Image.new('RGB',(W,h),'white'); x=0
for i in ims: s.paste(i,(x,0)); x+=i.width+10
s.save(o,quality=88)
