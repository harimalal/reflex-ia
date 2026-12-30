#!/usr/bin/env python3
"""Portes de la Reel Factory. Une porte rouge bloque la suite, comme le build bloque un article.
factory.py choix                          la table angle → structure → format
factory.py controle <lot> <phase> [film]  phases : 1 fiche · 2 texte · 3 planche · 4 note · 5 vidéo · 6 livraison
factory.py etat <lot>                     où en est chaque vidéo"""
import json,os,re,subprocess as sp,sys
sys.dont_write_bytecode=True
K=os.path.dirname(os.path.abspath(__file__));C=json.load(open(K+'/choix.json'));AMI=os.path.join(K,'../script-ami/controle-script.py')
lit=lambda p:json.load(open(p)) if os.path.exists(p) else None
films=lambda L:sorted(d for d in os.listdir(L) if re.match(r'\d\d+-',d) and os.path.isdir(L+'/'+d))
def total(n): return round(sum(C['notes'][k]*n.get(k,0)/10 for k in C['notes']),1)
def p1(L,f):
    e=[];x=lit(f'{L}/{f}/fiche.json')
    if not x: return ['fiche.json absente']
    for k in('sujet','reference','angle','type_angle','promesse','preuve','hook','moule','accroche_origine','hooks_ecartes','structure','format','pourquoi','limite','phrase_a_envoyer','mot'):
        if not x.get(k): e.append(f'fiche : « {k} » vide')
    if x.get('mot') not in(None,'')+tuple(C['mots']): e.append('mot à commenter hors liste : '+', '.join(C['mots']))
    a=C['angles'].get(x.get('type_angle'))
    if not a: return e+['type_angle inconnu : '+', '.join(C['angles'])]
    if x['structure'] not in a['structure']: e.append(f"structure {x['structure']} hors de {a['structure']} pour l'angle {x['type_angle']}")
    if x['format'] not in a['formats']: e.append(f"format {x['format']} hors de {a['formats']} pour l'angle {x['type_angle']}")
    p=os.path.join(L,x.get('preuve') or '?')
    if not os.path.exists(p) or (os.path.isdir(p) and not os.listdir(p)): e.append('preuve introuvable : '+p)
    h=x.get('hook') or ''
    if not re.search(r'\bIA\b|Claude|ChatGPT|Gemini|agent|\bMake\b|NotebookLM',h): e.append("accroche : l'outil ou le sujet n'est pas nommé (« IA », « Claude », « ChatGPT »…)")
    if len(re.split(r'(?<=[!?.])\s',h)[0].split())>14: e.append('accroche : première phrase de plus de 14 mots')
    if len(x.get('hooks_ecartes') or [])<2: e.append('il faut deux accroches rivales écartées, avec la raison')
    return e
def lot(L):
    e=[];X=[lit(f'{L}/{f}/fiche.json') or {} for f in films(L)];n=len(X);F=[x.get('format') for x in X];fam=[C['formats'].get(v,'?') for v in F]
    if n>1:
        for v in set(F):
            m=3 if v=='concept-objet' else 1
            if F.count(v)>m: e.append(f'lot : format {v} pris {F.count(v)} fois')
        if fam.count('concept')>max(1,round(n*.3)): e.append('lot : trop de concepts imagés (30 % au plus)')
        # série de classements demandée par Hari (29/12/2026) : un visuel de classement différent par vidéo suffit
        if n>=5 and len(set(fam))<3 and set(fam)!={'classement'}: e.append('lot : il faut des fenêtres, des écrans filmés et un concept')
        o=[x.get('objet') for x in X if x.get('format')=='concept-objet']
        if len(set(o))<len(o) or None in o: e.append('lot : chaque concept a son propre « objet »')
    return e
def p2(L,f):
    r=sp.run([sys.executable,'-I',AMI,f'{L}/{f}/contenu.json'],capture_output=True,text=True).stdout
    return [l for l in r.split('\n') if l.startswith('ERREUR')] if 'PASSE' in r or 'CORRIGER' in r else ['contrôle du texte impossible']
def p3(L,f):
    e=[];h=f'{L}/{f}/film.html';p=f'{L}/planches/{f}.jpg'
    if not os.path.exists(h): return ['film.html absent']
    H=open(h).read();pales=re.findall(r"fond\(([^)]*)\)",H)  # skill video-styles : fond(centre, milieu, bord), tous très pâles
    if 'clair.css' not in H and not re.search(r'video-styles|/o/kit\.js',H): e.append("fond : clair.css ou video-styles absent (fonds colorés interdits)")
    for v in re.findall(r'#([0-9A-Fa-f]{3,6})',' '.join(pales)):
        v=v if len(v)==6 else ''.join(x*2 for x in v);t=[int(v[i:i+2],16) for i in(0,2,4)]
        if min(t)<205 or max(t)-min(t)>45: e.append(f'fond trop coloré : #{v}')
    bruits=set(re.findall(r"son\([^;]*?,'([a-z]+)',\.?\d",open(h).read()));dispo=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../video-libre/son.py')).read()+(open(f'{L}/{f}/sons.py').read() if os.path.exists(f'{L}/{f}/sons.py') else '')
    manque=[b for b in bruits if f'def {b}(' not in dispo and f"'{b}'" not in dispo]
    if manque: e.append('bruits introuvables (copier sons.py dans le film) : '+', '.join(manque))
    if not os.path.exists(p): e.append('planche absente')
    elif os.path.getmtime(p)<os.path.getmtime(h): e.append('planche plus vieille que le film : la refaire')
    return e
def p4(L,f):
    T=lit(f'{L}/{f}/notes.json')
    if not T: return ['notes.json absent : faire noter par reel-critique']
    d=T[-1];s=total(d['notes']);e=[f"{k} : {d['notes'].get(k,0)}/10 (plancher {C['plancher']})" for k in C['notes'] if d['notes'].get(k,0)<C['plancher']]
    if s<C['seuil']: e.append(f"note {s}/100 (seuil {C['seuil']})")
    e+=['défaut bloquant : '+b for b in d.get('bloquants',[])]
    if d.get('juge') in(None,'','moi'): e.append('la note doit venir d\'un juge indépendant')
    if e and len(T)>=C['tours_max']: e.append(f"{len(T)} tours : changer d'angle ou de format, pas de détail")
    return e
def p5(L,f):
    v=f'{L}/{f}/{f}.mp4';c=f'{L}/{f}/controle.txt';e=[]
    if not os.path.exists(v): return ['vidéo absente']
    if not os.path.exists(c) or 'PASSE' not in open(c).read(): e.append('controle-reel.sh non passé (controle.txt)')
    if os.path.exists(L+f'/{f}/tex/provisoire'): e.append('voix provisoire')
    # le fond doit rester clair dans les quatre coins hauts et latéraux
    for t in(1,12,25):
        b=sp.run(['ffmpeg','-v','error','-ss',str(t),'-i',v,'-frames:v','1','-vf','crop=1070:60:5:10,scale=6:1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
        for i in range(0,len(b),3):
            r=b[i:i+3]
            if min(r)<170 or max(r)-min(r)>70: e.append(f'fond trop coloré ou sombre à {t} s : {tuple(r)}');break
    return e
def p6(L,f):
    n=f.split('-')[0];R=os.path.join(L,'../REELS_INSTAGRAM');e=[x+' absent' for x in(f'reel-instagram-reflexia-{n}.mp4',f'couverture-reel-instagram-reflexia-{n}.png') if not os.path.exists(f'{R}/{x}')]
    g=f'{L}/LEGENDES.md'
    if not os.path.exists(g) or f'N°{n} ' not in open(g).read(): e.append('légende absente de LEGENDES.md')
    return e
P={'1':p1,'2':p2,'3':p3,'4':p4,'5':p5,'6':p6}
if __name__=='__main__':
    a=sys.argv[1:]
    if not a or a[0]=='choix':
        for k,v in C['angles'].items(): print(f"{k:<12} {v['quand']}\n{'':12} structure {'/'.join(v['structure'])} · formats {', '.join(v['formats'])}")
        sys.exit()
    L=a[1].rstrip('/');mauvais=0
    if a[0]=='etat':
        for f in films(L):
            ok=[k for k in P if not P[k](L,f)];T=lit(f'{L}/{f}/notes.json') or [];print(f"{f:<16} portes vertes : {' '.join(ok) or 'aucune':<12} notes : {' → '.join(str(total(x['notes'])) for x in T) or '—'}")
        sys.exit()
    ph=a[2]
    for f in([a[3]] if len(a)>3 else films(L)):
        e=P[ph](L,f);mauvais+=bool(e);print(('VERT ' if not e else 'ROUGE'),f,*['\n      '+x for x in e])
    if ph=='1' and len(a)<4:
        e=lot(L);mauvais+=bool(e);print('VERT  lot varié' if not e else 'ROUGE '+'; '.join(e))
    sys.exit(bool(mauvais))
