#!/usr/bin/env python3
"""Bruitages très sobres de la version « captures » : un léger « tap » à chaque changement de plan, un tick plus discret à chaque changement d'onglet."""
import json, os, wave, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000
sh = json.load(open(os.path.join(H, 'shots.json'), encoding='utf-8')); N = int(sh['total'] * SR) + SR // 2
out = np.zeros(N, dtype=np.float64)
rng = np.random.default_rng(34)
def tap(t, amp):
    n = int(.09 * SR); x = np.arange(n) / SR
    env = np.exp(-x * 55)
    body = np.sin(2 * np.pi * 150 * x) * env * .8 + np.sin(2 * np.pi * 2300 * x) * np.exp(-x * 160) * .35
    noise = rng.standard_normal(n) * np.exp(-x * 220) * .12
    s = int(t * SR); out[s:s + n] += (body + noise) * amp
ev = []
for i, s in enumerate(sh['shots']):
    if i: ev.append((s['t0'], .5))
    if s['type'] == 'swap':
        for _, dt in s['imgs'][1:]: ev.append((s['t0'] + dt, .3))
for t, a in ev: tap(t, a)
out = out / max(1e-9, np.abs(out).max()) * .6
pcm = np.stack([out, out], 1); pcm = (np.clip(pcm, -1, 1) * 32767).astype('<i2')
w = wave.open(os.path.join(H, 'audio', 'sfx.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
print(len(ev), 'bruitages')
