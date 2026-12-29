import json,subprocess as sp,os,tempfile,concurrent.futures as cf,sys,random,shutil
ICI=os.path.dirname(os.path.abspath(__file__))
def run(prompt,files,out,n=3,tools='Read,Glob,Grep,Skill'):
    def un(i):
        d=tempfile.mkdtemp()
        for k,v in files.items():
            p=os.path.join(d,k);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w').write(v)
        r=sp.run(['claude','-p',prompt,'--model','sonnet','--tools',tools,'--allowedTools',tools,'--setting-sources','project','--effort','low','--output-format','json','--no-session-persistence'],cwd=d,stdin=sp.DEVNULL,capture_output=True,text=True,timeout=280)
        try: j=json.loads(r.stdout);return dict(r=j['result'],m=list(j['modelUsage']),tours=j['num_turns'],cout=j['total_cost_usd'])
        except Exception as e: return dict(r='ERREUR '+str(e)+r.stderr[-300:])
    with cf.ThreadPoolExecutor(3) as p: R=list(p.map(un,range(n)))
    os.makedirs(os.path.dirname(f'{ICI}/{out}'),exist_ok=True)
    json.dump(dict(prompt=prompt,fichiers=files,essais=R),open(f'{ICI}/{out}','w'),ensure_ascii=False,indent=1);print(out,'ok',sum(x.get('cout',0) for x in R))

# 83 · CLAUDE.md : la même demande, sans puis avec la fiche de l'entreprise (entreprise inventée)
MEM='''# Mon activité
Je suis coach en prise de parole en ligne. Je m'appelle Nora.
## Mes clients
Des indépendantes qui n'osent pas se montrer en vidéo.
## Mon offre
« Voix Claire » : 6 séances individuelles, 690 €, paiement en 3 fois possible. Prochaines places : 2 en janvier.
## Comment j'écris
Je tutoie. Phrases courtes. Une seule question à la fin.
Jamais : « n'hésite pas », « je me permets », « accompagnement sur mesure ».
## Règles
Jamais de remise. Jamais de fausse urgence.
'''
Q="Sarah a fait un appel découverte avec moi il y a 5 jours et ne répond plus. Écris-moi le message de relance."
# 84 · skill : des notes d'appel → la suite complète (cliente inventée)
NOTES='''Appel découverte, mardi. Julie, photographe, vend des séances en ligne.
Elle veut 4 clients par mois, elle en a 1.
Bloque : elle n'ose pas annoncer ses prix, son site ne dit pas ce qu'elle fait.
A déjà essayé la pub : 200 € pour rien.
Budget : « pas plus de 800 € ». Temps : 3 h par semaine.
Décide avec son compagnon. Veut démarrer en février.
'''
SKILL='''---
name: apres-appel
description: À utiliser dès qu'on te donne des notes d'appel découverte. Produit la suite complète : synthèse, proposition d'une page, trois relances datées.
---
# Après un appel découverte
Lis les notes. N'invente rien : ce qui manque va dans « À demander ».
Écris un fichier de réponse avec, dans cet ordre :
1. **Ce qu'elle veut** : son objectif chiffré, avec ses mots.
2. **Ce qui la bloque** : deux blocages au plus, avec ses mots.
3. **La proposition** (une page) : un résultat, trois étapes, la durée, le prix, ce qui n'est pas inclus.
4. **Trois relances** : J+2 (récapitulatif), J+5 (répond à son frein principal), J+10 (dernière, porte ouverte).
5. **À demander** : ce que les notes ne disent pas.
Mon offre : « Clarté » : 6 semaines, 750 €. Je tutoie. Jamais de remise.
'''
# 85 · 20 appels : la vraie objection (notes inventées, comptes connus d'avance)
obj={'temps':["« Je ne sais pas quand je vais trouver le temps. »","« Entre les enfants et mes clients, je n'ai pas une soirée. »","« Ça demande combien d'heures par semaine ? J'en ai très peu. »","« Là je suis sous l'eau. »"],
 'prix':["« C'est un budget. »","« Je peux payer en plusieurs fois ? »"],'doute':["« J'ai déjà fait une formation et je ne l'ai jamais finie. »","« Et si ça ne marche pas pour mon métier ? »"],'conjoint':["« Il faut que j'en parle à la maison. »"]}
plan=['temps']*9+['prix']*5+['doute']*4+['conjoint']*2
random.seed(5);random.shuffle(plan);mets=['coach sportive','graphiste','naturopathe','formatrice Excel','photographe','boutique en ligne','consultante RH','prof de yoga']
AP={f'appels/appel-{i+1:02d}.txt':f"Appel découverte n°{i+1}. {random.choice(mets)}.\nElle veut plus de clients réguliers.\nElle a dit : {random.choice(obj[o])}\nElle a aussi demandé : « Ça se passe en visio ? »\nRésultat : pas signé.\n" for i,o in enumerate(plan)}
AP['page-de-vente.md']="# Voix Claire\nOsez la vidéo.\n## Pourquoi nous\nUne méthode unique et complète.\n## Tarif\n690 €. Paiement en 3 fois.\n## Questions\nC'est en visio ? Oui.\n"
P85='''Rôle : tu es mon analyste commercial.
Contexte : le dossier appels/ contient mes appels découverte non signés. page-de-vente.md est ma page actuelle.
Mission : lis TOUS les appels, puis trouve ce qui bloque vraiment.
Format : 1) un tableau objection, nombre d'appels, une phrase exacte citée avec son fichier ; 2) l'objection numéro 1 ; 3) trois changements précis sur ma page, avec le texte à coller.
Limites : n'invente aucun chiffre ni aucune citation. Si tu n'as pas lu un fichier, dis-le.'''
# 86 · stratégie : une phrase contre une consigne structurée (activité inventée)
P86a="Donne-moi une stratégie pour vendre plus de mon coaching."
P86b='''Rôle : tu es mon associé stratège, pas un assistant qui dit oui.
Contexte : je vends un coaching en ligne.
Mission : avant tout conseil, pose-moi les 5 questions dont la réponse changerait le plus ta stratégie. Attends mes réponses.
Format : 5 questions numérotées, et pour chacune, en une ligne, ce que la réponse changerait.
Limites : aucune stratégie avant mes réponses.'''
REP='''Mes réponses : 1) des indépendantes qui n'osent pas la vidéo. 2) 690 €. 3) 2 ventes par mois, je veux 5. 4) les clientes viennent de mes posts, 8 appels par mois, 2 signent. 5) 4 heures par semaine.
Maintenant : un seul levier prioritaire, pourquoi les autres attendront, le plan sur 4 semaines, et le chiffre à regarder chaque vendredi.'''
if __name__=='__main__':
    a=sys.argv[1]
    if a=='83': run(Q,{},'83/sans.json',4);run(Q,{'CLAUDE.md':MEM},'83/avec.json',4)
    if a=='84': run("Lis notes.txt.",{'notes.txt':NOTES},'84/sans.json');run("Lis notes.txt.",{'notes.txt':NOTES,'.claude/skills/apres-appel/SKILL.md':SKILL},'84/avec.json')
    if a=='85': json.dump(dict(plan={k:plan.count(k) for k in obj}),open(f'{ICI}/85-attendu.json','w'));run(P85,AP,'85/essais.json')
    if a=='86': run(P86a,{},'86/court.json');run(P86b,{},'86/structure.json');run(P86b+'\n\n'+REP,{},'86/apres.json')
