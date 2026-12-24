#!/bin/bash
# Usage : build/sheet.sh <nom> t1 t2 ... -> planche 5 par ligne dans le scratchpad
SH=/tmp/claude-0/-home-user-reflex-ia/e82fb097-23ce-5cff-acb1-83ca43b635e7/scratchpad/s34; N=$1; shift
rm -rf $SH/$N; NODE_PATH=$(npm root -g) node shot.cjs svg $SH/$N "$@" 2>&1 | grep -v "^$" | head -5
python3 - "$SH/$N" <<'PY'
import sys,glob
from PIL import Image
d=sys.argv[1]; fs=sorted(glob.glob(d+'/0*.png'))
ims=[Image.open(f).convert('RGB').resize((432,768)) for f in fs]
cols=5; rows=(len(ims)+cols-1)//cols
W=Image.new('RGB',(432*cols,768*rows),(255,255,255))
for i,im in enumerate(ims): W.paste(im,((i%cols)*432,(i//cols)*768))
W.save(d+'/sheet.png'); print(W.size,[f.split('/')[-1][:-4] for f in fs])
PY
