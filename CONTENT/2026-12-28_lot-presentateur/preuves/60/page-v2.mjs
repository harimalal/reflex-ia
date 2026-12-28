// Version 2 : après « Un créneau déjà pris doit disparaître. » : le serveur vérifie, la page barre le créneau.
import {serveur} from './page-v1.mjs';serveur(true).listen(+(process.argv[2]||8081));
