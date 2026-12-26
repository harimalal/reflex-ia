#!/bin/bash
[ -n "20554" ] && tail --pid=20554 -f /dev/null; bash "$(dirname "$0")/rendre.sh" 06-article-3-contenus 08-charte
