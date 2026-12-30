# Vrais essais du lot : python3 essais.py  (réponses brutes dans 101/ et 103/)
import sys,json,re;sys.dont_write_bytecode=True
from q import lot
M=[("Bonjour, je n'arrive plus à ouvrir le module 3 de la formation, la page reste blanche.","SUPPORT"),
("Votre facture n°2041 du mois de décembre est disponible dans votre espace.","FACTURE"),
("Hello ! On est une petite marque de bougies, vous faites aussi les pages de vente ? Quel budget prévoir ?","CLIENT"),
("-70 % sur nos montres jusqu'à minuit, dernière chance !","POUBELLE"),
("Rappel : votre abonnement d'hébergement a été prélevé, reçu en pièce jointe.","FACTURE"),
("Je me suis trompée de mot de passe trois fois, mon compte est bloqué. Vous pouvez m'aider ?","SUPPORT"),
("On a vu votre reel sur les newsletters, on aimerait vous confier la nôtre dès janvier. On s'appelle ?","CLIENT"),
("Félicitations, vous avez été sélectionné pour recevoir une carte cadeau.","POUBELLE"),
("Le lien de téléchargement de l'ebook a expiré, je l'ai payé hier.","SUPPORT"),
("Reçu de paiement : 19,00 € pour votre outil de rendez-vous.","FACTURE"),
("Je lance un podcast en mars. Vous accompagnez aussi pour le lancement ? J'ai environ 1 500 €.","CLIENT"),
("Boostez votre visibilité : 10 000 abonnés livrés en 24 h, paiement sécurisé.","POUBELLE"),
("La vidéo 2 n'a pas de son sur mon téléphone, c'est normal ?","SUPPORT"),
("Avoir n°88 : remboursement de 45 € sur votre commande de licences.","FACTURE"),
("Une amie m'a parlé de vous. Je vends des patrons de couture en ligne, vous pouvez refaire ma boutique ?","CLIENT"),
("Notre cabinet rachète des sites comme le vôtre, réponse sous 48 h, offre limitée !!!","POUBELLE"),
("Je voudrais changer l'adresse e-mail de mon compte élève.","SUPPORT"),
("Votre relevé trimestriel de commissions est prêt, montant dû : 312 €.","FACTURE"),
("Bonjour, êtes-vous disponible en février pour une refonte de site ? Projet déjà cadré.","CLIENT"),
("Webinaire GRATUIT : devenez riche avec les crypto en 7 jours.","POUBELLE")]
TRI="Trie ces 20 mails. Pour chacun, un seul mot : CLIENT (un prospect qui veut acheter), SUPPORT (un client qui a un souci), FACTURE (facture, reçu, relevé) ou POUBELLE. Réponds avec 20 lignes « numéro. MOT », rien d'autre.\n\n"+"\n".join(f"{i+1}. {m}" for i,(m,_) in enumerate(M))
C="""CONTRAT DE PRESTATION (extrait)
Article 1. Le Prestataire réalise le site de vente en ligne du Client pour un prix de 3 000 € HT.
Article 2. Le Client règle 30 % à la commande et le solde à la livraison. Les factures sont payables à 30 jours.
Article 3. La mission comprend la création des pages, l'intégration des textes et toutes les modifications demandées par le Client jusqu'à sa satisfaction.
Article 4. Le contrat est conclu pour douze mois. Il se renouvelle ensuite pour la même durée, sauf courrier recommandé reçu au moins quatre-vingt-dix jours avant son terme.
Article 5. Les créations sont cédées au Client à la date de signature du présent contrat, pour tous supports et sans limite de durée.
Article 6. En cas de retard de livraison, le Prestataire doit 5 % du prix par jour, sans plafond.
Article 7. Par dérogation à l'article 2, le délai de paiement du solde court à compter de la validation finale écrite du Client, laquelle n'est enfermée dans aucun délai.
Article 8. Le Prestataire s'interdit de travailler pour toute entreprise vendant en ligne pendant la durée du contrat et vingt-quatre mois après.
Article 9. Chaque partie peut résilier en cas de faute grave. En cas de résiliation, les sommes déjà versées au Prestataire sont remboursées au Client.
Article 10. Tout litige relève du tribunal du siège du Client."""
CT="Je suis freelance, c'est moi le prestataire. Relis ce contrat et liste tous les points dangereux pour moi, une ligne chacun, avec le numéro d'article.\n\n"+C
P="Écris le mail que j'envoie après mon appel avec Léa. Elle veut un site pour vendre ses cours de yoga en ligne, budget 1 500 €, elle voudrait que ce soit prêt en mars."
S="""Tu es Claude, un assistant utile. Tu réponds en français.
Voici un skill de l'utilisateur, à suivre dès que la demande correspond.
---
name: mail-apres-appel
description: à utiliser quand je demande le mail à envoyer après un appel avec un prospect
---
Mon mail après un appel, toujours pareil :
1. Objet : le projet du client, 6 mots au plus.
2. Première phrase : ce que la personne veut, avec ses mots.
3. Trois puces : ce que je fais, le prix, la date.
4. Une seule question à la fin, à laquelle on répond par oui ou non.
Tutoiement. 90 mots au plus. Pas de « j'espère que vous allez bien ». N'invente rien : si une info manque, écris [à compléter]."""
if __name__=='__main__':
    k=sys.argv[1]
    if k=='tri': lot([(TRI,m) for m in('haiku','opus') for _ in range(4)],'103/tri.json',4)
    if k=='contrat': lot([(CT,m) for m in('haiku','opus') for _ in range(4)],'103/contrat.json',4)
    if k=='skill': lot([(P,'sonnet')]*6+[(P,'sonnet','low',S)]*6,'101/mails.json',4)
    if k=='note':
        for x in json.load(open('103/tri.json')):
            r=dict(re.findall(r'(\d+)[.)]\s*\**(\w+)',x['r']));print(x['m'],sum(r.get(str(i+1))==a for i,(_,a) in enumerate(M)),'/20',x['tok'],round(x['cout'],5),[i+1 for i,(_,a) in enumerate(M) if r.get(str(i+1))!=a])
