import pathlib
d = pathlib.Path(__file__).parent.parent
bs = d / "build-tri-candidats.py"; src = bs.read_text(encoding="utf-8")
blk = lambda n: d / "blocks" / n
R = [
 # schéma
 ('"Candidatures reçues", "CV joints, label « candidatures »"', '"Candidatures reçues", "toute la pile, traitée d’un coup"'),
 ('"Synthétiseur", "1 page par profil"', '"Synthétiseur", "dashboard et fiches"'),
 ('("Tableau candidats", "note par critère, motif", "notion", "Notion · Candidats")', '("Dashboard Notion", "chiffres, liste classée", "notion", "Notion · Dashboard")'),
 # encarts
 ('it(lg("notion"), "Tableau candidats", "note par critère, motif · Notion")', 'it(lg("notion"), "Dashboard Notion", "chiffres, liste classée, à traiter · Notion")'),
 ('ag("Synthétiseur", "sonnet", "fiche d’une page par profil retenu")', 'ag("Synthétiseur", "sonnet", "dashboard et fiche d’une page par profil")'),
 ('"note suffisante ? fiche d’une page"', '"note suffisante ? classement, dashboard"'),
 ('"vous validez les écartés et les invités"', '"vous traitez la liste du dashboard"'),
 # prompt détaillé
 ("Mets en place mon système IA de tri de candidatures : de la pile de CV reçus à une shortlist argumentée, avec", "Mets en place mon système IA de tri de candidatures : il traite toute la pile de CV d’un coup, avec le même processus du premier au dernier, et rend un dashboard Notion ; de la pile de CV reçus à une shortlist argumentée, avec"),
 ("critères souhaités et leur poids, date limite</p>", "critères souhaités et leur poids, date limite<br>Crée aussi une page « Dashboard » : les chiffres de l’entonnoir (CV reçus, écartés par motif, retenus, shortlist), la vue des candidats classée par score, et une liste « À traiter par moi » avec cases à cocher.</p>"),
 ("(points forts, points à vérifier, questions d’entretien). Outils : Notion.<br>", "(points forts, points à vérifier, questions d’entretien) et met à jour la page Dashboard : chiffres, liste classée, liste « À traiter par moi ». Outils : Notion.<br>"),
 ("1. Un CV arrive dans le label : lecteur crée la fiche anonyme.", "1. Tu traites TOUTE la pile du label d’un coup, avec exactement le même processus du premier au dernier CV : lecteur crée la fiche anonyme."),
 ("5. synthetiseur écrit les fiches des profils retenus ; JE CHOISIS", "5. synthetiseur écrit les fiches des profils retenus et met à jour le Dashboard (chiffres, liste classée, liste à traiter pour moi) ; JE CHOISIS"),
 # prompt compact
 ("de la pile de CV à une shortlist argumentée. Va étape par étape", "toute la pile de CV traitée d’un coup, même processus du premier au dernier, avec un dashboard Notion. Va étape par étape"),
 ("critères souhaités et poids).</p>", "critères souhaités et poids), plus une page Dashboard : chiffres de l’entonnoir, candidats classés par score, liste « À traiter par moi ».</p>"),
 ("CV reçu : lecteur, puis filtre-eliminatoire.", "Toute la pile d’un coup, même processus pour chaque CV : lecteur, puis filtre-eliminatoire."),
 ("puis synthetiseur écrit les fiches, je choisis", "puis synthetiseur écrit les fiches et met à jour le Dashboard, je choisis"),
]
for a, b in R:
    assert src.count(a) == 1, (src.count(a), a[:70])
    src = src.replace(a, b)
    for f in ("B_schema.txt", "C_parts.txt", "E_encarts.txt", "F_promptall.txt"):
        t = blk(f).read_text(encoding="utf-8")
        if a in t: blk(f).write_text(t.replace(a, b), encoding="utf-8")
# texte du post
i = src.index("CAPTION = ["); j = src.index("cap = '<div class=\"cap\">'")
src = src[:i] + blk("D_caption.txt").read_text(encoding="utf-8") + src[j:]
# slide dashboard
k = src.rindex('print("nouveau format ok")')
src = src[:k] + blk("G_dashboard.txt").read_text(encoding="utf-8") + "\n" + src[k:]
bs.write_text(src, encoding="utf-8")
print("patch2 ok")
