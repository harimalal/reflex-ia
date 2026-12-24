#!/usr/bin/env python3
"""Assemble story.html à partir de story.template.html + shots.json + timeline.json (voix v4 inchangée)."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(H, 'story.template.html'), encoding='utf-8').read()
shots = json.load(open(os.path.join(H, 'shots.json'), encoding='utf-8'))
tl = json.load(open(os.path.join(H, 'timeline.json'), encoding='utf-8'))
out = tpl.replace('__SHOTS__', json.dumps(shots, ensure_ascii=False)).replace('__TIMELINE__', json.dumps(tl, ensure_ascii=False))
open(os.path.join(H, 'story.html'), 'w', encoding='utf-8').write(out)
print('story.html :', len(shots['shots']), 'plans,', len(shots['captions']), 'titres,', shots['total'], 's')
