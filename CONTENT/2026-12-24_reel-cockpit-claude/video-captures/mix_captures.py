#!/usr/bin/env python3
"""Mixage de la version « captures » : voix v4 inchangée (audio/voice-histoire.wav) + nappe très discrète + taps sobres, −14 LUFS (deux passes).
Usage : python3 -I mix_captures.py <video_muette.mp4> <sortie.mp4>"""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(H, 'audio')
VIDEO, OUT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]); TOTAL = json.load(open(os.path.join(H, 'shots.json')))['total']
run = lambda a: subprocess.run(a, capture_output=True, text=True)
mix = ('[0:a]pan=stereo|c0=c0|c1=c0,volume=1.0[v];[v]asplit=3[vm][vk1][vk2];'
       '[2:a]volume=0.30[b];[b][vk1]sidechaincompress=threshold=0.015:ratio=9:attack=15:release=350:makeup=1[bd];'
       '[1:a]volume=0.55[x];[x][vk2]sidechaincompress=threshold=0.03:ratio=3:attack=10:release=200:makeup=1[xd];'
       '[vm][bd][xd]amix=inputs=3:normalize=0:duration=first[m]')
inp = ['-i', os.path.join(A, 'voice-histoire.wav'), '-i', os.path.join(A, 'sfx.wav'), '-i', os.path.join(A, 'bed.wav')]
ln = 'loudnorm=I=-14:TP=-1.5:LRA=11'
p1 = run(['ffmpeg', '-hide_banner', '-nostats', *inp, '-filter_complex', mix + f';[m]{ln}:print_format=json[o]', '-map', '[o]', '-f', 'null', '-'])
js = json.loads(p1.stderr[p1.stderr.rindex('{'):p1.stderr.rindex('}') + 1])
ln2 = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
       f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
wav = os.path.join(A, 'mix-captures.wav')
r = run(['ffmpeg', '-y', '-loglevel', 'error', *inp, '-filter_complex', mix + f';[m]{ln2},aresample=48000,afade=t=out:st={TOTAL - 0.5:.3f}:d=0.5[o]', '-map', '[o]', '-ac', '2', wav])
if r.returncode: sys.exit(r.stderr)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
r = run(['ffmpeg', '-y', '-loglevel', 'error', '-i', VIDEO, '-i', wav, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(TOTAL), '-movflags', '+faststart', OUT])
if r.returncode: sys.exit(r.stderr)
print(OUT, round(os.path.getsize(OUT) / 1048576, 1), 'Mo ·', js['input_i'], 'LUFS avant normalisation')
