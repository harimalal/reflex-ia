# mkc <film> <css> < corps : film sur fond clair ; le corps s'exécute dans prepare(S,q,P)
mkc(){ cp outils/clair.js outils/clair.css outils/titres.js "$1/"; { echo "<!doctype html><meta charset=\"utf-8\"><link rel=\"stylesheet\" href=\"clair.css\"><style>$2</style><body></body><script type=\"module\">"
echo "import {film,son,cl,mix,seg,io,out,inn,pose,rebond} from '/libre/libre.js';import {quand,secoue} from '/libre/dom.js';import {plan,win,tape,LOGO} from './clair.js';let P;const \$=(s,r=document)=>r.querySelector(s),\$\$=(s,r=document)=>[...r.querySelectorAll(s)];"
echo "film({sous:false,async prepare(S,TT){const q=quand(S,TT);P=plan();"; cat; echo "await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))},image(t){P.rendu(t)}});</script>"; } > "$1/film.html"; }
