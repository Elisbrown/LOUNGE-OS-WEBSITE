---
url: /blog/grocery-mini-market-pos/
type: blog
title: "Grocery and Mini-Market POS: Barcodes, Weight and Expiry"
description: "How to choose a POS for a grocery or mini-market: barcode checkout, sales by weight, batches and expiry dates, packs, several cashiers and customer credit."
h1: "POS for grocery stores and mini-markets"
category: "POS buying guides"
lead: "A neighbourhood grocery sells hundreds of different products, some by the piece, some by the kilo, some by the carton, and many with an expiry date. Here is what a grocery POS must handle and how to set one up."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-till-supermarket
image_alt: "LoungeOS grocery till with Groceries, Beverages, Dairy and Bakery categories and products priced in FCFA"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Grocery and mini-market POS"
card_title: "POS for groceries and mini-markets"
card_desc: "Barcodes, sale by weight, expiry dates, packs, several cashiers and credit."
about: ["Grocery POS", "Mini-market", "Convenience store", "Expiry dates", "Barcode scanning"]
takeaways:
  - "A grocery POS must handle **barcodes, sales by weight, packs and expiry dates** in the same stock, or the counts drift every week."
  - "LoungeOS records **batches with expiry dates**, warns before products expire and **sells the oldest batch first**."
  - "**Units and packs**: sell a bottle or the carton, a sachet or the box, from one stock count with a price and barcode per pack."
  - "Several cashiers each have their own account and PIN, **customer tabs** replace the credit notebook, and the Windows and Mac tills **sell offline**."
related:
  - /supermarket-pos/
  - /blog/best-supermarket-pos-software/
  - /blog/supermarket-management-software-cameroon/
---

A grocery or mini-market POS must scan barcodes quickly, sell loose products by weight, sell the same product by the piece or by the pack, track batches and expiry dates, and give each cashier their own account so every franc can be traced. Add customer credit, supplier deliveries and mobile money with references, and you have what an *alimentation*, a convenience store or a small supermarket in Africa needs every day.

Disclosure: we make LoungeOS, a POS developed in Cameroon by Sigalix. Below is what to demand from any grocery POS, how LoungeOS handles each point, and what it does not do.

## What makes a grocery different from other shops

- **Many products, low margins.** Rice, oil, sugar, milk, soap, sardines, soft drinks: hundreds of lines, each earning a little. A few missing cartons a month wipe out the profit of a whole category.
- **Different ways of selling the same product.** A tin of milk alone or the carton of 24; a bottle of water or the pack of 6; rice by the kilo or by the 25 kg bag.
- **Expiry dates.** Yoghurt, milk, biscuits, juice and baby food expire. Expired stock is pure loss, and selling it damages your reputation.
- **Credit customers.** Neighbours and regular families often buy on credit and settle at the end of the month.
- **Several cashiers.** Even a mini-market often has two people at the till on a busy evening.

[[figure:photo-grocery|A shopper browsing the shelves of a small grocery store|Photo: <a href="https://unsplash.com/@nixiesh" rel="noopener">Galih Jelih</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Checklist: grocery POS features

| Feature | Why you need it | LoungeOS |
|---|---|---|
| Barcode checkout | Speed and no price errors | Yes, any USB or Bluetooth scanner |
| Sale by weight | Rice, beans, meat, fish, fruit by the kilo | Yes, kg, g, l and other units, or scan the scale's label |
| Units and packs | Bottle or carton from one stock | Yes, each pack with its price and barcode |
| Batches and expiry dates | Sell oldest first, write off expired | Yes |
| Several cashiers | Every sale traced to a person | Yes, accounts and PINs |
| Supplier deliveries | Receive a whole delivery at once | Yes, bulk stock in |
| Customer credit | Replace the notebook | Yes, customer tabs |
| Mobile money with references | Catch fake confirmations | Yes, recorded, not processed |
| Automatic promotions | "Buy 2 get 1" without manager action | No |
| Shelf label printing | Price tags from the system | No |
| Works offline | Sell during cuts | Yes, on Windows and Mac |

## Fast checkout with barcodes

Plug any USB or Bluetooth scanner that types like a keyboard into the till and scan. Each barcode belongs to one product or one pack, so a code cannot be given twice by mistake. Products without a barcode are found by name, by category or by photo. Cash shows the change due, and one sale can be split between two payment methods. The [supermarket POS](/supermarket-pos/) page shows the full checkout.

## Selling by weight

Choose *kg*, *g*, *l* or *m* as the way a product is sold and give the price for one unit. At the till the cashier types the weight, for example 1.250 kg of rice, and the price is calculated. If your scale prints barcode labels, scan the label and the weight or price is read from it. Stock goes down by the exact quantity sold. LoungeOS reads the labels your scale prints but does not connect to the scale itself.

## Units and packs: the bottle and the carton

Create the product once, for example "Mineral water 1.5 l", and turn on **Units and packs** to add "Pack of 6" with its own price and barcode. The till asks *one piece or a pack*, or you scan the pack's barcode. Selling a pack takes six from the product's one stock count, so the bottle and the pack never disagree. The same works for a carton of milk tins, a box of soap or a crate of soft drinks.

## Batches and expiry dates

Turn on expiry dates in Settings. When a delivery arrives, enter the **batch number** and **expiry date**. The **Expiry dates** page lists what has expired and what expires soon, the dashboard warns you, and sales take from the **oldest batch first**. An expired batch is written off in one tap and counted as a loss, so your profit figures stay honest. More in [inventory management](/features/inventory-management/).

[[figure:loungeos-till-supermarket|LoungeOS grocery till with product photos and categories|The grocery till: scan, search or tap a photo.]]

## Supplier deliveries and low-stock alerts

For a whole delivery, open **Receive stock**, tick the items, type each quantity and cost and the supplier's delivery note number, and process the movement in one go. **Low-stock alerts** show on the dashboard and as phone notifications to the stock manager, so you reorder rice and oil before the shelf is empty. Products that run out are greyed out at the till. Keep each supplier's contact and the products you buy from them in the suppliers list.

## Several cashiers and cash control

Each cashier signs in with their own account and switches on a shared till with a quick PIN. Cancels, refunds and price changes need a manager. The daily report shows the takings by payment method, so at closing you know how much should be in the cash drawer and in each mobile money wallet. Shifts and cash control come with the Business and Pro plans. See [loss prevention](/features/loss-prevention/) and our guide to [end-of-day cash closing](/blog/end-of-day-cash-closing/).

[[cta]]

## Credit customers without the notebook

At payment, press **Pay later** and pick the customer by name or phone. The sale counts today, and the [customer tabs](/features/customer-tabs/) page shows each family's balance and who has owed the longest. When they pay, in full or in part, record it in cash or mobile money.

## Mobile money

Create the wallets you accept (MTN Mobile Money, Orange Money, Wave, M-Pesa or others) as payment methods that can require the transaction reference. LoungeOS records the payment against the sale; the money goes straight to your own wallet and LoungeOS does not process it. See [mobile money POS](/features/mobile-money-pos/).

## Power and internet cuts

The Windows and Mac apps keep the checkout running with no internet: scanning, payments, receipts, stock and tabs continue and sync when the connection is back. A laptop also rides out short power cuts on its battery; put a desktop till on a UPS. See [offline POS](/features/offline-pos/).

## What LoungeOS does not do

LoungeOS does not run automatic promotions such as "buy 2, get 1 free", and it does not print shelf labels. It does not connect directly to scales or to fiscal devices. If one of these is essential on day one, [contact us](/contact/) before you choose.

## Other options, fairly

- **Odoo** has a grocery setup inside a full ERP and suits larger chains with an integrator to configure it.
- **Loyverse** is a free start for a small shop with stable internet; see our [Loyverse comparison](/blog/loungeos-vs-loyverse/).
- **Card-first systems** such as Square or Toast are built around their own card payments and are not offered in most of Central and West Africa.

## What it costs

| Plan | Price per month | Typical grocery |
|---|---|---|
| Starter | 6,000 FCFA (US$10) | One till, 2 users, 2 devices |
| Business | 15,000 FCFA (US$25) | Up to 5 tills or devices, expenses, accounting, shifts and cash control |
| Pro | 30,000 FCFA (US$50) | Several shops, 10+ devices, all-branches overview |

Every plan starts with a 14-day free trial with Business features. See [pricing](/pricing/). For a bigger store, read our guide to [supermarket management software in Cameroon](/blog/supermarket-management-software-cameroon/).

## Setting up your grocery in five steps

1. Create your account and choose *Supermarket or grocery* in the setup wizard.
2. Set your currency, tax and payment methods.
3. Import your product list from a spreadsheet using the CSV template.
4. Add packs and weight units where needed, turn on expiry dates, and scan the barcodes.
5. Do an opening stock count, invite your cashiers, give each a PIN and make test sales.

## Frequently asked questions

### What is the best POS for a mini-market in Africa?

One that scans barcodes, sells by weight and by pack from one stock, tracks expiry dates, gives each cashier an account and keeps selling during cuts. LoungeOS does all of this from 6,000 FCFA a month in Cameroon, with a 14-day free trial.

### Can I sell rice and sugar by the kilo?

Yes. Set the product to be sold by kg, give the price per kilo and type the weight at the till. Stock goes down by the exact weight sold.

### Does LoungeOS track expiry dates?

Yes. Enter the batch and expiry date at each delivery. LoungeOS lists what expires soon, sells the oldest batch first and lets you write off expired stock as a loss.

### Can two cashiers work at the same time?

Yes. Starter covers 2 devices, Business 5 and Pro 10 or more. Every till sells into the same stock and the same reports, and each cashier has their own account.

### Can my regular customers buy on credit?

Yes. Use Pay later and choose the customer. Balances and the oldest debts are on the Customer tabs page, and part payments reduce the balance.

### Which barcode scanner should I buy?

Any USB or Bluetooth scanner that types the code like a keyboard, which is most scanners sold for shops. Plug it in, open the till and scan.
