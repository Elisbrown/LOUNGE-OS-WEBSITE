---
url: /fr/blog/logiciel-gestion-hotel-guide-complet/
type: blog
lang: fr
title: "Logiciel de gestion hôtelière : le guide complet LoungeOS"
description: "Chaque fonction hôtel de LoungeOS expliquée : chambres, réservations, prix par saison, ménage, facturation sur la chambre, factures et rapport du jour."
h1: "Logiciel de gestion hôtelière : le guide complet pour faire tourner un hôtel avec LoungeOS"
category: "Opérations"
lead: "Ce guide passe en revue chaque fonction hôtel de LoungeOS, une par une, de l'état des chambres à la réception jusqu'au rapport que le propriétaire lit le soir. De quoi décider si l'outil convient à votre établissement, puis former votre équipe."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-hotel-rooms-fr
image_alt: "L'écran Chambres de LoungeOS avec les chambres occupées, en arrivée, libres et hors service, et les compteurs du jour"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Guide complet logiciel hôtel"
card_title: "Le guide complet LoungeOS pour hôtels"
card_desc: "Chambres, réservations, ménage, notes clients, points de vente et rapports, expliqués un par un."
about: ["Logiciel de gestion hôtelière", "PMS hôtel", "Caisse hôtel", "Ménage"]
alternates:
  en: /blog/hotel-management-software-guide/
takeaways:
  - "LoungeOS gère **chambres, réservations, arrivées et départs, ménage et notes clients** sur le même système que **la caisse du restaurant, du bar et du room service**."
  - "Chaque nuit d'un séjour est facturée **au prix de sa date** : un séjour qui déborde sur les fêtes est facturé juste, sans calculatrice."
  - "Les agents d'entretien reçoivent **leurs chambres sur leur téléphone**, appuient sur Commencer puis Terminé, et la réception est prévenue dès qu'une chambre de départ est prête."
  - "Le **rapport du jour** donne arrivées, départs, taux d'occupation, revenu des chambres, prix moyen par nuit et revenu par chambre disponible, en PDF ou Excel."
  - "Les applications Windows et Mac **fonctionnent entièrement sans internet** et se synchronisent au retour de la connexion. Formules dès 6 000 FCFA par mois, essai gratuit de 14 jours."
related:
  - /fr/logiciel-gestion-hotel/
  - /fr/blog/application-gouvernante-menage-hotel/
  - /fr/blog/planning-reservations-chambres-hotel/
---

**LoungeOS est un logiciel de gestion hôtelière qui réunit l'hébergement et la restauration sur un seul système.** La réception réserve et accueille les clients sur un planning de deux semaines, les agents d'entretien reçoivent leurs chambres sur leur téléphone, chaque point de vente encaisse depuis la même caisse, et tout ce qu'un client consomme peut aller directement sur la note de sa chambre. Le soir, un seul rapport donne le taux d'occupation, le revenu des chambres et ce que chaque client doit encore.

Dans beaucoup d'hôtels et d'auberges, on jongle entre un logiciel de réservation (le fameux PMS) qui ignore le restaurant, une caisse qui ignore les chambres, et un cahier entre les deux. Ce guide explique chaque fonction hôtel de LoungeOS avec des mots simples : à quoi elle sert et comment un hôtel l'utilise au quotidien, que vous gériez une auberge de 8 chambres ou un hôtel de 60.

Transparence : nous faisons LoungeOS. Nous décrivons ce que le logiciel fait aujourd'hui et disons clairement ce qu'il ne fait pas.

## Comment l'hôtel est organisé dans LoungeOS

À la création du compte, l'assistant de configuration demande votre type d'activité. Choisissez **Hôtel ou auberge** : LoungeOS active les chambres, les tables, les écrans cuisine et bar et les événements, et propose des catégories comme Petit-déjeuner, Service en chambre, Restaurant, Bar, Minibar et Blanchisserie. Vous indiquez aussi la devise (par exemple le FCFA), les taxes, les moyens de paiement acceptés et les horaires.

L'hôtel vit ensuite dans quelques écrans :

| Écran | Qui l'utilise | À quoi il sert |
|---|---|---|
| **Chambres** (Aujourd'hui, Planning, Registre des clients, Rapport du jour) | Réception, gérant | États des chambres, réservations, arrivées, notes, départs, chiffres du jour |
| **Ménage** | Agents d'entretien, gouvernante | Chambres à faire, Commencer et Terminé, problèmes |
| **Caisse** | Serveurs, barmans, caissiers | Commandes du restaurant, du bar et du room service, facturation sur la chambre |
| **Écrans cuisine et bar** | Cuisiniers, barmans | Commandes à préparer |
| **Événements** | Gérant, commercial | Séminaires, mariages, banquets |
| **Stock, Dépenses, Comptabilité, Rapports** | Gérant, magasinier, comptable | Le stock, les sorties d'argent, les comptes |

[[figure:photo-hotelreception|Des clients à la réception d'un hall d'hôtel moderne|Photo : <a href="https://unsplash.com/@lastmanpaul" rel="noopener">Pavel Gromov</a> sur <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## 1. Les chambres et leurs états

L'écran **Chambres** s'ouvre sur la journée. Quatre compteurs en haut : **Occupées** (par exemple 1/5, avec le pourcentage), **Arrivées du jour**, **Départs du jour** et **À nettoyer**. En dessous, chaque chambre a sa carte avec son numéro, son type, son prix à la nuit et son état :

- **Libre** : propre et prête à vendre, avec le bouton Client sans réservation.
- **Arrivée** : réservée pour aujourd'hui, avec le bouton **Faire l'arrivée**.
- **Occupée** : un client est là, avec le bouton **Note**.
- **Départ** : faire le départ et régler la note.
- **À nettoyer** : le client est parti, le ménage n'est pas fini.
- **Hors service** : bloquée jusqu'à une date, avec la raison (une clim qui fuit, par exemple).

Résultat : la réceptionniste n'appelle plus l'agent d'entretien pour savoir si la 104 est prête. La carte le dit.

## 2. Le planning des réservations sur deux semaines

L'onglet **Planning** montre chaque chambre sur les deux semaines à venir. La réception voit d'un coup d'œil quelles nuits sont prises et où placer un nouveau séjour. **Nouvelle réservation** ouvre le formulaire : client, chambre, dates, et si vous le souhaitez la formule repas, l'heure d'arrivée prévue et la société du client. LoungeOS affiche le prix nuit par nuit et le total avant validation. Une chambre mise hors service quitte le planning jusqu'à sa date de retour : personne ne vend une chambre dont la clim est en panne. Le détail est dans notre article sur le [planning des réservations](/fr/blog/planning-reservations-chambres-hotel/).

## 3. Les clients sans réservation

Un client arrive à 22 h sans avoir réservé. Appuyez sur **Client sans réservation**, en haut de l'écran ou sur la carte d'une chambre libre, saisissez le client et le nombre de nuits : la chambre est réservée et l'arrivée faite en une seule étape.

## 4. Types de chambre et prix par saison

Chaque chambre a un **type** (Standard, Deluxe, Suite...) avec son prix habituel à la nuit. Vous ajoutez des **saisons** avec leurs propres prix : les fêtes de fin d'année, la semaine d'un festival, les vacances à la plage. Quand un séjour passe d'une saison à l'autre, chaque nuit est facturée au prix de sa date. La réservation affiche le détail : le client arrivé le 22 décembre et parti le 27 voit quelles nuits coûtent plus cher, et la note correspond au prix annoncé au téléphone.

## 5. Les réservations de groupe

Une famille, une équipe de football, une délégation pour un séminaire : réservez plusieurs chambres en une fois. Les chambres restent **liées** : depuis la note d'un client, vous ouvrez celles du groupe. Chaque chambre garde sa propre note, ce qui règle la discussion habituelle au départ : chacun paie sa chambre, ou l'organisateur règle tout.

## 6. L'arrivée et le registre des clients

Au moment de **Faire l'arrivée**, la réception note ce que les hôtels doivent tenir : pièce d'identité, nationalité, adresse, provenance et destination suivante. Ces lignes forment l'onglet **Registre des clients**, prêt à imprimer ou à télécharger pour les autorités, à la place du registre manuscrit illisible en fin de mois.

## 7. La facturation sur la chambre

C'est la fonction qui relie l'hôtel à ses points de vente. Un client dîne au restaurant ou prend deux bières au bar de la piscine. Au paiement, le serveur ou le caissier choisit **Facturer sur la chambre** et sélectionne le client. La vente s'ajoute à sa note, à côté des nuits. Cette option ne marche que pour un client **présent**, arrivé et pas encore parti : impossible de mettre un repas sur la note de quelqu'un parti hier.

## 8. Acomptes, paiements et services sur la note

La **note** du client réunit tout : les nuits, les consommations du restaurant et du bar, les **services**, les **acomptes** et les **paiements**. Les services sont les extras vendus à la réception, rangés dans une liste avec leurs prix : blanchisserie, navette aéroport, lit supplémentaire. Deux gestes pour en ajouter un.

Acomptes et paiements sont enregistrés avec le moyen utilisé : espèces, MTN Mobile Money, Orange Money, carte, virement ou tout moyen que vous avez créé, avec la référence de transaction quand vous l'exigez. LoungeOS enregistre ces paiements, il ne les traite pas lui-même : l'argent arrive sur vos propres comptes marchands. Voir notre article sur la [caisse et le mobile money](/fr/blog/caisse-mobile-money-momo-orange-money/).

## 9. Le départ

Au départ, LoungeOS ajoute les nuits passées, met la chambre **à nettoyer** et l'envoie au ménage. Le départ **attend le règlement de la note**, sauf si un responsable décide de laisser partir le client avec un solde. Cette seule règle ferme la fuite la plus courante des petits hôtels : le client qui « envoie l'argent par MoMo demain ».

## 10. Facture, fiche d'enregistrement et confirmation de réservation

Depuis la note, trois documents en PDF :

- La **facture client**, avec les nuits, les services, les consommations, les acomptes et les paiements.
- La **fiche d'enregistrement**, à faire signer à l'arrivée.
- La **confirmation de réservation**, à envoyer **par WhatsApp d'un geste**, pratique pour les clients qui réservent par téléphone.

Chaque document existe en français et en anglais, utile au Cameroun comme pour la clientèle étrangère.

## 11. Le rapport du jour

L'onglet **Rapport du jour**, c'est la page que le propriétaire lit le soir. Il montre les arrivées, les départs, les clients présents, le **taux d'occupation**, le **revenu des chambres**, le **prix moyen par nuit** (le PMC ou ADR) et le **revenu par chambre disponible** (RevPAR), avec ce que chaque client doit encore. Téléchargement en PDF ou Excel. Le tableau de bord général affiche aussi l'occupation, les arrivées, les départs et le revenu des chambres à côté des ventes du restaurant et du bar ([lire le tableau de bord](/fr/aide/tableau-de-bord-et-rapports/)).

| Indicateur | Calcul | Ce qu'il vous dit |
|---|---|---|
| Taux d'occupation | Chambres vendues ÷ chambres disponibles | Le remplissage |
| Prix moyen par nuit | Revenu des chambres ÷ chambres vendues | Si vous bradez trop |
| RevPAR | Revenu des chambres ÷ chambres disponibles | Les deux à la fois, le meilleur chiffre unique |

[[cta]]

## 12. Le ménage sur le téléphone

L'écran **Ménage** est pensé pour le téléphone. Chaque matin, il liste les chambres à faire : départs, recouches et demandes de la réception. Des compteurs affichent **À faire**, **En cours**, **Fait aujourd'hui** et **Hors service**, et des onglets filtrent **À faire**, **Les miennes**, **Faites** et **Toutes**. La réception ou le gérant appuie sur **Répartir les chambres** et chacun voit sa liste.

L'agent appuie sur **Commencer** puis **Terminé**. Quand une chambre de départ est terminée, elle revient à la vente et la réception reçoit une notification. **Signaler un problème** (robinet qui fuit, lampe cassée) ouvre un ticket pour le gérant, et la réception peut mettre la chambre **hors service** jusqu'à une date. Avec le rôle **Agent d'entretien**, la personne ne voit que cet écran. Tout le fonctionnement est détaillé dans notre article sur l'[application ménage pour hôtel](/fr/blog/application-gouvernante-menage-hotel/).

[[figure:loungeos-hotel-housekeeping-fr|Écran Ménage de LoungeOS avec les chambres à faire, en cours, faites et hors service|Les chambres réparties entre les agents, avec Commencer, Terminé et Signaler un problème.]]

## 13. Chaque point de vente comme une zone

Un hôtel vend à boire et à manger à plusieurs endroits. Dans LoungeOS, chacun est une **zone** avec ses tables et son personnel : *Restaurant*, *Bar du hall*, *Bar piscine*, *Terrasse*, *Room service*. Le serveur de la piscine ne voit que ses tables. Les rapports montrent chaque zone et le total : le gérant sait enfin si la terrasse paie son personnel.

Pour le **room service**, créez une zone avec une « table » par étage ou par groupe de chambres. Le plateau se paie à la livraison en espèces, par carte ou mobile money, ou va sur la note avec Facturer sur la chambre.

## 14. Les écrans cuisine et bar

Les commandes du restaurant, du bar et du room service vont au bon écran : les plats en cuisine, les boissons au bar. Une seule cuisine sert plusieurs zones sans bons papier qui circulent entre les étages, et les commandes en retard ressortent. Voir les [écrans cuisine et bar](/fr/aide/ecrans-cuisine-et-bar/).

## 15. Événements et banquets

Le module **Événements** prépare séminaires, mariages, conférences et soirées à thème avec les dates, le lieu et la capacité. Le chiffre des événements peut aller sur son propre compte *Prestations événementielles* : la salle de conférence ne se noie plus dans « ventes restaurant ».

## 16. Le stock restauration et minibar

Un seul [stock](/fr/aide/stocks-et-fournisseurs/) pour tous les points de vente : boissons, nourriture, minibar, avec fournisseurs, réceptions, alertes de stock bas et pertes enregistrées. Le stock baisse à chaque vente, y compris celles facturées sur une chambre. C'est là que fuient les marges d'un hôtel : réassort du minibar, surplus des banquets, produits périmés.

## 17. Dépenses et comptabilité

Avec les formules Business et Pro, enregistrez les [dépenses](/fr/aide/depenses/) dans vos catégories (gasoil du groupe électrogène, produits de blanchisserie, réparations) et tenez une [comptabilité](/fr/aide/comptabilite/) en partie double : journaux, compte de résultat, bilan et flux de trésorerie par période, avec des comptes de produits séparés pour la nourriture, les boissons et les événements. Exportez-les pour votre comptable.

## 18. Personnel, rôles et codes PIN

Chaque employé a un rôle : Responsable, Caissier, Serveur, Barman, Chef, Gestionnaire de stock, Comptable, Agent d'entretien. Le rôle décide de ce qu'il voit. Sur une caisse partagée, chacun se connecte avec son code PIN, et les annulations, remboursements et changements de prix demandent la validation d'un responsable, notée dans le journal d'activité. Voir [ajouter votre équipe](/fr/aide/ajouter-votre-equipe/).

## 19. Hors ligne : quand internet ou le courant lâche

Hors des grandes villes, internet coupe souvent, et une réception ne peut pas s'arrêter pour autant. Les **applications Windows et Mac de LoungeOS fonctionnent entièrement sans internet** et se synchronisent avec le cloud au retour de la connexion. Les téléphones et tablettes du personnel ouvrent la caisse par le Wi-Fi de l'hôtel, donc les points de vente continuent de prendre les commandes. Un petit onduleur sur l'ordinateur et le routeur, et la coupure ENEO ne se remarque plus. Plus de détails : [un logiciel de caisse qui marche sans internet](/fr/blog/logiciel-caisse-sans-internet/).

## Ce que LoungeOS ne fait pas

Pour éviter les surprises : LoungeOS ne traite pas lui-même les paiements par carte ou mobile money (il les enregistre) et ne se connecte pas aux agences de voyage en ligne ni à d'autres PMS. Les réservations reçues par téléphone, WhatsApp ou un site de réservation sont saisies par la réception sur le planning. Un hôtel qui reçoit chaque jour des dizaines de réservations en ligne par plusieurs canaux voudra peut-être un gestionnaire de canaux en plus.

## Quelle formule pour quel hôtel

| Établissement | Formule | Pourquoi |
|---|---|---|
| Auberge, propriétaire et une réceptionniste | Starter, 6 000 FCFA par mois | 2 utilisateurs, 2 appareils, chambres, caisse, écrans, stock |
| Hôtel avec restaurant, bar et agents d'entretien | Business, 15 000 FCFA | 5 utilisateurs, 5 appareils, dépenses, comptabilité, commande QR |
| Grand hôtel ou plusieurs établissements | Pro, 30 000 FCFA | Utilisateurs illimités, 10 appareils et plus, plusieurs sites avec une vue d'ensemble |

En payant à l'année, vous avez deux mois offerts (60 000, 150 000 ou 300 000 FCFA). Chaque formule commence par un **essai gratuit de 14 jours** avec les fonctions Business, sans paiement à l'avance. Voir les [tarifs](/fr/tarifs/) et la page [logiciel de gestion hôtel](/fr/logiciel-gestion-hotel/).

## Questions fréquentes

### Quel est le meilleur logiciel de gestion pour un petit hôtel ?

Celui que votre personnel utilisera vraiment chaque jour : des états de chambres clairs, un planning, le ménage sur le téléphone, et le restaurant et le bar sur la même note. LoungeOS réunit tout cela dès 6 000 FCFA par mois, ce qui convient aux hôtels et auberges d'environ 5 à 60 chambres qui vendent aussi à boire et à manger.

### LoungeOS peut-il remplacer un PMS et une caisse restaurant ?

Pour la plupart des petits et moyens hôtels, oui : chambres, réservations, arrivées, notes, ménage et rapports sont à côté de la caisse du restaurant, du bar et du room service. Il ne se connecte pas aux agences de voyage en ligne : un hôtel qui dépend de nombreux canaux peut garder un gestionnaire de canaux.

### Comment fonctionne la facturation sur la chambre ?

Au paiement, au restaurant ou au bar, choisissez Facturer sur la chambre et sélectionnez le client. La vente s'ajoute à sa note avec les nuits, et il règle tout au départ. Seul un client présent peut être facturé ainsi.

### Les prix par saison sont-ils calculés automatiquement ?

Oui. Vous fixez un prix par type de chambre et par saison, et chaque nuit du séjour est facturée au prix de sa date. La réservation affiche le détail nuit par nuit et le total avant validation.

### Les agents d'entretien peuvent-ils utiliser leur propre téléphone ?

Oui. Donnez-leur le rôle Agent d'entretien : ils ne voient que l'écran Ménage avec leurs chambres. Ils appuient sur Commencer et Terminé, signalent les problèmes, et la réception est prévenue quand une chambre de départ est prête.

### Le logiciel marche-t-il pendant une coupure d'internet ?

Oui. Les applications Windows et Mac fonctionnent entièrement sans internet et se synchronisent au retour de la connexion. Les téléphones du personnel se connectent à la caisse par le Wi-Fi de l'hôtel.

### Peut-on l'essayer avant de payer ?

Oui. Chaque formule commence par un essai gratuit de 14 jours avec les fonctions Business, sans paiement à l'avance. Vous pouvez créer vos chambres, faire quelques réservations de test et former l'équipe avant de décider.
