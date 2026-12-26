import sys,glob
from PIL import Image
out,cols,w,*fs=sys.argv[1:]; cols=int(cols); w=int(w); h=w*16//9
R=-(-len(fs)//cols); W=Image.new('RGB',(cols*(w+12),R*(h+12)),(90,90,90))
for i,f in enumerate(fs): W.paste(Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS),((i%cols)*(w+12),(i//cols)*(h+12)))
W.save(out)
