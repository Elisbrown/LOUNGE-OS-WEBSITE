---
url: /fr/blog/tva-19-25-cameroun-caisse/
type: blog
lang: fr
title: "TVA 19,25 % au Cameroun : calcul et paramétrage de la caisse"
description: "TVA à 19,25 % au Cameroun (17,5 % plus 10 % de centimes additionnels communaux) : calcul HT et TTC, reçus et paramétrage de la taxe dans votre caisse."
h1: "TVA à 19,25 % au Cameroun : calculs, reçus et paramétrage de votre caisse"
category: "Gestion et finances"
lead: "Au Cameroun, la TVA sur les ventes est de 19,25 %. D'où vient ce chiffre, qui doit la facturer, comment passer du HT au TTC et comment la caisse doit-elle l'afficher ? Un guide pratique pour boutiques, bars, restaurants et hôtels."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-fr-setup-wizard-money
image_alt: "L'étape Argent de l'assistant LoungeOS avec la devise FCFA, l'option de taxe sur les ventes et les moyens de paiement"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "TVA 19,25 % et caisse"
card_title: "TVA à 19,25 % au Cameroun et votre caisse"
card_desc: "D'où vient le taux, qui le facture, les calculs HT et TTC et le paramétrage de la caisse."
about: ["TVA", "Cameroun", "19,25 %", "Paramétrage des taxes", "Reçus de caisse"]
alternates:
  en: /blog/vat-on-sales-cameroon-pos/
takeaways:
  - "Le taux général de TVA au Cameroun est de **19,25 %** : **17,5 % de TVA** majorés de **10 % de centimes additionnels communaux** calculés sur cette TVA. Les exportations sont au taux zéro."
  - "Selon la DGI, la TVA est facturée par les entreprises au régime du réel dont le chiffre d'affaires annuel atteint **50 millions de FCFA** ; les plus petites ne la facturent en général pas. Vérifiez votre cas auprès de votre centre des impôts."
  - "Prix HT x **1,1925** = prix TTC. Prix TTC / **1,1925** = prix HT."
  - "Dans LoungeOS, l'option de **taxe sur les ventes** ajoute le taux choisi à chaque vente, le reçu peut porter votre **NIU**, et la comptabilité enregistre la taxe due. LoungeOS ne fait pas les déclarations et ne se connecte pas au système de facturation des impôts."
related:
  - /fr/blog/logiciel-comptabilite-pme-cameroun/
  - /fr/aide/comptabilite/
  - /fr/aide/paiements-et-recus/
---

Le taux général de TVA sur les ventes au Cameroun est de 19,25 % : 17,5 % de TVA majorés de 10 % de centimes additionnels communaux (CAC) calculés sur la TVA elle-même, puisque 17,5 % x 1,10 = 19,25 %. Une entreprise assujettie doit faire apparaître le prix hors taxes, le taux et le montant de la TVA sur ses factures, et déclarer chaque mois. Dans une caisse, on paramètre le taux une fois, on décide si les prix affichés sont TTC ou HT, et la caisse et la comptabilité font les calculs.

Cet article est une information pratique pour les gérants, pas un conseil fiscal. Les règles changent avec chaque loi de finances. Vérifiez les règles en vigueur auprès de la Direction générale des impôts (DGI) sur impots.cm, de votre centre des impôts ou de votre comptable. Transparence : nous faisons LoungeOS, la caisse utilisée dans les exemples.

## D'où vient le taux de 19,25 %

La [fiche TVA de la DGI](https://impots.cm/sites/default/files/documents/FICHE%20TVA.pdf) présente le taux général de 19,25 % comme un taux de 17,5 % majoré des centimes additionnels communaux de 10 %. En pratique, on ne les sépare pas à la caisse : on applique 19,25 % et le comptable fait la ventilation dans la déclaration.

| Élément | Taux | Sur 10 000 FCFA HT |
|---|---|---|
| TVA | 17,5 % | 1 750 FCFA |
| Centimes additionnels communaux (10 % de la TVA) | 1,75 % | 175 FCFA |
| **Total des taxes** | **19,25 %** | **1 925 FCFA** |
| **Prix TTC** | | **11 925 FCFA** |

La même fiche prévoit un taux zéro pour les exportations. La loi de finances 2026 a aussi créé un taux réduit de 10 % pour certaines opérations de logement social, qui ne concerne ni les boutiques, ni les bars, ni les restaurants.

[[figure:photo-g8|Trois femmes d'affaires discutent autour d'un ordinateur portable|Photo : <a href="https://unsplash.com/@iwaria" rel="noopener">Iwaria Inc.</a> sur <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Qui doit facturer la TVA ?

Selon la fiche de la DGI et les synthèses fiscales internationales, la TVA s'applique aux entreprises du régime du réel dont le chiffre d'affaires annuel est **égal ou supérieur à 50 millions de FCFA**. Les plus petites relèvent en général d'autres régimes et n'ajoutent pas de TVA à leurs prix.

Avant d'activer la taxe dans votre caisse :

1. Vérifiez votre régime d'imposition sur vos documents fiscaux ou auprès de votre centre des impôts.
2. Si vous n'êtes pas assujetti, n'ajoutez pas de TVA à vos ventes : vous encaisseriez un argent qui ne vous revient pas et vous perdriez vos clients.
3. Si vous l'êtes, paramétrez le taux, imprimez votre NIU sur les reçus et donnez chaque mois les chiffres à votre comptable.

## Les calculs à connaître

Le FCFA n'a pas de centimes : arrondissez au franc comme votre comptable le recommande.

### Du HT au TTC

**Prix TTC = prix HT x 1,1925.**
Un plat à 8 000 FCFA HT coûte 9 540 FCFA TTC.

### Du TTC au HT

**Prix HT = prix TTC / 1,1925.**
Une bière vendue 1 000 FCFA TTC vaut environ 839 FCFA HT, avec environ 161 FCFA de taxe.

### La taxe contenue dans un prix TTC

**Taxe = prix TTC x 19,25 / 119,25**, soit environ 16,14 % du prix TTC.

| Prix TTC | Prix HT | Taxe (19,25 %) |
|---|---|---|
| 1 000 FCFA | 839 FCFA | 161 FCFA |
| 5 000 FCFA | 4 193 FCFA | 807 FCFA |
| 25 000 FCFA | 20 964 FCFA | 4 036 FCFA |
| 100 000 FCFA | 83 857 FCFA | 16 143 FCFA |

## Prix TTC ou prix HT ?

Deux façons de faire sont courantes au Cameroun :

- **Prix affichés TTC.** Le client paie le prix de l'étiquette ou du menu. C'est l'usage dans les boutiques, supermarchés et pharmacies. Votre marge se calcule sur le HT.
- **Prix HT, taxes en sus.** L'addition montre un sous-total puis la taxe. Courant dans les hôtels, certains restaurants et les ventes entre entreprises.

Choisissez une méthode et tenez-la partout : menus, étiquettes, reçus, listes de prix. Un client n'aime pas une addition plus chère que le menu.

## Reçus et factures

La fiche de la DGI indique qu'une facture conforme comporte notamment l'identification des parties, le prix hors taxes, le taux et le montant de la TVA. Elle précise aussi que, pour que la TVA soit déductible, les factures doivent être générées à partir du système de facturation de l'administration fiscale. Demandez à votre comptable quels documents vos clients attendent et comment les émettre.

Un reçu de caisse devrait au moins porter :

- le nom, l'adresse et le numéro d'identifiant unique (NIU) de l'entreprise, et le RCCM si vous le souhaitez ;
- chaque article, le total et le moyen de paiement ;
- la taxe facturée, quand vous en facturez.

## Paramétrer la taxe dans LoungeOS

LoungeOS calcule sur chaque vente les taxes que vous paramétrez et garde les données pour votre comptable.

1. **À l'installation**, l'étape Argent de l'assistant de configuration propose d'appliquer une taxe sur les ventes : elle s'ajoute à chaque vente au taux choisi. Laissez-la désactivée si vous ne facturez pas la TVA.
2. **Ensuite**, ouvrez les **Paramètres de l'entreprise**, onglet **Financier**, pour régler la devise et la taxe. Vous pouvez créer plusieurs taux (par exemple TVA à 19,25 %) et choisir celui appliqué par défaut à la caisse. Voir [paiements et reçus](/fr/aide/paiements-et-recus/).
3. **Les prix :** comme la taxe s'ajoute à chaque vente, saisissez vos prix HT si vous voulez une taxe en sus. Si vos prix affichés sont déjà TTC, saisissez les prix de façon à retomber sur le prix affiché, et faites une vente test pour vérifier l'arrondi.
4. **Les reçus :** dans l'onglet **Reçu**, ajoutez des lignes comme votre NIU ou votre RCCM ; l'aperçu se met à jour pendant la saisie. Le numéro fiscal peut aussi être saisi dans l'assistant de configuration.
5. **La comptabilité (Business et Pro) :** chaque vente payée passe une écriture équilibrée, la taxe allant à un compte de taxes dues, pour que votre [comptabilité](/fr/aide/comptabilite/) montre ce que vous avez collecté.
6. **Les rapports :** remettez à votre comptable les rapports de ventes et les états financiers mensuels en PDF ou CSV.

[[figure:loungeos-help-fr-config-receipt|Les réglages du reçu dans LoungeOS avec l'en-tête, les lignes supplémentaires, le pied de page et l'aperçu|Ajoutez votre NIU ou votre RCCM en ligne supplémentaire sur chaque reçu.]]

[[cta]]

## Ce que LoungeOS ne fait pas

- Il **ne fait pas** les déclarations de TVA et ne paie pas l'impôt.
- Il **ne se connecte pas** au système de facturation électronique de l'administration fiscale ni aux dispositifs fiscaux.
- Il **ne choisit pas** votre régime d'imposition : c'est l'affaire de votre centre des impôts et de votre comptable.

Ce qu'il fait, c'est enregistrer chaque vente, chaque remboursement et chaque moyen de paiement, avec la taxe paramétrée, pour que les chiffres du mois soient prêts et concordent avec l'argent et le mobile money reçus. Voir aussi [logiciel de comptabilité pour PME au Cameroun](/fr/blog/logiciel-comptabilite-pme-cameroun/) et [logiciel de gestion d'entreprise](/fr/blog/logiciel-gestion-entreprise-cameroun/).

## La routine mensuelle avec le comptable

1. Clôturez chaque journée à la caisse et vérifiez les totaux espèces et MoMo. Notre guide de la [clôture de caisse journalière](/fr/blog/cloture-de-caisse-journaliere/) détaille la méthode.
2. En fin de mois, exportez le rapport des ventes et le compte de résultat.
3. Ajoutez vos factures d'achat pour la TVA déductible.
4. Le comptable prépare la déclaration. La fiche de la DGI indique un dépôt avant le 15 du mois suivant.

## Questions fréquentes

### Quel est le taux de TVA au Cameroun en 2026 ?

Le taux général est de 19,25 % : 17,5 % de TVA plus 10 % de centimes additionnels communaux sur cette TVA. Les exportations sont au taux zéro, et la loi de finances 2026 a ajouté un taux réduit de 10 % pour certaines opérations de logement social. Vérifiez les changements sur impots.cm.

### Pourquoi la TVA est-elle de 19,25 % et pas de 17,5 % ?

Parce que les communes perçoivent des centimes additionnels égaux à 10 % de la TVA. 17,5 % x 1,10 = 19,25 %, et c'est ce taux qui s'applique au prix HT.

### Comment calculer le HT à partir d'un prix TTC ?

Divisez le prix TTC par 1,1925 pour obtenir le HT ; la différence est la taxe. Pour 5 000 FCFA TTC, le HT est d'environ 4 193 FCFA et la taxe d'environ 807 FCFA.

### Une petite boutique doit-elle facturer la TVA au Cameroun ?

Selon l'administration fiscale, la TVA est facturée par les entreprises du régime du réel dont le chiffre d'affaires atteint 50 millions de FCFA. Les plus petites ne la facturent en général pas, mais confirmez votre régime auprès de votre centre des impôts.

### LoungeOS peut-il ajouter la TVA de 19,25 % à mes ventes ?

Oui. Activez la taxe sur les ventes et indiquez le taux : LoungeOS l'ajoute à chaque vente et l'enregistre en comptabilité. Vous pouvez garder plusieurs taux et choisir celui par défaut. Faites une vente test pour voir comment elle apparaît sur votre reçu.

### LoungeOS fait-il ma déclaration de TVA ?

Non. Il enregistre les ventes, la taxe et les paiements et fournit les rapports et états financiers à votre comptable. La déclaration et le paiement restent votre affaire ou celle de votre comptable.
