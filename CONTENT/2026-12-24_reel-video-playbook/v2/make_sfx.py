#!/usr/bin/env python3
"""Bruitages sobres du n°35 v2 : un tap par changement de plan, un clic par clic de curseur, un tick par élément qui s'allume."""
import json, os, wave, numpy as np
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000
TOT = json.load(open(os.path.join(H, 'voix', 'timeline.json')))['total']; out = np.zeros(int(TOT * SR) + SR, dtype=np.float64)
rng = np.random.default_rng(35)
def tap(t, amp, f=150, hi=2300, d=.09):
    n = int(d * SR); x = np.arange(n) / SR
    s = np.sin(2*np.pi*f*x)*np.exp(-x*55)*.8 + np.sin(2*np.pi*hi*x)*np.exp(-x*160)*.35 + rng.standard_normal(n)*np.exp(-x*220)*.12
    i = int(t*SR); out[i:i+n] += s*amp
def swish(t, amp, d=.22):
    n = int(d*SR); x = np.arange(n)/SR; env = np.sin(np.pi*x/d)**2
    s = np.convolve(rng.standard_normal(n), np.ones(18)/18, 'same')*env
    i = int(t*SR); out[i:i+n] += s*amp*3
cuts = [2.0,3.4,5.0,7.65,11.4,14.3,19.25,21.8,25.05,28.8,33.05,36.35]
for c in cuts: tap(c, .5)
for t in [.15,.45,.75,1.05,1.3]: tap(t, .22, 320, 3200, .05)          # le compteur qui file
tap(2.78, .6, 220, 4200); tap(37.45, .6, 220, 4200)                    # clics « envoyer » / « publier »
for t in [3.85,3.98,4.11,4.24,4.37]: swish(t, .18)                      # pages qui se déploient
for t in [17.23,17.96,18.61,18.81]: tap(t, .3, 260, 2800, .06)          # colonnes des métiers
for t in [19.3,19.65,20.0,20.55,20.85,21.15]: tap(t, .26, 200, 2600, .06)  # schémas
for t in [22.08,22.6,23.12,23.6,23.9,24.42]: tap(t, .2, 300, 3000, .05)    # lignes surlignées
for t in [23.86,24.71]: tap(t, .3)
tap(27.7, .35, 180, 2400)                                               # la définition s'ouvre
for t in [29.95,30.55,31.15]: swish(t, .26, .3)                         # cartes retournées
for k in range(5): swish(33.15+k*.22, .14, .18)                         # livres rangés
out = out/max(1e-9, np.abs(out).max())*.6
pcm = (np.clip(np.stack([out,out],1),-1,1)*32767).astype('<i2')
w = wave.open(os.path.join(H,'audio','sfx.wav'),'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close(); print('sfx ok')
