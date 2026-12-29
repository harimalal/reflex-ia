# mk <film> <css> < corps.js : écrit film.html avec l'en-tête commun
mk(){ { echo "<!doctype html><meta charset=\"utf-8\"><link rel=\"stylesheet\" href=\"/polices.css\"><style>h1{top:96px;font:900 100px/1 Outfit;letter-spacing:-.03em}h1 .l{display:block;overflow:hidden;padding:.05em 0 .1em}h1 .l span{display:inline-block;padding:.02em .04em .1em}h1 b{color:#fff;background:#D97757;border-radius:.2em;padding:0 .16em .09em;box-decoration-break:clone}$2</style><body><h1></h1></body>"
echo '<script type="importmap">{"imports":{"three":"/papier/lib/three.module.js"}}</script><script type="module">'
echo "import {film,son,cl,mix,seg,io,out,inn,pose,rebond,alea,fr} from '/libre/libre.js';import {quand,secoue} from '/libre/dom.js';import {T,studio,mat,lum,verre,boite,mot,toile,camera,ech,pop,rond} from './trois.js';import {titres} from './titres.js';import {fond,sol,carte,image,panneau,entre,cyl,boule,robot,recul} from './commun.js';"
cat; echo '</script>'; } > "$1/film.html"; }
