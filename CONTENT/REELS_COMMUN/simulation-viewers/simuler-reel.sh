#!/usr/bin/env bash
# Simule 100 viewers IA indépendants sur un reel et le compare à la référence n°28.
# Usage : CONTENT/REELS_COMMUN/simulation-viewers/simuler-reel.sh <reel.mp4> [nom] [plafond_usd]
# 1) affiche le coût estimé ; 2) simule (ou relit le cache si la vidéo a déjà été testée) ; 3) écrit le rapport court.
set -euo pipefail
# PAYANT (API Google) : désactivé le 17/12 sur demande de Hari. Méthode gratuite : .claude/skills/viewer-sim/SKILL.md
[ "${ALLOW_GOOGLE_PAID:-0}" = "1" ] || { echo "Désactivé : cette simulation est payante (API Google). Utilise le skill gratuit viewer-sim (.claude/skills/viewer-sim). Pour forcer : ALLOW_GOOGLE_PAID=1 (avec accord explicite de Hari)."; exit 2; }
D="$(cd "$(dirname "$0")" && pwd)"; MP4="$1"; NOM="${2:-$(basename "$MP4" .mp4)}"; MAX="${3:-3}"
: "${GOOGLE_API_KEY:?GOOGLE_API_KEY manquante}"
python3 "$D/simcache.py" estimer "$MP4"
python3 "$D/simcache.py" simuler "$MP4" --nom "$NOM" --max-usd "$MAX" --oui
python3 "$D/simcache.py" rapport "$MP4" --nom "$NOM"
