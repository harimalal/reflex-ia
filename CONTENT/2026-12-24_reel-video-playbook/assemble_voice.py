#!/usr/bin/env python3
"""Voix : chaque phrase (trim/<id>.wav, une seule prise Sadachbia) posée à son instant de voix/timeline.json -> audio/voice-histoire.wav (48 kHz)."""
import json, os, sys, wave, numpy as np, subprocess
H = os.path.dirname(os.path.abspath(__file__)); W = sys.argv[1]; SR = 48000
TL = json.load(open(os.path.join(H, 'voix', 'timeline.json'), encoding='utf-8'))
out = np.zeros(int(TL['total'] * SR) + SR, dtype=np.float64)
for sc in TL['scenes']:
    for s in sc['sent']:
        f = os.path.join(W, 'trim', s['id'] + '.wav'); r = f + '.48k.wav'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-ar', str(SR), '-ac', '1', r], check=True)
        w = wave.open(r); x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2') / 32768; w.close()
        a = int(s['start'] * SR); out[a:a + len(x)] += x
pcm = (np.clip(out, -1, 1) * 32767).astype('<i2')
w = wave.open(os.path.join(H, 'audio', 'voice-histoire.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
print('voix', round(len(out) / SR, 2), 's')
