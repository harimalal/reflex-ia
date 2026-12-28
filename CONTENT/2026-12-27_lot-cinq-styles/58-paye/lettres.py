"""Contours de Schibsted Grotesk (graisse 900) en unités d'em, y vers le bas → lettres.json. python3 lettres.py"""
import json,os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.basePen import decomposeQuadraticSegment
H=os.path.dirname(os.path.abspath(__file__))
f=TTFont(H+'/../../../.claude/skills/video-moteur/fonts/schibsted-grotesk-latin-wght-normal.woff2')
f=instantiateVariableFont(f,{'wght':900});U=f['head'].unitsPerEm;gs=f.getGlyphSet();c=f.getBestCmap();o={}
n=lambda p:(round(p[0]/U,4),round(-p[1]/U,4))
for ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ÀÉéèêëçàâîôùûœ’«»€°().,;:!?…–—-_[] /+·":
    if ord(ch) not in c:print('absent',ch);continue
    g=gs[c[ord(ch)]];p=DecomposingRecordingPen(gs);g.draw(p);C=[];d='';P=[]
    for op,a in p.value:
        if op=='moveTo':d='M%g %g'%n(a[0]);P=[n(a[0])];der=a[0]
        elif op=='lineTo':d+='L%g %g'%n(a[0]);P.append(n(a[0]));der=a[0]
        elif op=='qCurveTo':
            if a[-1] is None:raise SystemExit('contour sans point '+ch)
            for q,r in decomposeQuadraticSegment(a):
                d+='Q%g %g %g %g'%(n(q)+n(r))
                for u in(.33,.67,1):P.append(n(tuple((1-u)**2*der[k]+2*u*(1-u)*q[k]+u*u*r[k] for k in(0,1))))
                der=r
        elif op=='curveTo':
            d+='C%g %g %g %g %g %g'%(n(a[0])+n(a[1])+n(a[2]));P.append(n(a[2]));der=a[2]
        elif op in('closePath','endPath'):C.append({'d':d+'Z','p':P})
    o[ch]={'a':g.width/U,'c':C}
json.dump(o,open(H+'/lettres.json','w'),separators=(',',':'));print(len(o),os.path.getsize(H+'/lettres.json'))
print({k:round(max(-y for q in o[k]['c'] for x,y in q['p']),3) for k in 'HxdÉ0€?('},{k:len(o[k]['c']) for k in '0oéPi'})
