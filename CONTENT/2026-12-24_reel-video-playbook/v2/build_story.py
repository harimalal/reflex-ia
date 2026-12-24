#!/usr/bin/env python3
"""Assemble story.html (n°35 v2) : story.template.html + voix/timeline.json + img/meta.json."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
t = open(os.path.join(H, 'story.template.html'), encoding='utf-8').read()
tl = json.load(open(os.path.join(H, 'voix', 'timeline.json'), encoding='utf-8'))
me = json.load(open(os.path.join(H, 'img', 'meta.json'), encoding='utf-8'))
open(os.path.join(H, 'story.html'), 'w', encoding='utf-8').write(t.replace('__TIMELINE__', json.dumps(tl, ensure_ascii=False)).replace('__META__', json.dumps(me)))
print('story.html', tl['total'], 's')
