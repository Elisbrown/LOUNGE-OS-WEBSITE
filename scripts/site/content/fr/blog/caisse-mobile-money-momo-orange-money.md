---
url: /fr/blog/caisse-mobile-money-momo-orange-money/
type: blog
lang: fr
title: "Logiciel de caisse Mobile Money : MTN MoMo et Orange Money"
description: "Enregistrer MTN MoMo et Orange Money dans votre caisse : références, paiement en deux fois, clôture contre le relevé du compte marchand et captures d'écran truquées."
h1: "Caisse et Mobile Money : bien enregistrer MTN MoMo et Orange Money, quel que soit votre commerce"
category: "Opérations"
lead: "Au Cameroun, une bonne partie des ventes se paie au téléphone. Une caisse qui traite MoMo et Orange Money comme deux moyens de paiement distincts, avec une référence sur chaque vente, transforme la dispute du soir en un contrôle de cinq minutes."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-fr-pos-payment-momo
image_alt: "L'écran de paiement LoungeOS avec MTN Mobile Money choisi et le champ de la référence de transaction"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Caisse Mobile Money"
card_title: "Caisse Mobile Money : MoMo et Orange Money"
card_desc: "Moyens séparés, références, paiement en deux fois et contrôle à la clôture."
about: ["Mobile Money", "MTN MoMo", "Orange Money", "Logiciel de caisse", "Clôture de caisse"]
alternates:
  en: /blog/mobile-money-pos-momo-orange-money/
takeaways:
  - "Une caisse Mobile Money **enregistre** chaque paiement MoMo ou Orange Money comme un moyen à part, avec la **référence de transaction**, le caissier et l'heure."
  - "À la clôture, comparez le total de chaque portefeuille dans la caisse avec **l'historique du compte marchand**, référence par référence. C'est dans les écarts que se cachent les pertes."
  - "N'acceptez jamais **une capture d'écran ou un SMS transféré** comme preuve. Seule la confirmation reçue sur la ligne marchande du commerce compte."
  - "**LoungeOS** permet de créer vos propres moyens de paiement (MTN MoMo, Orange Money, Wave, M-Pesa...), de payer une vente avec deux moyens et d'encaisser les comptes clients par Mobile Money. Il enregistre les paiements ; il ne déplace pas l'argent."
related:
  - /features/mobile-money-pos/
  - /fr/blog/cloture-de-caisse-journaliere/
  - /fr/cameroun/
---

Une caisse Mobile Money est un logiciel de caisse qui enregistre MTN MoMo, Orange Money et les autres portefeuilles comme des moyens de paiement séparés, chacun avec sa référence de transaction, à côté des espèces et de la carte. Le rapport du soir dit alors exactement combien doit se trouver dans le tiroir et combien sur chaque compte, et tout paiement sans référence correspondante chez l'opérateur saute aux yeux. Cela marche de la même façon pour une boutique, un bar, une pharmacie ou un dépôt de boissons.

Nous avons déjà publié, en anglais, un guide pour les restaurants : [accepter le Mobile Money au restaurant](/blog/accept-mobile-money-in-your-restaurant/). Cet article s'adresse à tous les autres commerces qui vendent au comptoir, et va plus loin sur la clôture et la fraude.

Transparence : nous faisons LoungeOS, un logiciel de caisse fait au Cameroun. Nous disons plus bas ce qu'il fait, ce qu'il ne fait pas, et ce que d'autres solutions font bien.

## Pourquoi le Mobile Money a besoin de sa propre case dans la caisse

Dans une boutique qui note « MoMo » dans un cahier, trois choses dérapent :

1. **Espèces et Mobile Money se mélangent.** Le soir, il manque de l'argent dans le tiroir et le vendeur dit « ce client a payé par MoMo ». Personne ne peut prouver le contraire.
2. **Un portefeuille cache l'autre.** MTN MoMo et Orange Money arrivent sur des numéros ou des comptes marchands différents. Si tout est noté « Mobile Money », on ne peut vérifier ni l'un ni l'autre.
3. **Les fausses preuves passent.** Un client montre une capture d'écran ou transfère un vieux SMS, le vendeur remet la marchandise, et l'argent n'arrive jamais.

Une caisse règle les deux premiers problèmes par construction, et vous donne les éléments pour arrêter le troisième.

[[figure:photo-g7|Une vendeuse de fruits souriante, téléphone en main, à son étal|Photo : <a href="https://unsplash.com/@mkumbwajr" rel="noopener">Ali Mkumbwa</a> sur <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Ce qu'une bonne caisse Mobile Money enregistre

| Ce qui est enregistré | Pourquoi c'est utile |
|---|---|
| Un moyen par portefeuille (MTN MoMo, Orange Money, Wave...) | Chaque total se vérifie contre son propre compte |
| La référence de transaction saisie au paiement | Chaque vente correspond à une ligne de l'historique de l'opérateur |
| Le caissier, l'heure et le numéro de vente | On sait qui a accepté le paiement, et quand |
| Le paiement en deux fois (espèces + MoMo) | Le total du tiroir reste juste quand le client mélange |
| Les remboursements de crédit | Le client qui rembourse par MoMo voit le bon solde baisser |
| Les totaux par moyen dans le rapport du jour | La clôture prend quelques minutes |

## Selon votre type de commerce

### Boutiques, alimentations et supérettes

Beaucoup de petits montants, souvent par Orange Money ou MoMo. Le caissier scanne les articles, choisit le portefeuille au paiement, saisit la référence lue sur le téléphone marchand de la boutique et imprime le reçu. Le tiroir-caisse ne s'ouvre que pour les espèces. Voir le [logiciel de caisse pour boutique](/fr/logiciel-caisse-boutique/).

### Bars, snacks et lounges

Les groupes paient ensemble : l'un envoie 15 000 FCFA par MoMo, l'autre pose 10 000 FCFA en espèces. Le paiement en deux fois enregistre les deux sur la même addition. Voir le [logiciel de gestion de bar et lounge](/fr/logiciel-gestion-bar-lounge/).

### Pharmacies

Espèces, Mobile Money, parfois un assureur ou le compte d'une entreprise. Créez un moyen de paiement pour chacun, et le rapport du jour montre combien est entré par chaque canal. Voir le [logiciel de gestion de pharmacie](/fr/logiciel-gestion-pharmacie/).

### Grossistes et dépôts

Les clients achètent à crédit et remboursent par morceaux, souvent par Mobile Money depuis une autre ville. Chaque versement s'enregistre sur le compte du client avec le bon portefeuille et sa référence. Voir le [logiciel pour commerce de gros](/fr/logiciel-gestion-commerce-de-gros/) et les [ventes à crédit](/fr/fonctionnalites/ventes-a-credit/).

## La mise en place dans LoungeOS

1. **Créez vos moyens de paiement.** L'assistant de démarrage demande lesquels vous acceptez et les crée. Vous les modifiez ensuite dans les réglages : *MTN MoMo*, *Orange Money*, *Espèces*, *Carte*, *Virement*. Dans d'autres pays, ajoutez *Wave*, *Moov Money*, *Airtel Money* ou *M-Pesa*.
2. **Exigez la référence.** Chaque moyen peut demander la référence de transaction au caissier : une vente Mobile Money ne se clôt pas sans elle.
3. **Encaissez.** Le caissier choisit le moyen. Pour un groupe, partagez le paiement : une partie en espèces, une partie par MoMo.
4. **Imprimez ou partagez le reçu,** sur une imprimante thermique 58 ou 80 mm, ou en PDF.
5. **Lisez la journée.** Le rapport du jour donne les encaissements par moyen de paiement, sur la caisse, dans l'[application web](https://app.loungeos.app) ou sur l'application Android.

Les écrans pas à pas sont dans le centre d'aide : [moyens de paiement, reçus et tiroir-caisse](/fr/aide/paiements-et-recus/) et [partager l'addition et payer avec deux moyens](/fr/aide/partager-deplacer-notes-couverts/).

[[figure:loungeos-help-fr-pos-split|Une addition partagée entre espèces et Mobile Money dans LoungeOS|Une addition, deux moyens : espèces et MTN MoMo.]]

## La clôture : rapprocher la caisse et le compte marchand

C'est ici que l'argent se sauve. Faites-le chaque jour, à la même heure, avant le départ du caissier.

1. **Ouvrez le rapport du jour** et notez le total de chaque portefeuille, par exemple MTN MoMo 186 500 FCFA et Orange Money 94 000 FCFA.
2. **Ouvrez l'historique marchand** de la même journée pour chaque portefeuille : application marchande, portail de l'opérateur ou SMS du téléphone marchand.
3. **Rapprochez par référence.** Chaque référence saisie dans LoungeOS doit apparaître une fois dans l'historique, avec le même montant.
4. **Regardez ce qui ne colle pas :**
   - une référence dans la caisse mais pas sur le compte : fausse preuve, faute de frappe ou paiement envoyé au mauvais numéro ;
   - un paiement sur le compte mais pas dans la caisse : une vente non saisie, ou un remboursement de crédit oublié ;
   - la même référence deux fois dans la caisse : une même preuve utilisée pour deux ventes.
5. **Comparez ce qui est comparable.** Si l'opérateur affiche les montants après frais, rajoutez les frais avant de comparer. Les retraits et transferts sortants ne sont pas des ventes.
6. **Notez le résultat** et l'écart éventuel. La routine complète est dans notre guide de la [clôture de caisse journalière](/fr/blog/cloture-de-caisse-journaliere/).

Sur les formules Business et Pro, la gestion des services et le contrôle de caisse ajoutent une couche : chaque caissier clôt son service avec ce qu'il a compté.

## Arrêter les fausses captures d'écran et les faux SMS

La fausse preuve est la perte Mobile Money la plus fréquente au comptoir. Les règles sont simples :

- **Une seule preuve compte :** la confirmation reçue sur la ligne ou l'application marchande du commerce, vue par le caissier. Pas une capture, pas un message transféré, pas le téléphone du client.
- **Vérifiez l'expéditeur.** Un vrai SMS d'opérateur vient du nom officiel de l'opérateur, pas d'un numéro ordinaire.
- **Contrôlez le solde ou l'historique** pour les gros montants avant de remettre la marchandise.
- **Refusez le « je l'ai envoyé, ça va arriver ».** Attendez la confirmation, ou prenez des espèces.
- **Utilisez un numéro du commerce,** jamais le numéro personnel d'un employé : le gérant ne peut pas le vérifier.
- **Saisissez la référence à chaque fois.** Une référence absente de l'historique le soir désigne un caissier et un moment précis.

LoungeOS encadre cela : chaque vendeur a son compte, les annulations et remboursements demandent un responsable, et tout est écrit dans le journal d'activité. Plus de conseils dans [les vols des employés en bar et restaurant](/fr/blog/vols-employes-bar-restaurant/).

[[cta]]

## Ce que LoungeOS ne fait pas

LoungeOS **enregistre** les paiements ; il ne déplace pas l'argent. Il n'envoie pas de demande de paiement à MTN ou Orange, ne se connecte pas à leurs API et ne traite pas les cartes bancaires. Le client paie sur votre numéro ou code marchand, et le caissier saisit la référence. L'avantage : aucune commission LoungeOS sur vos ventes, et une caisse Windows ou Mac continue d'enregistrer les ventes quand internet est coupé. Le Mobile Money, lui, dépend du réseau de l'opérateur : enregistrez un paiement une fois la confirmation reçue.

D'autres choisissent une autre voie. Odoo, par exemple, propose sur sa boutique d'applications des modules de caisse développés par des tiers qui se connectent à MTN MoMo Pay pour lancer la demande de paiement depuis la caisse. Cela convient aux entreprises qui ont un intégrateur Odoo et un compte marchand avec accès API. Pour la plupart des boutiques et des bars, une saisie propre avec référence et un rapprochement quotidien donnent le même contrôle avec moins de mise en place.

## Prix et pays

LoungeOS coûte 6 000 FCFA par mois en Starter, 15 000 FCFA en Business et 30 000 FCFA en Pro, après un essai gratuit de 14 jours sans paiement. L'abonnement se paie par MTN Mobile Money, Orange Money, carte ou PayPal. Les moyens de paiement sont inclus dans toutes les formules. Au [Cameroun](/fr/cameroun/), les prix s'affichent en FCFA, et l'outil sert aussi au Sénégal ou en Côte d'Ivoire avec Wave, Moov Money ou tout portefeuille que vous créez.

## Questions fréquentes

### Une caisse peut-elle encaisser MoMo et Orange Money automatiquement ?

Certains systèmes se connectent aux API des opérateurs pour envoyer la demande de paiement depuis la caisse. LoungeOS ne le fait pas : le client paie sur votre numéro marchand et le caissier saisit la référence. Pour la plupart des commerces, la référence enregistrée et le rapprochement quotidien suffisent à arrêter les pertes.

### Comment rapprocher le Mobile Money à la fin de la journée ?

Prenez le total de chaque portefeuille dans la caisse, ouvrez l'historique marchand du même jour et comparez référence par référence. Tout ce qui est dans la caisse et pas sur le compte, ou l'inverse, se règle avant le départ du caissier.

### Un client peut-il payer une partie en espèces et le reste par MoMo ?

Oui. Utilisez le paiement en deux fois : par exemple 10 000 FCFA en espèces et 15 000 FCFA par MoMo. Les deux sont enregistrés sur la même vente, et le tiroir ne compte que la part en espèces.

### Comment repérer un faux paiement Orange Money ou MoMo ?

Ne regardez pas le téléphone du client. Regardez la ligne ou l'application marchande du commerce, vérifiez l'expéditeur et le montant, puis saisissez la référence dans la caisse. Si la confirmation n'est pas là, le paiement n'est pas arrivé.

### LoungeOS prend-il une commission sur les paiements Mobile Money ?

Non. LoungeOS est un abonnement mensuel fixe. Les éventuels frais sont ceux de votre opérateur ou de votre banque.

### Puis-je enregistrer Wave, Moov Money ou M-Pesa ?

Oui. Créez un moyen de paiement pour chaque portefeuille utilisé par vos clients : il apparaît au paiement avec son propre total dans le rapport du jour.

### L'enregistrement fonctionne-t-il sans internet ?

Sur une caisse Windows ou Mac, oui : la vente et sa référence sont gardées sur l'ordinateur et se synchronisent plus tard. Ne validez un paiement Mobile Money qu'une fois le message de l'opérateur reçu sur votre ligne marchande.
