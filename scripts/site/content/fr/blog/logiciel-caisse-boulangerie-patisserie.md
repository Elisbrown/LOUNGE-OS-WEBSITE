---
url: /fr/blog/logiciel-caisse-boulangerie-patisserie/
type: blog
lang: fr
title: "Logiciel de caisse boulangerie-pâtisserie : guide pratique"
description: "La caisse d'une boulangerie-pâtisserie : vente rapide au comptoir, production du jour et invendus, stock de farine, commandes de gâteaux avec acompte, Mobile Money."
h1: "Logiciel de caisse pour boulangerie et pâtisserie"
category: "Opérations"
lead: "Une boulangerie fait des centaines de petits tickets avant 9 h, jette ce qui reste le soir et prend des commandes de gâteaux au téléphone entre les deux. La bonne caisse fait avancer la file du matin et vous montre où part l'argent de la farine."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-fr-pos
image_alt: "La caisse LoungeOS en français avec la grille des produits en photo"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Caisse boulangerie-pâtisserie"
card_title: "Caisse pour boulangerie-pâtisserie"
card_desc: "Comptoir rapide, invendus, stock de farine et commandes de gâteaux avec acompte."
about: ["Logiciel de caisse", "Boulangerie", "Pâtisserie", "Invendus", "Mobile Money"]
alternates:
  en: /blog/bakery-pos-software/
takeaways:
  - "Une caisse de boulangerie doit gérer **la vente rapide au comptoir**, **la production du jour et les invendus**, et **les commandes de gâteaux avec acompte**."
  - "Dans LoungeOS, pains et viennoiseries peuvent être des **articles de stock vendus en caisse** : la fournée du matin en entrée de stock, **les invendus en perte** le soir."
  - "Farine, sucre, beurre et gaz sont suivis en stock avec **alertes de stock bas** ; LoungeOS **ne déduit pas** chaque ingrédient par recette, on saisit les sorties ou on fait un inventaire."
  - "**Acompte sur gâteau** : une partie payée tout de suite en espèces ou Mobile Money, le reste sur le compte du client, avec les détails en note."
related:
  - /fr/logiciel-caisse-fast-food/
  - /fr/blog/meilleur-logiciel-caisse-snack-fast-food/
  - /fr/blog/logiciel-gestion-stock-cameroun/
---

Un logiciel de caisse pour boulangerie doit faire trois choses : encaisser en quelques secondes une longue file de petits achats, montrer chaque jour ce qui a été produit, vendu et jeté, et suivre les commandes spéciales comme les gâteaux d'anniversaire avec leur acompte. S'il enregistre en plus le Mobile Money avec la référence et continue de fonctionner sans internet, il couvre l'essentiel des besoins d'une boulangerie-pâtisserie en Afrique.

Transparence : nous faisons LoungeOS, un logiciel de caisse développé au Cameroun par Sigalix. Voici ce qui compte pour n'importe quelle caisse de boulangerie, puis la façon dont LoungeOS y répond, y compris ce qu'il ne fait pas.

## Ce qui rend une boulangerie différente

- **Le rush du matin.** Entre 6 h et 9 h, c'est une file de clients pour une baguette, deux croissants ou un sachet de beignets. Chaque seconde au comptoir compte.
- **Des produits qui vieillissent vite.** Le pain du matin vaut beaucoup moins le lendemain. L'invendu devient perte, repas du personnel ou pain de la veille à prix réduit.
- **La production avant la vente.** Le boulanger consomme farine, sucre, beurre, œufs, levure et gaz bien avant le premier client. Le patron veut savoir si ce coût est maîtrisé.
- **Les commandes spéciales.** Gâteaux de mariage ou d'anniversaire commandés à l'avance, souvent avec un acompte, un prénom à écrire et une heure de retrait.
- **Des rayons mixtes.** Beaucoup de boulangeries revendent yaourts, jus, boissons et biscuits emballés, avec codes-barres et dates de péremption.

[[figure:photo-bakery|Des boulangers préparent des pâtisseries derrière le comptoir d'une boulangerie animée|Photo : <a href="https://unsplash.com/@rawkkim" rel="noopener">rawkkim</a> sur <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## La liste de contrôle d'une caisse de boulangerie

| Besoin | Ce qu'il faut chercher | LoungeOS |
|---|---|---|
| Vente rapide | Tuiles avec photos, recherche, rendu de monnaie | Oui |
| Production et invendus | Saisir la fournée et les restes | Oui, entrées de stock et pertes |
| Stock des matières premières | Unités (sac, kg), coûts, alertes | Oui |
| Déduction automatique par recette | Fiche recette, nomenclature | Non |
| Commandes avec acompte | Paiement partiel, solde plus tard, notes | Oui, comptes clients et notes |
| Lots | Boîte de 6 viennoiseries à prix de lot | Oui, unités et lots |
| Vente au poids | Biscuits ou bonbons au kilo | Oui, kg, g et autres unités |
| Péremption des produits revendus | Lots datés, le plus ancien vendu d'abord | Oui |
| Mobile Money | Moyens séparés avec référence | Oui, enregistré, non traité |
| Hors ligne | La caisse vend sans internet | Oui, sur Windows et Mac |

## Encaisser vite au comptoir

Dans l'assistant de configuration, choisissez le type *Fast-food, café ou snack* : il est pensé pour la vente au comptoir. Créez une table *Comptoir* (ou plusieurs, utilisées comme numéros d'attente) et vendez depuis la **grille de photos**. Une nouvelle caissière trouve le « pain au chocolat » à sa photo, sans apprendre de codes. Les déclinaisons gèrent les tailles, par exemple petit ou grand pain, part ou gâteau entier, chacune à son prix. En espèces, la monnaie à rendre s'affiche. Voir la page [caisse pour fast-food, café et boulangerie](/fr/logiciel-caisse-fast-food/).

Les **lots** aident aussi : une « boîte de 6 croissants » est un lot du produit croissant, avec son prix et son code-barres, qui retire six croissants du stock. Les produits **au poids** (biscuits secs, bonbons au kilo) se règlent en kg ou en g, et la caissière tape le poids.

## Production du jour et invendus

C'est là que la plupart des boulangeries perdent de l'argent sans le voir. Une routine simple avec LoungeOS :

1. **Créez pains et viennoiseries comme articles de stock vendus en caisse**, chacun avec son prix de vente et un coût de revient estimé.
2. **Chaque matin, saisissez la fournée en entrée de stock**, par exemple 300 baguettes et 120 croissants, avec la référence « Production 14 déc ».
3. **Vendez normalement.** Chaque vente retire une unité, et un produit épuisé est grisé : personne ne vend ce qui n'existe plus.
4. **À la fermeture, enregistrez ce qui reste en perte** (ou gardez-le en stock si vous vendez le pain de la veille moins cher). Chaque perte garde la quantité, le motif, le nom et l'heure.
5. **Chaque semaine, comparez** production, ventes et pertes par produit. Si 15 % des croissants partent à la poubelle tous les mardis, cuisez-en moins le mardi.

Avec les formules Business et Pro, les pertes de stock passent en charges dans la [comptabilité](/fr/aide/comptabilite/) : votre compte de résultat montre les vraies pertes, pas seulement les ventes.

[[figure:loungeos-help-fr-stock-items|La liste des articles de stock LoungeOS avec unités, coûts et état|Chaque article a son unité, son coût et son seuil d'alerte.]]

## Le stock de farine, sucre, beurre et gaz

Créez chaque matière première comme article de stock avec son unité (sac de 50 kg, kg, litre, plaquette de 30 œufs, bouteille de gaz), son coût, son fournisseur et un **seuil minimum**. Quand la farine passe sous le seuil, le tableau de bord et l'application mobile préviennent le gérant, et vous commandez avant la grosse fournée du samedi. Les livraisons se saisissent avec le bon du fournisseur. Le guide [stocks et fournisseurs](/fr/aide/stocks-et-fournisseurs/) montre chaque étape.

Une limite à connaître : **LoungeOS ne déduit pas automatiquement chaque ingrédient selon une recette.** Vous saisissez la consommation en sortie de stock (deux sacs de farine utilisés aujourd'hui, par exemple) ou vous comptez la réserve une fois par semaine et enregistrez l'écart. Cet inventaire hebdomadaire suffit pour connaître votre vrai coût matière : stock de départ + achats − stock final.

## Commandes de gâteaux avec acompte

1. Saisissez le gâteau sur la commande du client et ajoutez une **note** à l'article : « Prénom : Marie, chocolat, retrait samedi 15 h ». La note s'imprime sur le bon et s'affiche sur l'[écran cuisine](/fr/aide/ecrans-cuisine-et-bar/) si votre laboratoire en utilise un.
2. Au paiement, choisissez **Deux moyens** : l'acompte en espèces ou en Mobile Money, et le solde avec **Payer plus tard** sur le compte du client.
3. Le jour du retrait, retrouvez le client dans les [ventes à crédit](/fr/fonctionnalites/ventes-a-credit/) et encaissez le solde.

La vente compte le jour de la commande, l'acompte compte comme argent encaissé, et vous savez toujours quels clients ont un solde à payer. LoungeOS n'a pas de calendrier de précommandes séparé : notez la date de retrait dans la note et regardez les comptes ouverts chaque matin.

[[cta]]

## Mobile Money et contrôle de la caisse

Créez un moyen de paiement par porte-monnaie accepté : MTN Mobile Money, Orange Money, Wave ou autre, plus les espèces et la carte sur le terminal de votre banque. Chacun peut exiger la **référence de transaction** du message du client. À la clôture, comparez les références avec l'historique de chaque compte ; une vente sans paiement correspondant saute aux yeux. LoungeOS enregistre les paiements, il ne les traite pas. Lisez aussi notre guide de la [clôture de caisse journalière](/fr/blog/cloture-de-caisse-journaliere/).

Chaque caissière a son compte et change d'utilisateur avec un PIN sur la caisse partagée. Les annulations demandent un motif et le gérant, et tout s'inscrit au journal d'activité.

## Produits revendus avec date de péremption

Pour les yaourts, jus et produits emballés, activez les dates de péremption dans les Paramètres et saisissez le lot et la date à la réception. La page Dates de péremption liste ce qui expire bientôt, les ventes prennent le lot le plus ancien, et un lot périmé passe en perte en un geste.

## Plusieurs points de vente

Une boulangerie avec un laboratoire central et deux boutiques peut gérer chaque boutique comme une succursale, avec son stock et son équipe. La formule Pro montre les ventes de toutes les succursales côte à côte. Voir [multi-établissements](/fr/fonctionnalites/multi-etablissements/).

## Matériel et prix

Un ordinateur avec l'application Windows ou Mac au comptoir (il vend sans internet et tient les courtes coupures sur batterie), une imprimante thermique 80 mm et, pour les produits revendus, une douchette. Avec l'application Android, le patron suit les ventes depuis chez lui.

| Formule | Prix mensuel | Pour |
|---|---|---|
| Starter | 6 000 FCFA | Un comptoir : 2 utilisateurs, 2 appareils, stock, comptes clients, rapports du jour |
| Business | 15 000 FCFA | 5 utilisateurs, 5 appareils, dépenses, comptabilité, équipes et contrôle de caisse |
| Pro | 30 000 FCFA | Plusieurs boutiques, utilisateurs illimités, vue d'ensemble |

Toutes les formules commencent par 14 jours d'essai gratuit avec les fonctions Business. Voir les [tarifs](/fr/tarifs/).

## Et les autres solutions ?

Les caisses de boulangerie françaises sont conçues autour de la certification NF525, une exigence de la France, et vendues avec du matériel dédié. Les grands logiciels nord-américains publient des guides détaillés pour les boulangeries, mais ils reposent sur leur propre paiement par carte, absent de la plupart des pays d'Afrique centrale et de l'Ouest. Des développeurs locaux proposent des logiciels sur mesure, souvent avec un coût de départ élevé et des délais de plusieurs mois. Si la déduction automatique par recette est indispensable pour vous dès le premier jour, demandez à chaque éditeur une démonstration avant de choisir.

## Questions fréquentes

### Quel logiciel de caisse choisir pour une petite boulangerie ?

Une caisse rapide au comptoir, qui enregistre la fournée et les invendus, suit les matières premières avec alertes et gère les acomptes sur les gâteaux. LoungeOS le fait sur un seul ordinateur pour 6 000 FCFA par mois au Cameroun, et vend aussi hors ligne.

### Comment suivre les invendus de pain en fin de journée ?

Saisissez la fournée du matin en entrée de stock et vendez normalement. À la fermeture, enregistrez le reste en perte avec un motif. Chaque semaine, comparez production, ventes et pertes par produit pour ajuster la fournée.

### LoungeOS calcule-t-il les ingrédients utilisés à partir des recettes ?

Non. Les ingrédients sont des articles de stock avec unités, coûts et alertes, et vous saisissez leur consommation en sortie de stock ou par inventaire hebdomadaire. Vous obtenez quand même votre vrai coût matière sur la période.

### Comment prendre un acompte sur un gâteau d'anniversaire ?

Saisissez le gâteau avec une note pour les détails, puis payez avec deux moyens : l'acompte maintenant en espèces ou en Mobile Money, le solde avec Payer plus tard sur le compte du client. Encaissez le solde au retrait.

### Peut-on vendre des biscuits au poids et des viennoiseries par boîte ?

Oui. Un produit peut être vendu au kg ou au g, et la caissière tape le poids. Une boîte de six est un lot du produit, avec son prix et son code-barres.

### La caisse fonctionne-t-elle pendant une coupure ?

Oui, avec l'application Windows ou Mac. Ventes, stock et comptes clients continuent sans internet et se synchronisent au retour de la connexion. La batterie d'un portable couvre les courtes coupures de courant.
