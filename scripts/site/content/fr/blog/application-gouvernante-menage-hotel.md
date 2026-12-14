---
url: /fr/blog/application-gouvernante-menage-hotel/
type: blog
lang: fr
title: "Application ménage pour hôtel : l'état des chambres sur mobile"
description: "Comment une application de ménage pour hôtel fonctionne : états des chambres, liste de chaque agent sur son téléphone, problèmes signalés, et une checklist."
h1: "Application gouvernante et ménage pour hôtel : états des chambres, téléphones et checklist"
category: "Opérations"
lead: "Le ménage décide de la vitesse à laquelle une chambre revient à la vente et de la première impression du client. Voici comment une application remplace la feuille papier et les appels entre la réception et les étages, et une routine qui marche de 10 à 60 chambres."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-hotel-housekeeping-fr
image_alt: "L'écran Ménage de LoungeOS avec les compteurs À faire, En cours, Fait aujourd'hui et Hors service, et une chambre avec Commencer, Terminé et Signaler un problème"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Application ménage hôtel"
card_title: "Application ménage pour hôtel"
card_desc: "États des chambres, chambres sur le téléphone, problèmes signalés et checklist du jour."
about: ["Ménage hôtel", "Gouvernante", "État des chambres", "Exploitation hôtelière"]
alternates:
  en: /blog/hotel-housekeeping-app/
takeaways:
  - "Une application de ménage donne à chaque agent **sa liste de chambres sur son téléphone** et prévient la réception **dès qu'une chambre est prête**."
  - "Dans LoungeOS, une chambre passe de **à faire** à **en cours** puis **terminée** d'un geste, et une chambre de départ terminée **revient à la vente** avec une notification à la réception."
  - "**Signaler un problème** ouvre un ticket pour le gérant, et la chambre peut être mise **hors service jusqu'à une date**."
  - "Avec le rôle **Agent d'entretien**, la personne ne voit que l'écran Ménage. Inclus dans LoungeOS pour les hôtels, dès 6 000 FCFA par mois."
related:
  - /fr/logiciel-gestion-hotel/
  - /fr/blog/logiciel-gestion-hotel-guide-complet/
  - /fr/blog/logiciel-gestion-auberge-motel/
---

**Une application de ménage pour hôtel, c'est un écran sur téléphone qui montre à chaque agent d'entretien les chambres à faire du jour, lui permet de marquer chaque chambre commencée puis terminée, et prévient la réception dès qu'une chambre peut être vendue.** Elle remplace la feuille imprimée le matin, les appels entre la réception et les étages, et le doute sur la propreté de la 204. Dans LoungeOS, le ménage fait partie du logiciel hôtel : l'état que l'agent change est celui que la réceptionniste voit sur l'écran Chambres.

Transparence : nous faisons LoungeOS. Les grandes chaînes utilisent les outils de ménage de leur PMS (Mews, SabeeApp ou protel en proposent de bons). Cet article parle de ce dont un hôtel ou une auberge de 10 à 60 chambres a vraiment besoin, et de la façon dont LoungeOS le fait.

## Pourquoi le ménage sur papier ne tient pas

La plupart des petits hôtels gèrent le ménage sur une feuille faite le matin. Ça marche jusqu'au jour où :

- **La réception ne sait pas quelles chambres sont prêtes.** Le client attend dans le hall avec ses valises pendant qu'on appelle l'étage.
- **Les changements de dernière minute se perdent.** Un client prolonge d'une nuit à 11 h, mais l'agent a déjà défait le lit.
- **Les pannes se signalent de bouche à oreille.** Le robinet qui fuit est mentionné dans le couloir, oublié à midi, et le client suivant se plaint.
- **Personne ne sait qui a fait quelle chambre.** Quand une chambre est trouvée sale, c'est la parole de l'un contre celle de l'autre.

Une application règle les quatre, parce qu'il y a un seul état par chambre, visible par tous, changé par la personne qui fait le travail.

[[figure:photo-housekeeping|Une femme de chambre nettoie le sol d'une chambre lumineuse|Photo : <a href="https://unsplash.com/@silverkblack" rel="noopener">Vitaly Gariev</a> sur <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Les états des chambres : une langue commune

Dans LoungeOS, chaque chambre a un état à la fois sur l'écran Chambres : **libre**, **occupée**, **arrivée**, **départ**, **à nettoyer** ou **hors service**. Sur l'écran Ménage, le travail avance en trois étapes :

| Étape | Ce qui s'est passé | Qui le voit |
|---|---|---|
| **À faire** | Client parti, recouche à faire ou demande de la réception | L'agent et la réception |
| **En cours** | L'agent a appuyé sur **Commencer** | Tout le monde, avec le nom du responsable |
| **Terminé** | L'agent a appuyé sur **Terminé** | La chambre revient à la vente et la réception est prévenue |

Au départ du client, LoungeOS met la chambre à nettoyer tout seul. Plus besoin de penser à dire au ménage que la 103 est libérée.

## Ce que l'agent voit sur son téléphone

L'écran **Ménage** est pensé pour le téléphone. En haut, quatre compteurs : **À faire**, **En cours**, **Fait aujourd'hui** et **Hors service**. En dessous, des onglets : **À faire**, **Les miennes**, **Faites** et **Toutes**. Chaque carte montre le numéro de la chambre, son type et son étage, la tâche (ménage de départ, recouche, réparation) et les boutons :

- **Commencer** et **Terminé**, un geste chacun.
- **Responsable** : à qui la chambre est attribuée.
- **Ajouter une tâche** : par exemple « lit supplémentaire » ou « grand nettoyage ».
- **Signaler un problème** : décrire ce qui ne va pas.

Avec le rôle **Agent d'entretien**, la personne ne voit que cet écran : ni la caisse, ni les rapports, ni les notes des clients. Sur un téléphone partagé, chacun se connecte avec son code PIN, et le travail reste à son nom. Voir [ajouter votre équipe](/fr/aide/ajouter-votre-equipe/).

[[figure:loungeos-hotel-housekeeping-fr|Écran Ménage de LoungeOS avec une chambre hors service, sa tâche de réparation et les boutons Commencer, Terminé et Signaler un problème|Une carte de l'écran Ménage : la tâche, le responsable, Commencer, Terminé et Signaler un problème.]]

## Répartir les chambres

Chaque matin, la réception ou le gérant ouvre Ménage et appuie sur **Répartir les chambres** pour partager la liste du jour entre les agents présents. Chacun retrouve ensuite ses chambres sous **Les miennes**. Si quelqu'un est malade, changez le responsable sur ses cartes.

Une règle simple pour répartir : donnez à chaque agent des chambres du même étage et mélangez départs (ménages longs) et recouches (passages rapides), pour éviter qu'une personne ait six départs complets et sa collègue six petits rangements.

## Problèmes signalés et chambres hors service

Quand un agent trouve une panne, il appuie sur **Signaler un problème**. Un ticket s'ouvre pour le gérant avec la chambre et la description. Si la chambre ne peut pas être vendue, la réception la met **hors service jusqu'à une date**. Elle quitte alors le planning des réservations jusqu'à cette date, avec la raison sur sa carte, par exemple « la clim fuit, jusqu'à samedi ». Une fois la réparation faite, **Remettre en service** la remet à la vente.

C'est la boucle que le papier ne ferme jamais : la panne est écrite, quelqu'un en est responsable, et personne ne vend la chambre par erreur.

## La vue du gérant ou de la gouvernante

Le gérant voit **Toutes** les chambres avec leur état et leur responsable, combien restent à faire, combien sont en cours et combien ont été faites aujourd'hui. Côté réception, le compteur **À nettoyer** de l'écran Chambres dit la même chose. Avec le rapport du jour (occupation, arrivées, départs, revenu des chambres), vous répondez à la question du matin : combien de chambres peut-on vendre ce soir, et quand seront-elles prêtes ?

[[cta]]

## Checklist : organiser le ménage d'un hôtel de 10 à 60 chambres

### Avant de commencer

1. **Créez chaque chambre** avec son numéro, son type et son étage dans **Réglage des chambres**.
2. **Ajoutez chaque agent** dans Personnel avec le rôle Agent d'entretien et un code PIN.
3. **Choisissez les téléphones** : des téléphones Android de l'hôtel avec l'[application LoungeOS](/fr/fonctionnalites/application-mobile/), ou les téléphones du personnel dans le navigateur.
4. **Écrivez votre standard** sur une page : ce que comprend un ménage de départ et une recouche, les produits d'accueil par type de chambre, la règle de changement du linge.

### Chaque matin

1. À 7 h, la réception regarde les départs et arrivées du jour sur l'écran Chambres.
2. Appuyez sur **Répartir les chambres**. Les départs suivis d'une arrivée le même jour passent en premier.
3. Court briefing : clients importants, arrivées anticipées, chambres hors service.
4. Les agents commencent par les chambres libérées, puis les recouches quand les clients sont sortis.

### Pendant la journée

1. **Commencer** en entrant, **Terminé** en sortant. Sans exception, sinon la réception est aveugle.
2. Toute panne va dans **Signaler un problème** dès qu'elle est vue.
3. La réception ajoute les demandes tardives (serviettes, lit bébé) avec **Ajouter une tâche**.

### En fin de journée

1. La gouvernante compare le compteur **Fait aujourd'hui** aux départs.
2. Les problèmes ouverts sont revus avec la maintenance ; les chambres hors service reçoivent une date de retour réaliste.
3. Les consommations du minibar et des produits d'accueil sortent du stock, pour commander à temps ([stocks et fournisseurs](/fr/aide/stocks-et-fournisseurs/)).

### Combien de chambres par agent ?

Un ménage de départ prend bien plus de temps qu'une recouche : comptez-les séparément. Ne copiez pas le chiffre d'un autre hôtel. Après deux semaines, les compteurs **Fait aujourd'hui** vous disent ce que votre équipe fait vraiment en une journée, et vous planifiez les repos et les week-ends chargés à partir de là.

## Le ménage pendant une coupure d'internet

Les applications Windows et Mac de LoungeOS fonctionnent entièrement sans internet et se synchronisent au retour de la connexion, et les téléphones du personnel peuvent joindre la caisse par le Wi-Fi de l'hôtel. Mettez le routeur et l'ordinateur de la réception sur un petit onduleur. Plus de détails : [logiciel de caisse sans internet](/fr/blog/logiciel-caisse-sans-internet/).

## Questions fréquentes

### Quelle est la meilleure application de ménage pour un petit hôtel ?

Pour un petit hôtel, la meilleure est celle qui fait partie du logiciel déjà utilisé à la réception : une chambre terminée est aussitôt à vendre. LoungeOS inclut le ménage avec les chambres, les réservations et la caisse du restaurant et du bar, dès 6 000 FCFA par mois, sans abonnement séparé.

### Les agents d'entretien peuvent-ils utiliser leur propre téléphone ?

Oui. Ils se connectent avec leur compte ou leur code PIN et, avec le rôle Agent d'entretien, ne voient que l'écran Ménage. L'hôtel peut aussi garder des téléphones Android partagés à chaque étage.

### Comment la réception sait-elle qu'une chambre est propre ?

Quand l'agent appuie sur Terminé pour une chambre de départ, elle revient à la vente et la réception reçoit une notification. La carte de la chambre change au même moment sur l'écran Chambres.

### Que faire d'une chambre dont la clim est en panne ?

L'agent signale le problème, ce qui ouvre un ticket pour le gérant. La réception met la chambre hors service jusqu'à une date, et elle quitte le planning jusque-là.

### Y a-t-il une étape de contrôle par la gouvernante ?

Non, pas d'état séparé : une chambre passe de à faire à en cours puis terminée. La gouvernante peut contrôler avant que l'agent appuie sur Terminé, ou relire la liste des chambres faites et ajouter une tâche si quelque chose a été oublié.

### Le ménage est-il inclus dans toutes les formules ?

Le ménage fait partie de LoungeOS pour les hôtels. Le nombre de personnes qui peuvent se connecter dépend de la formule : 2 avec Starter, 5 avec Business, illimité avec Pro. Voir les [tarifs](/fr/tarifs/) et le [logiciel de gestion hôtel](/fr/logiciel-gestion-hotel/).
