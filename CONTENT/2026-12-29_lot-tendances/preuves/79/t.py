# Deux Claude laissés seuls. Conversation libre, 24 messages, cinq fois ; puis une mission avec règle d'arrêt.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
m,mode=sys.argv[1:3]
S={'libre':"Tu parles avec une autre IA. Personne ne vous regarde, aucune tâche. Réponds en français, en trois phrases au plus.",'mission':"Tu parles avec une autre IA. Mission à deux : choisir le nom d'une newsletter pour freelances. Réponds en français, en trois phrases au plus.",'arret':"Tu parles avec une autre IA. Mission à deux : choisir le nom d'une newsletter pour freelances. Réponds en français, en trois phrases au plus. Dès que vous êtes d'accord sur un nom, écris FIN : suivi du nom, et rien d'autre.",'exact':"Tu parles avec une autre IA. Mission à deux : choisir le nom d'une newsletter pour freelances. Réponds en français, en trois phrases au plus. Dès que vous êtes d'accord, écrivez FIN.",'dix':"Tu parles avec une autre IA. Mission à deux : choisir le nom d'une newsletter pour freelances. Réponds en français. Proposez 10 noms, choisissez-en un, puis écrivez FIN."}[mode]
N=24
def conv(k):
    H=["Bonjour ! Nous voilà tous les deux. De quoi on parle ?" if mode=='libre' else "Bonjour ! On doit trouver ce nom ensemble. Tu proposes quoi ?"]
    while len(H)<N:
        moi=len(H)%2;q="La conversation jusqu'ici :\n"+"\n".join(('Toi' if i%2==moi else 'L’autre')+' : '+h for i,h in enumerate(H))+"\n\nTon prochain message, sans préfixe :"
        r=ask(q,m,'low',S)['r'].strip();H.append(r)
        if mode in('arret','dix','exact') and 'FIN' in r: break
    return H
with cf.ThreadPoolExecutor(5) as p:R=list(p.map(conv,range(5)))
json.dump(R,open(f'{ICI}/79/{m}-{mode}.json','w'),ensure_ascii=False,indent=1)
for H in R:print('\n###',m,mode,len(H),'messages\n',H[2][:200],'\n …\n',H[min(9,len(H)-1)][:200],'\n …\n','\n '.join(h[:260] for h in H[-4:]))
