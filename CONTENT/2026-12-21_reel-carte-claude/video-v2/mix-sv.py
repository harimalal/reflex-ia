#!/usr/bin/env python3
"""Mix sans voix : bruitages + nappe, loudnorm 2 passes (-14 LUFS, TP -1.5), mux sans réencoder la vidéo.
Usage : python3 mix-sv.py <dossier_audio> <video_muette> <sortie.mp4>"""
import json, subprocess, sys
A, V, OUT = sys.argv[1:4]
pre = f"[0:a]volume=0.55[s];[1:a]volume=1.0[b];[s][b]amix=inputs=2:normalize=0:duration=longest,atrim=0:28.5"
r = subprocess.run(["ffmpeg","-hide_banner","-i",f"{A}/sfx.wav","-i",f"{A}/bed.wav","-filter_complex",
    pre+",loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}")+1])
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
      f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(["ffmpeg","-y","-hide_banner","-loglevel","error","-i",f"{A}/sfx.wav","-i",f"{A}/bed.wav","-i",V,
    "-filter_complex",pre+","+ln+",aresample=48000[a]","-map","2:v","-map","[a]","-c:v","copy",
    "-c:a","aac","-b:a","192k","-shortest",OUT],check=True)
print("ok", OUT)
