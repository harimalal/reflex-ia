const fs=require('fs'),p=require('path');const w=(f,o)=>fs.writeFileSync(p.resolve(__dirname,'..',f),JSON.stringify(o,null,1)+'\n');const pad=i=>String(i).padStart(2,'0');
const base={modele:'ecran-demo',theme:'papier',decor:'plein',demo:true,musique:'calme'},nav=(id,titre,adresse,min,vues,o={})=>({id,type:'capture',app:'navigateur',titre,adresse,heure:'jeu. 10:12',min,apres:0,vues,...o});
const fic=(fait,valeur)=>({fait,valeur,url:'exemple fictif',date:'2026-12-26'});
w('02-verifier.json',{...base,scenes:[
 nav('hook','Claude','claude.ai',2.6,[{t:0,image:'img/02-reponse.jpg'}],{etiquette:'Cet article *n’existe pas*'}),
 nav('mail','Messagerie','Boîte de réception',2.2,[{t:0,image:'img/02-mail.jpg'}],{etiquette:'Un abonnement à annuler'}),
 nav('phrase','Claude','claude.ai',5,[...Array(19)].map((_,i)=>({t:i?.35+i*.16:0,image:`img/02-phrase-${pad(i)}.jpg`})),{etiquette:'Joins le PDF, tape ça'}),
 nav('tri','Claude','claude.ai',4,[0,1,2,3,4].map(i=>({t:i?.2+i*.5:0,image:`img/02-tri-${i}.jpg`})),{etiquette:'3 lignes *non vérifiées*'}),
 nav('document','conditions-nuvoplan.pdf','conditions-nuvoplan.pdf',4.2,[{t:0,image:'img/02-doc-14.jpg'},{t:1.7,image:'img/02-doc-6.jpg'}],{etiquettes:[[0,'Ouvre le document'],[1.7,'Article 6 : *50 %*, pas 100']]}),
 nav('envoi','Messagerie','Nouveau message',3.4,[{t:0,image:'img/02-envoi.jpg'}],{etiquettes:[[0,'Tu demandes le bon montant'],[1.5,'Commente SOURCE',1]]})],
 sources:[fic('abonnement annuel au logiciel Nuvoplan','240 €, renouvelé le 1er février 2027'),fic('réponse erronée de l’IA (maquette)','article 14, 100 %, à tout moment'),fic('conditions Nuvoplan, article 6','50 % dans les 30 jours après le renouvellement ; 9 articles, 3 pages'),fic('remboursement demandé','120 € = 50 % de 240 €')]});
const cl=(id,min,vues,o)=>({id,type:'capture',app:'claude',heure:'mar. 17:20',min,apres:0,vues,...o}),nv=(...a)=>({...nav(...a),heure:'mar. 17:20'});
w('06-article-3-contenus.json',{...base,scenes:[
 nv('hook','Mes contenus','articles / page-de-vente',2.6,[{t:0,image:'img/06-accroche.jpg'}],{etiquette:'1 article, *3 contenus*'}),
 nv('article','Page Claire','Blog / Page de vente',2.4,[{t:0,image:'img/06-article.jpg'}],{etiquette:'Un article déjà écrit'}),
 {id:'phrase',type:'demande',app:'claude',heure:'mar. 17:20',min:5,apres:0,dossier:'article-page-vente',taille:74,texte:'Lis l’article. Lance trois agents : un carrousel, un post et un script de 30 secondes. Garde les 3 mêmes erreurs. Change seulement *la forme.*',conseil:'l’article est *dans le dossier*',etiquette:'Tape cette phrase'},
 cl('agents',5,[...Array(13)].map((_,i)=>({t:i?.2+i*.3:0,image:`img/06-agents-${pad(i)}.jpg`})),{etiquette:'3 agents en même temps'}),
 nv('carrousel','Carrousel','carrousel-page-vente',3.2,[0,1,2,3].map(i=>({t:i*.8,image:`img/06-carrousel-${i}.jpg`})),{etiquette:'À faire défiler'}),
 nv('post','Post','post-page-vente',2,[{t:0,image:'img/06-post.jpg'}],{etiquette:'À lire d’un coup d’œil'}),
 nv('script','Script','script-page-vente',2.4,[{t:0,image:'img/06-script.jpg'}],{etiquette:'À filmer avec ton écran'}),
 nv('fin','Relecture','carrousel, post, script',4,[0,1,2,3].map(i=>({t:i?.2+i*.45:0,image:`img/06-meme-fond-${i}.jpg`})),{etiquettes:[[0,'Même fond, 3 formes'],[2.2,'Commente ARTICLE',1]]})],
 sources:[fic('article du blog Page Claire','3 erreurs'),fic('page de vente montrée','formation newsletter, 4 semaines, 190 €'),fic('carrousel (maquette)','5 slides'),fic('script (maquette)','30 secondes, repères 0:00 à 0:30')]});
