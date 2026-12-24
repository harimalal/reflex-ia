"""Assemble story.html à partir de part.css / part.js / part_end.js et des blocs génériques du reel n°33 v4 (fond, sous-titres karaoké, curseur)."""
V='/home/user/reflex-ia/CONTENT/2026-12-24_reel-visuels-claude/video-v4/story.html'
L=open(V,encoding='utf-8').read().split('\n'); g=lambda a,b:'\n'.join(L[a-1:b])
head='''<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<!--
  Reel n°34 : « Tu as perdu combien d'artefacts Claude ? » — le cockpit où tout ce que Claude te construit est rangé par projet.
  Page cockpit reproduite d'après la vraie page (mise en page mobile, polices de remplacement), données lues dans la base le 24/12/2026 (voir FAITS.md).
  Conversations avec Claude = reconstitutions signalées. Style : sobre, sans halo, rien d'incliné, un seul glissé entre deux fenêtres.
  Source générée par build/assemble.py (part.css, part.js, part_end.js).
-->
<base href="../2026-12-18_reel-notion-claude/src/">
'''
css=g(13,23)+'\n'+g(77,91)+'\n'+open('part.css',encoding='utf-8').read()+'\n</style></head><body>\n<div class="grid"></div>\n<div id="stage"></div>\n<div id="sub"><div class="in"></div></div>\n<script src="../../2026-12-24_reel-cockpit-claude/voix/timeline.js"></script>\n<script>\n'
js=g(98,108)+'\n'+g(416,420)+'\n'+open('part.js',encoding='utf-8').read()+'\n'+g(437,459)+'\n'+open('part_end.js',encoding='utf-8').read()+'\n</script>\n</body></html>\n'
open('../story.html','w',encoding='utf-8').write(head+css+js)
