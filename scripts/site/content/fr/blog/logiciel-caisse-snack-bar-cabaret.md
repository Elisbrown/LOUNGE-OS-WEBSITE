---
url: /fr/blog/logiciel-caisse-snack-bar-cabaret/
type: blog
lang: fr
title: "Logiciel de caisse snack-bar, cabaret et maquis au Cameroun"
description: "Caisse pour snack-bar, cabaret, maquis et dépôt de boissons : bouteilles et casiers, commandes des serveurs, boissons offertes, vols de nuit et vente hors ligne."
h1: "Logiciel de caisse pour snack-bar, cabaret et maquis"
category: "Afrique"
lead: "Au Cameroun, le snack n'est pas un fast-food : c'est le bar du quartier, avec ses casiers de 65 cl, ses serveurs entre les tables et une caisse qui tombe rarement juste. Ce guide parle de la façon de tenir ce commerce."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-fr-pos-tables
image_alt: "La caisse LoungeOS en français avec les tables par salle, libres ou occupées, et les montants en FCFA"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Caisse snack-bar et cabaret"
card_title: "Caisse pour snack-bar et cabaret"
card_desc: "Bouteilles et casiers, serveurs, boissons offertes, vols de nuit, hors ligne."
about: ["Logiciel de caisse", "Snack-bar", "Cabaret", "Maquis", "Cameroun"]
alternates:
  en: /blog/snack-bar-and-beer-parlour-pos/
takeaways:
  - "Un snack perd de l'argent sur **les bouteilles qui sortent sans vente** : tournées offertes, casse jamais déclarée, boissons supprimées après paiement en espèces."
  - "LoungeOS vend **la bouteille ou le casier entier** sur un seul stock, envoie les boissons à **l'écran bar** et exige **le gérant pour annuler ou retirer une boisson**."
  - "**Commandes par table**, **comptes clients** pour les habitués et **MoMo et Orange Money avec la référence** remplacent le cahier et la fausse confirmation."
  - "La caisse Windows ou Mac **vend sans internet**, et les téléphones des serveurs continuent de commander sur le Wi-Fi du bar."
related:
  - /fr/logiciel-gestion-bar-lounge/
  - /fr/blog/meilleur-logiciel-caisse-snack-fast-food/
  - /fr/blog/logiciel-gestion-bar-cameroun/
---

Un logiciel de caisse pour snack-bar, cabaret ou dépôt de boissons doit d'abord garantir une chose : chaque bouteille qui sort du casier est soit payée, soit inscrite sur le compte d'un client connu, soit déclarée cassée ou offerte par une personne nommée. Autour de cela, il doit être rapide pour les serveurs, enregistrer MTN MoMo et Orange Money avec la référence, et continuer à vendre quand ENEO coupe le courant et qu'internet suit.

Transparence : nous faisons LoungeOS, un logiciel de caisse développé au Cameroun par Sigalix. Ce guide décrit les problèmes que nous voyons dans les débits de boissons et la façon dont une caisse les règle, y compris ce que LoungeOS ne fait pas.

*Un mot sur les mots :* au Cameroun, le **snack** ou **snack-bar** est un bar qui vend surtout de la bière et des boissons gazeuses, parfois avec du poisson braisé ou du soya. Le **cabaret** est un débit de boissons plus grand, souvent avec de la musique. En Côte d'Ivoire, c'est le **maquis**. Le **dépôt** vend des boissons à emporter, souvent au casier. Si vous tenez un snack de restauration rapide, lisez plutôt notre guide du [meilleur logiciel de caisse pour snack et fast-food](/fr/blog/meilleur-logiciel-caisse-snack-fast-food/).

## Où un snack perd son argent

| Fuite | Ce qui se passe | Ce qui l'arrête |
|---|---|---|
| Boissons offertes | Le serveur sert ses amis ou « l'invité du patron » sans trace | Toute boisson sur une commande ; les offres en sortie de stock avec un nom |
| Boissons supprimées | Une boisson est retirée de l'addition après un paiement en espèces | Retirer un article d'une commande envoyée demande le gérant |
| « Le client est parti sans payer » | L'addition est annulée, l'argent est dans une poche | Annulation avec motif, validée par le gérant, inscrite au journal |
| Bouteilles cassées | Un casier arrive, des bouteilles « se cassent » sans qu'on les voie | Casse enregistrée en perte avec quantité et nom |
| Faux Mobile Money | On montre un vieux message ou une fausse confirmation | La référence est saisie et vérifiée à la clôture |
| Service de nuit | Le patron part à 22 h ; à 2 h la caisse est courte | Un compte par personne, journal, caisse comptée par équipe |
| Cahier de crédit | Les habitués boivent et paient en fin de mois | Comptes clients avec soldes et dates |

[[figure:photo-beerbar|Des amis se réjouissent autour de bières dans un bar en plein air|Photo : <a href="https://unsplash.com/@chriscreations__" rel="noopener">Christian Agbede</a> sur <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Bouteilles, casiers et lots

Au Cameroun, la bière arrive **au casier** (en général 12 grandes bouteilles) et se vend **à la bouteille**. Certains clients et revendeurs prennent un casier entier. Dans LoungeOS, créez la bière une seule fois, par exemple « Blonde 65 cl », et activez **Unités et lots** pour ajouter un lot « Casier de 12 » avec son prix et son code-barres. La caisse demande *une bouteille ou un casier*, et vendre un casier retire 12 bouteilles du même stock. La bouteille et le casier ne se contredisent jamais.

Quand le dépôt livre 10 casiers, saisissez une **entrée de stock** de 120 bouteilles au coût unitaire, avec le numéro du bon de livraison en référence. La casse s'enregistre en **Dommage**, avec la quantité et la raison. Chaque mouvement garde le nom et l'heure. Le guide [stocks et fournisseurs](/fr/aide/stocks-et-fournisseurs/) montre chaque étape.

**Emballages et consignes :** LoungeOS ne gère pas la consigne des bouteilles payée au dépôt comme un compte à part. Certains gérants comptent les casiers vides comme un simple article de stock ; l'argent de la consigne se gère comme aujourd'hui, ou en dépense avec la formule Business.

## Serveurs, tables et écran bar

La plupart des snacks tournent avec des serveurs. Dans LoungeOS, chaque serveur prend la commande sur son téléphone (application Android ou application web sur le Wi-Fi du bar) à la bonne table ou au bon espace. Les boissons partent directement sur l'**écran bar**, où le barman voit la table et les notes comme « bien glacée » ou « sans verre ». Quand la commande est prête, le serveur reçoit une alerte. Voir le guide [tables et salles](/fr/aide/tables-et-salles/) et la page [logiciel de gestion de bar et lounge](/fr/logiciel-gestion-bar-lounge/).

La table garde sa commande ouverte jusqu'au paiement : un groupe qui commande cinq tournées a une seule addition. Quand des amis paient chacun leur part, partagez l'addition par article, à parts égales ou par montant.

### Les habitués à crédit

L'habitué qui boit tout le mois et paie le 30 fait partie du métier. Appuyez sur **Payer plus tard** et choisissez le client : la vente compte ce soir, et la page [ventes à crédit](/fr/fonctionnalites/ventes-a-credit/) montre le solde de chacun et la dette la plus ancienne. Les paiements partiels en espèces ou en MoMo réduisent le solde. Seuls les caissiers et gérants encaissent les comptes, et chaque vente à crédit est liée au serveur qui l'a faite. Notre article sur le [cahier de crédit des clients au bar](/fr/blog/cahier-de-credit-clients-bar/) va plus loin.

## Boissons offertes et vols pendant le service de nuit

1. **Toute boisson sur une commande.** Sinon, elle apparaît comme un écart au prochain inventaire.
2. **Les offres enregistrées.** Quand le patron offre une tournée, saisissez une sortie de stock avec le motif « offert » et le nom. Les promotions passent par des **règles de remise** que vous avez configurées ; le personnel ne peut pas inventer les siennes.
3. **Validation du gérant.** Annuler une addition ou retirer une boisson d'une commande envoyée demande le gérant ou son PIN, et toute annulation demande un motif.
4. **Un compte par personne.** Chaque serveur et barman a son compte, ou change d'utilisateur avec un PIN sur la caisse partagée.
5. **Journal d'activité.** Recherche par nom et par heure : connexions après la fermeture, annulations à 1 h du matin, changements de prix.
6. **Équipes et contrôle de caisse** (formules Business et Pro) pour compter la caisse à la fin de chaque service face au total de la caisse.
7. **Comparaison hebdomadaire du stock.** Livraisons moins ventes moins pertes enregistrées doivent égaler ce qu'il y a en réserve. Notre article sur les [vols des employés en bar et restaurant](/fr/blog/vols-employes-bar-restaurant/) détaille la méthode.

[[cta]]

## Le Mobile Money au bar

Créez **MTN Mobile Money** et **Orange Money** comme moyens de paiement séparés, avec les espèces et les autres moyens acceptés. Chacun peut exiger la référence du SMS. Une addition peut se payer avec deux moyens, par exemple une partie en espèces et le reste en MoMo. À la clôture, le rapport montre ce qui doit être dans la caisse et sur chaque compte ; comparez les références avec l'historique. LoungeOS enregistre les paiements, il ne les traite pas. Voir notre guide de la [caisse Mobile Money](/fr/blog/caisse-mobile-money-momo-orange-money/).

## Quand ENEO coupe le courant

Un ordinateur avec l'application Windows ou Mac vend **sans internet** : commandes, écran bar, paiements, reçus, comptes clients et stock continuent, puis tout se synchronise au retour de la connexion. Mettez l'ordinateur et le routeur Wi-Fi sur un petit onduleur, et les téléphones des serveurs continuent d'envoyer les commandes à la caisse sur le Wi-Fi local. Voir notre article sur le [logiciel de caisse sans internet](/fr/blog/logiciel-caisse-sans-internet/).

## Dépôt de boissons et vente au comptoir

Un dépôt ou un comptoir de vente à emporter n'a pas besoin de tables. Utilisez une table *Comptoir*, scannez le code-barres de la bouteille ou touchez sa photo, et vendez la bouteille ou le casier. Les alertes de stock bas vous préviennent avant le samedi pour commander à temps.

## Combien ça coûte

| Formule | Prix mensuel | Établissement type |
|---|---|---|
| Starter | 6 000 FCFA | Petit snack : 2 utilisateurs, 2 appareils, stock, comptes clients, écran bar, rapports du jour |
| Business | 15 000 FCFA | Cabaret avec serveurs : 5 utilisateurs, 5 appareils, équipes et contrôle de caisse, dépenses, comptabilité |
| Pro | 30 000 FCFA | Plusieurs bars ou grand établissement : utilisateurs illimités, vue d'ensemble |

Toutes les formules commencent par 14 jours d'essai gratuit avec les fonctions Business, puis se paient par MoMo, Orange Money ou carte. Voir les [tarifs](/fr/tarifs/). Pour un établissement plus grand, lisez notre guide du [logiciel de gestion de bar au Cameroun](/fr/blog/logiciel-gestion-bar-cameroun/).

## Questions fréquentes

### Quel est le meilleur logiciel de caisse pour un snack-bar au Cameroun ?

Celui qui compte bouteilles et casiers dans le même stock, rend traçables les commandes et annulations des serveurs, enregistre MoMo et Orange Money avec la référence et vend pendant les coupures. LoungeOS a été fait pour cela au Cameroun, à partir de 6 000 FCFA par mois.

### Peut-on vendre la bière à la bouteille et au casier ?

Oui. Créez la bière une fois et ajoutez un lot « Casier de 12 » avec son prix et son code-barres. La caisse demande bouteille ou casier, et un seul stock couvre les deux.

### Comment empêcher les serveurs d'offrir des boissons ?

Toute boisson doit être sur une commande, et retirer une boisson d'une commande envoyée demande le gérant. Les boissons offertes par le patron passent en sortie de stock avec un nom. Toute bouteille sortie sans trace apparaît à l'inventaire de la semaine.

### Les habitués peuvent-ils boire à crédit ?

Oui. Choisissez Payer plus tard et le nom du client. La page Comptes clients montre chaque solde et les dettes les plus anciennes, et les paiements partiels les réduisent.

### La caisse fonctionne-t-elle sans internet la nuit ?

Oui, avec les applications Windows et Mac. Tout continue hors ligne et se synchronise ensuite. Avec la caisse et le routeur sur onduleur, les serveurs commandent toujours sur le Wi-Fi du bar.

### Faut-il du matériel spécial ?

Non. Un ordinateur portable, les téléphones Android des serveurs, un routeur Wi-Fi et, si vous le voulez, une imprimante de tickets 58 ou 80 mm suffisent. Une tablette derrière le comptoir peut afficher l'écran bar.
