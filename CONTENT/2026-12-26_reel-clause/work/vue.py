import sys;from PIL import Image
O=sys.argv[1];n=sys.argv[2].split(',');w=int(sys.argv[3]) if len(sys.argv)>3 else 540
im=Image.new('RGB',((w+10)*len(n),w*16//9))
for i,t in enumerate(n): im.paste(Image.open(f'{O}/{float(t):05.2f}.jpg').resize((w,w*16//9),Image.LANCZOS),(i*(w+10),0))
im.save(O+'/v.jpg',quality=90)
