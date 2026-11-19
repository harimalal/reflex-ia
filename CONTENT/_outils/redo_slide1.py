#!/usr/bin/env python3
"""Refait seulement la slide 1 (schéma) des 6 derniers cas avec une configuration de layouts.py,
puis remplace slide-1 (hires, instagram) et le PDF. Le reste ne change pas.
Usage : NODE_PATH=$(npm root -g) python3 redo_slide1.py [cle ...]"""
import pathlib, re, shutil, subprocess, sys
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
T, R, A, P, B = "#0E9AA7", "#E5538A", "#E0921A", "#8B5CF6", "#2F6FED"

def loop_spec(inputs, a1, a2, hv, w, c, v, dec, yes, asm, h2, h3, b4, outs):
    return dict(inputs=inputs, a1=a1, a2=a2, hv=hv, w=w, c=c, v=v, dec=dec, yes=yes, asm=asm, h2=h2, h3=h3, b4=b4, outs=outs)

CASES = {
 "webinaire": dict(dir="2026-11-19_systeme-agentique-webinaire", build="build-webinaire.py", pdf="carrousel-webinaire.pdf", layout="cols", keep_legend=True, S=dict(
    keep_legend=True,
    inputs=[("Sujet et date", "public, durée, offre", "doc"), ("Liste des inscrits", "export, dossier Drive", "google-drive"), ("Vos contenus", "slides, page, replay", "notion"), ("Vos règles", "lues par tous", "doc")],
    relay=["le jour J", "après le live"],
    stages=[
      dict(name="AVANT · J-14 À J-1", col=T, items=[("Planificateur", "rétro-planning, agenda", "a", "sonnet"), ("Rédacteur", "page, mails de rappel", "a", "sonnet"), ("Contrôleur", "dates, liens, promesses", "a", "haiku"), ("Vous validez", "et vous envoyez", "h", None)]),
      dict(name="PENDANT · JOUR J", col=R, items=[("Vous animez", "le live, c’est vous", "h", None), ("Scribe", "questions, points clés", "a", "sonnet"), ("Questions du live", "à traiter après", "n", "notion")]),
      dict(name="APRÈS · J+1 À J+7", col=P, items=[("Relanceur", "présents, absents, replay", "a", "haiku"), ("Vous validez", "et vous envoyez", "h", None), ("Analyste", "bilan chiffré, leçons", "a", "opus")])],
    outs=[("Rétro-planning", "jalons et rappels", "google-agenda", "Google Agenda"), ("Page et mails", "inscription, rappels", "gmail", "Gmail · brouillons"), ("Questions du live", "à traiter après", "notion", "Notion · Webinaire"), ("Bilan et relances", "présents, absents, leçons", "notion", "Notion · Gmail")])),
 "lancement": dict(dir="2026-11-19_systeme-agentique-lancement", build="build-lancement.py", pdf="carrousel-lancement.pdf", layout="grid", keep_legend=True, S=dict(
    keep_legend=True,
    inputs=[("Produit et offre", "pour qui, à quel prix", "doc"), ("Public et liste", "contacts à prévenir", "gmail"), ("Vos contenus", "page, visuels existants", "notion"), ("Vos règles", "lues par tous", "doc")],
    stages=[
      dict(name="J-30 · CADRER", col=T, items=[("Stratège", "angle, promesse", "a", "opus"), ("Planificateur", "calendrier de lancement", "a", "sonnet"), ("Vous validez", "contrôle 1 : cadrage", "h", None)]),
      dict(name="J-14 · CRÉER", col=R, items=[("Rédacteur", "page, mails, posts", "a", "sonnet"), ("Illustrateur", "visuels, légendes", "a", "haiku"), ("Développeur", "page et aperçu", "a", "sonnet"), ("Vous validez", "contrôle 2 : contenus", "h", None)]),
      dict(name="J-7 · VÉRIFIER", col=A, items=[("Contrôleur", "cohérence, promesses, liens", "a", "sonnet"), ("Vous testez", "page, paiement, mails", "h", None), ("Vous validez", "contrôle 3 : feu vert", "h", None)]),
      dict(name="JOUR J · LANCER ET MESURER", col=P, items=[("Vous publiez", "contrôle 4 : vous seul publiez", "h", None), ("Analyste", "bilan à J+7", "a", "opus")])],
    outs=[("Plan de lancement", "compte à rebours", "notion", "Notion · Lancement"), ("Page et aperçu", "version de test", "link", "Netlify · aperçu"), ("Bilan de lancement", "chiffres et leçons", "notion", "Notion · Lancement"), ("Mails et posts", "brouillons à relire", "gmail", "Gmail · brouillons")])),
 "seo": dict(dir="2026-11-19_systeme-agentique-seo", build="build-seo.py", pdf="carrousel-seo.pdf", layout="v5", keep_legend=True, S=dict(
    keep_legend=True,
    inputs=[("Mot-clé et sujet", "intention de recherche", "web"), ("Résultats Google", "lus par le Chercheur", "link"), ("Votre site", "lu par le Stratège", "notion"), ("Vos règles", "lues par tous", "doc")],
    stages=[
      dict(name="PRÉPARER", col=T, items=[("Chercheur", "SERP, questions, concurrents", "a", "sonnet"), ("Stratège", "angle, plan, titres", "a", "opus"), ("Vous validez le plan", "angle et titres, avant d’écrire", "h", None)]),
      dict(name="ÉCRIRE EN BOUCLE", col=R, items=[("Rédacteur", "brouillon, dans votre voix", "a", "sonnet"), ("Évaluateur", "note sur 10, 3 corrections", "a", "sonnet"), ("Note ≥ 8 ?", "non : retour, 3 tours max", "d", None)]),
      dict(name="FINIR ET PUBLIER", col=P, items=[("Vérificateur", "chiffres et sources", "a", "sonnet"), ("Illustrateur", "images, alt, balises méta", "a", "haiku"), ("Vous relisez et publiez", "vous seul publiez", "h", None)])],
    outs=[("Article prêt à relire", "texte, titres, méta", "notion", "Notion · Articles"), ("Fiche de preuves", "chaque chiffre, sa source", "notion", "Notion · Articles"), ("Images et alt", "choisies, avec légende", "link", "Unsplash"), ("Notes d’évaluation", "note par critère, tours", "notion", "Notion · Articles")])),
 "subvention": dict(dir="2026-11-20_systeme-agentique-subvention", build="build-subvention.py", pdf="carrousel-subvention.pdf", layout="v1", S=loop_spec(
    [("Appel à projets", "critères, pièces, date", "doc"), ("Projet associatif", "objectifs, actions", "notion"), ("Budget et pièces", "devis, comptes, statuts", "google-drive"), ("Vos règles", "lues par tous", "doc")],
    ("Analyste", "critères, pièces, dates", "opus"), ("Chercheur", "contexte, chiffres sourcés", "sonnet"), ("Vous validez le plan", "angle et budget visé"),
    ("Rédacteur", "sections du dossier", "sonnet"), ("Budgétiste", "budget, cohérence", "sonnet"), ("Vérificateur", "critère par critère", "sonnet"),
    ("Conforme", "?"), "oui : conforme, on assemble", ("Assembleur", "pièces, checklist, export", "haiku"), ("Vous relisez", "contenu et chiffres"), ("Vous déposez", "vous seul déposez"), "FINALISER ET DÉPOSER",
    [("Dossier complet", "texte et annexes", "notion", "Notion · Dossier"), ("Budget prévisionnel", "chiffres cohérents", "google-drive", "Drive"), ("Checklist des pièces", "présentes, à fournir", "notion", "Notion · Dossier"), ("Notes de conformité", "critère par critère", "notion", "Notion · Dossier")])),
 "rapport-client": dict(dir="2026-11-21_systeme-agentique-rapport-client", build="build-rapport-client.py", pdf="carrousel-rapport-client.pdf", layout="v2", S=loop_spec(
    [("Chiffres du mois", "exports, tableurs", "google-drive"), ("Objectifs du client", "cibles, priorités", "notion"), ("Rapport précédent", "ton, gabarit, suites", "doc"), ("Vos règles", "lues par tous", "doc")],
    ("Analyste", "chiffres, écarts, tendances", "opus"), ("Chercheur", "faits marquants, sourcés", "sonnet"), ("Vous validez le plan", "angle et messages clés"),
    ("Rédacteur", "commentaires du rapport", "sonnet"), ("Contrôleur", "chiffres recalculés", "sonnet"), ("Vérificateur", "source par source", "sonnet"),
    ("Fiable", "?"), "oui : fiable, on assemble", ("Assembleur", "mise en page, export", "haiku"), ("Vous relisez", "chiffres et message"), ("Vous envoyez", "vous seul envoyez"), "FINALISER ET ENVOYER",
    [("Rapport complet", "chiffres et analyse", "google-drive", "Drive"), ("Synthèse 1 page", "à lire en 2 minutes", "notion", "Notion · Rapports"), ("Brouillon du mail", "prêt à relire", "gmail", "Gmail"), ("Contrôle des chiffres", "source par source", "notion", "Notion · Rapports")])),
 "newsletter": dict(dir="2026-11-22_systeme-agentique-newsletter", build="build-newsletter.py", pdf="carrousel-newsletter.pdf", layout="v3", S=loop_spec(
    [("Idées de la semaine", "notes, liens, sujets", "notion"), ("Anciens numéros", "ton, structure", "doc"), ("Actualité du métier", "sources suivies", "web"), ("Vos règles", "lues par tous", "doc")],
    ("Veilleur", "actualité, sources", "sonnet"), ("Éditeur", "angle et plan du numéro", "opus"), ("Vous validez l’angle", "sujet et plan"),
    ("Rédacteur", "texte du numéro", "sonnet"), ("Correcteur", "style, ton, langue", "sonnet"), ("Vérificateur", "faits et liens", "sonnet"),
    ("Prête", "?"), "oui : prête, on assemble", ("Assembleur", "mise en forme, objets", "haiku"), ("Vous relisez", "texte et liens"), ("Vous envoyez", "vous seul envoyez"), "FINALISER ET ENVOYER",
    [("Newsletter prête", "texte final", "notion", "Notion · Numéros"), ("Brouillon du mail", "dans Gmail, non envoyé", "gmail", "Gmail"), ("3 objets au choix", "titres du mail", "notion", "Notion · Numéros"), ("Notes de vérification", "faits et liens", "notion", "Notion · Numéros")])),
 "article-5-posts": dict(dir="2026-11-23_systeme-agentique-article-5-posts", build="build-article-5-posts.py", pdf="carrousel-article-5-posts.pdf", layout="v4", S=loop_spec(
    [("Article source", "texte ou lien", "notion"), ("Posts passés", "ton, bons formats", "doc"), ("Réseaux visés", "LinkedIn, Instagram…", "web"), ("Vos règles", "lues par tous", "doc")],
    ("Extracteur", "idées clés, citations", "sonnet"), ("Stratège", "5 angles, 5 formats", "opus"), ("Vous validez les angles", "les 5 posts retenus"),
    ("Rédacteur", "5 posts", "sonnet"), ("Adaptateur", "format par réseau", "sonnet"), ("Vérificateur", "fidèle à la source", "sonnet"),
    ("Fidèle", "?"), "oui : fidèle, on assemble", ("Planificateur", "calendrier, visuels", "haiku"), ("Vous relisez", "posts et ton"), ("Vous publiez", "vous seul publiez"), "FINALISER ET PUBLIER",
    [("5 posts rédigés", "un par angle et réseau", "notion", "Notion · Posts"), ("Calendrier", "jours et horaires", "notion", "Notion · Posts"), ("Idées de visuels", "une par post", "notion", "Notion · Posts"), ("Notes de fidélité", "post par post", "notion", "Notion · Posts")])),
}

def patch(c):
    d = root / c["dir"]; bp = d / c["build"]; src = bp.read_text(encoding="utf-8")
    if "layouts.apply" in src:
        call = f"import sys as _s; _s.path.insert(0, str(here)); import layouts; layouts.apply(globals(), {c['layout']!r}, {c['S']!r})"
        src = re.sub(r"import sys as _s; _s.path.insert\(0, str\(here\)\); import layouts; layouts.apply\(globals\(\).*", lambda m_: call, src, count=1)
        bp.write_text(src, encoding="utf-8"); shutil.copy(root / "_outils" / "layouts.py", d / "layouts.py"); return d
    i = src.index("band(296, "); j = src.index("def role(y0, y1, l1, l2):", i); src = src[:i] + src[j:]
    m = re.search(r'role\(296, \d+, "Données", "d’entrée"\); role\(\d+, \d+, "Système", "agent IA"\)', src)
    k = src.index("ICPS = [", m.start())
    region = src[m.start():k]
    legend = re.search(r"^legend_html = .*$", region, re.M).group(0) if c.get("keep_legend") else ""
    call = f"import sys as _s; _s.path.insert(0, str(here)); import layouts; layouts.apply(globals(), {c['layout']!r}, {c['S']!r})\n" + (legend + "\n" if legend else "")
    src = src[:m.start()] + call + src[k:]
    bp.write_text(src, encoding="utf-8"); shutil.copy(root / "_outils" / "layouts.py", d / "layouts.py")
    return d

def main(keys):
    for key in keys:
        c = CASES[key]; d = patch(c)
        subprocess.run(["python3", c["build"]], cwd=d, check=True, stdout=subprocess.DEVNULL)
        tmp = d / "_s1.png"
        subprocess.run(["node", "render.cjs", str(d / "schema-v3.html"), str(tmp)], cwd=d, check=True)
        im = Image.open(tmp).convert("RGB"); tmp.unlink()
        im.save(d / "hires" / "slide-1-schema.jpg", quality=95)
        im.resize((1080, 1350), Image.LANCZOS).save(d / "instagram" / "slide-1-schema.png")
        names = sorted(p.name for p in (d / "hires").glob("slide-*.jpg"))
        pages = [Image.open(d / "hires" / n).convert("RGB").resize((1620, 2025), Image.LANCZOS) for n in names]
        pages[0].save(d / c["pdf"], save_all=True, append_images=pages[1:], resolution=150)
        print(key, c["layout"], (d / c["pdf"]).stat().st_size)

if __name__ == "__main__":
    main(sys.argv[1:] or list(CASES))
