import importlib.util, pathlib
def make(layout):
    p = pathlib.Path(__file__).parent / "rapport_client.py"
    sp = importlib.util.spec_from_file_location("rc", p); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    c = m.CAS()
    c["dir"] = "../../../../../tmp/var-" + layout; c["layout"] = layout
    c["S"] = dict(
        inputs=[("Chiffres du mois", "exports, tableurs", "google-drive"), ("Objectifs du client", "cibles, priorités", "notion"), ("Rapport précédent", "ton, gabarit, suites", "doc"), ("Vos règles", "lues par tous", "doc")],
        a1=("Analyste", "chiffres, écarts, tendances", "opus"), a2=("Chercheur", "faits marquants, sourcés", "sonnet"), hv=("Vous validez le plan", "angle et messages clés"),
        w=("Rédacteur", "commentaires du rapport", "sonnet"), c=("Contrôleur", "chiffres recalculés", "sonnet"), v=("Vérificateur", "source par source", "sonnet"),
        dec=("Fiable", "?"), yes="oui : fiable, on assemble", asm=("Assembleur", "mise en page, export", "haiku"), h2=("Vous relisez", "chiffres et message"), h3=("Vous envoyez", "vous seul envoyez"),
        b4="FINALISER ET ENVOYER",
        outs=[("Rapport complet", "chiffres et analyse", "google-drive", "Drive"), ("Synthèse 1 page", "à lire en 2 minutes", "notion", "Notion · Rapports"), ("Brouillon du mail", "prêt à relire", "gmail", "Gmail"), ("Contrôle des chiffres", "source par source", "notion", "Notion · Rapports")])
    return c
