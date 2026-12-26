import subprocess,re,sys
P=sys.argv[1];d=float(sys.argv[2]) if len(sys.argv)>2 else .13
e=subprocess.run(['ffmpeg','-i',P,'-af',f'silencedetect=n=-38dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',e)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
a=0
for i,(s,f) in enumerate(zip(st,en)):
    if s-a>.05:print(f'{a:.2f}-{s:.2f} ({s-a:.2f})',end='  ')
    a=f
print(f'{a:.2f}-fin')
