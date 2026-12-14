---
url: /blog/bakery-pos-software/
type: blog
title: "Bakery POS Software: Counter Sales, Waste and Cake Orders"
description: "What a bakery and pastry shop POS must do: fast counter sales, daily production and unsold bread, ingredient stock, cake orders with deposits and mobile money."
h1: "Bakery and pastry shop POS: a practical guide"
category: "Operations"
lead: "A bakery sells hundreds of small tickets before 9 a.m., throws away what is left at night and takes cake orders by phone in between. The right POS keeps the morning queue moving and shows you where the flour money goes."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-pos-menu-grid
image_alt: "LoungeOS till with a photo grid of products and categories for fast counter sales"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Bakery POS"
card_title: "POS for bakeries and pastry shops"
card_desc: "Fast counter sales, unsold bread, ingredient stock and cake orders with deposits."
about: ["Bakery POS", "Pastry shop", "Counter service", "Waste tracking", "Mobile money"]
takeaways:
  - "A bakery POS must handle **fast counter sales with photo tiles**, **daily production and unsold items**, and **cake orders with a deposit**."
  - "In LoungeOS, bread and pastries can be **stock items sold on the till**: record the morning bake as stock in and **log the unsold as waste**, so losses show up in your reports."
  - "Ingredients such as flour, sugar and butter are tracked as stock with **low-stock alerts**; LoungeOS does **not** deduct each ingredient by recipe, so you record usage or count weekly."
  - "**Cake deposits**: part paid now in cash or mobile money, the rest on the customer's tab, with the cake details in the order note."
related:
  - /cafe-pos/
  - /blog/best-pos-for-cafes-fast-food/
  - /blog/food-cost-percentage-formula/
---

A bakery POS has three jobs: ring up a queue of small sales in seconds, show you every day how much you baked, sold and threw away, and keep track of special orders such as birthday cakes with their deposits. If it also records mobile money with references and keeps working when the internet drops, it covers what most bakeries and pastry shops in Africa need.

Disclosure: we make LoungeOS, a POS developed in Cameroon by Sigalix. Below we explain what matters in any bakery POS, then how LoungeOS handles it, including what it does not do.

## What makes a bakery different

- **Volume at peak time.** Between 6 and 9 a.m. a bakery serves a long line of customers buying a baguette, two croissants or a sachet of beignets. Every second at the till counts.
- **Short shelf life.** Bread baked this morning is worth much less tomorrow. What is not sold becomes waste, staff meals or day-old discounts.
- **Production before sales.** The baker uses flour, sugar, butter, eggs, yeast and gas long before the first sale. Knowing whether that cost is under control is the owner's main question.
- **Special orders.** Wedding and birthday cakes are ordered days in advance, often with a deposit, a name to write on the cake and a pickup time.
- **Mixed shelves.** Many bakeries also resell yoghurt, juice, soft drinks and packaged biscuits, which have barcodes and expiry dates.

[[figure:photo-bakery|Bakers preparing pastries behind the counter of a busy bakery|Photo: <a href="https://unsplash.com/@rawkkim" rel="noopener">rawkkim</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Bakery POS features checklist

| Need | What to look for | LoungeOS |
|---|---|---|
| Fast counter sales | Photo tiles, search, cash with change shown | Yes |
| Daily production and waste | A way to record the bake and the unsold items | Yes, with stock in and waste movements |
| Ingredient stock | Units such as kg or bags, costs, low-stock alerts | Yes |
| Automatic deduction of ingredients by recipe | Recipe or bill of materials | No |
| Cake orders with deposits | Part payment now, balance later, notes | Yes, with customer tabs and order notes |
| Packs | A box of 6 pastries priced as a pack | Yes, units and packs |
| Sold by weight | Biscuits or sweets by the kilo | Yes, kg, g and other units |
| Expiry dates for resold goods | Batches with dates, oldest sold first | Yes |
| Mobile money | Separate methods with references | Yes, recorded, not processed |
| Works offline | Till keeps selling without internet | Yes, on Windows and Mac |

## Fast sales at the counter

In the setup wizard, choose the café, snack or fast-food business type: it is built for counter service. Create a *Counter* table (or several, used as queue numbers) and sell from the **photo grid**. A new cashier finds "Pain au chocolat" by its picture without learning codes. Variations handle sizes, for example a small or large loaf, or a slice and a whole cake, each with its own price. Cash payments show the change due. See the [café and fast-food POS](/cafe-pos/) page for the full counter setup.

**Packs** help too: a "Box of 6 croissants" can be a pack of the croissant product with its own price and barcode, and it takes six from the count. Products sold **by weight**, such as dry biscuits or sweets by the kilo, can be set to kg or g, and the cashier types the weight.

## Daily production and unsold items

This is where most bakeries lose money without seeing it. A simple routine in LoungeOS:

1. **Set up bread and pastries as stock items sold on the till**, each with a selling price and an estimated cost per unit.
2. **Each morning, record the bake as a stock in**, for example 300 baguettes and 120 croissants, with "Production 14 Dec" as the reference.
3. **Sell normally.** Each sale takes one off the count, and an item that runs out is greyed out so nobody sells what is gone.
4. **At closing, record what is left as waste** (or as day-old stock if you sell it the next morning at a lower price). Every waste movement keeps the quantity, the reason, the name of the person and the time.
5. **Once a week, compare** production, sales and waste per product. If 15% of your croissants go in the bin every Tuesday, bake fewer on Tuesdays.

On the Business and Pro plans, stock losses flow into the [accounting module](/features/restaurant-accounting/) as expenses, so your profit and loss statement shows real waste, not just sales.

[[figure:loungeos-stock-movement-history|LoungeOS stock movement history with stock in, sales and waste over time|Every bake, sale and loss is a movement with a name and a time.]]

## Ingredient stock: flour, sugar, butter and gas

Create each ingredient as a stock item with its unit (bag of 50 kg, kg, litre, tray of 30 eggs, gas bottle), its cost, its supplier and a **minimum level**. When flour falls under the minimum, the dashboard and the phone app warn the manager, so you order before Saturday's big bake. Deliveries are recorded with the supplier's delivery note.

Be clear about one limit: **LoungeOS does not deduct each ingredient automatically by recipe.** You record ingredient usage as stock out (for example, two bags of flour used today) or count the store room once a week and record the difference. That weekly count is enough to calculate your real ingredient cost with the method in our guide to [food cost percentage](/blog/food-cost-percentage-formula/).

## Cake and special orders with deposits

1. Ring up the cake on the customer's order and add a **note** to the item with the details: "Name: Marie, chocolate, pickup Saturday 3 p.m.". Notes print on the ticket and show on the [kitchen screen](/features/kitchen-display-system/) if your production area uses one.
2. At payment, press **Two methods**: the deposit in cash or mobile money, and the balance with **Pay later** on the customer's tab.
3. On pickup day, find the customer on the [customer tabs](/features/customer-tabs/) page and take the balance.

The sale counts on the day of the order, the deposit counts as money taken, and you always know which customers still owe a balance. LoungeOS has no separate pre-order calendar, so keep the pickup date in the note and check open tabs each morning.

[[cta]]

## Mobile money and cash control

Create a payment method for each wallet you accept: MTN Mobile Money, Orange Money, Wave, M-Pesa or others, plus cash and card on your bank's terminal. Each can require the **transaction reference** from the customer's message. At closing, compare the references with each wallet's history; a sale with no matching payment stands out. LoungeOS records payments; it does not process them. See [mobile money POS](/features/mobile-money-pos/) and our guide to [end-of-day cash closing](/blog/end-of-day-cash-closing/).

Each cashier has their own account and switches on a shared till with a PIN. Cancels need a reason and a manager, and everything goes in the [activity log](/features/loss-prevention/).

## Resold goods with expiry dates

For yoghurt, juice and packaged goods, turn on expiry dates in Settings and enter the batch and date when you receive them. The Expiry dates page lists what expires soon, sales take the oldest batch first, and an expired batch is written off as a loss in one tap.

## Several outlets

A bakery with a central production site and two shops can run each shop as a branch with its own stock and team. The Pro plan shows all branches' sales side by side. See [multi-branch](/features/multi-branch/).

## Hardware and price

A laptop or desktop with the Windows or Mac app at the counter (it keeps selling without internet and rides out short power cuts on battery), an 80 mm thermal printer, and optionally a barcode scanner for resold goods. A phone with the Android app lets the owner follow sales from home.

| Plan | Price per month | For |
|---|---|---|
| Starter | 6,000 FCFA (US$10) | One counter: 2 users, 2 devices, stock, customer tabs, daily reports |
| Business | 15,000 FCFA (US$25) | 5 users, 5 devices, adds expenses, accounting, shifts and cash control |
| Pro | 30,000 FCFA (US$50) | Several shops, unlimited users, all-branches overview |

Every plan starts with a 14-day free trial with Business features. See [pricing](/pricing/).

## How other options compare

Toast, Square and Lightspeed publish detailed bakery guides and features for North America and Europe, but they are built around their own card processing and are not offered in most of Central and West Africa. French bakery cash registers are designed for NF525 certification, which is a French requirement. Local developers in West Africa offer custom bakery software, often with a large upfront cost. If automatic recipe deduction is essential for you on day one, ask each vendor to demonstrate it before you choose.

## Frequently asked questions

### What is the best POS for a small bakery?

One that is fast at the counter, records the daily bake and the unsold items, tracks ingredients with alerts and handles deposits on cake orders. LoungeOS does this on one laptop for 6,000 FCFA a month in Cameroon, and keeps selling offline.

### How do I track unsold bread at the end of the day?

Record the morning bake as a stock in and sell normally. At closing, record the remaining quantity as waste with a reason. Weekly, compare production, sales and waste per product to adjust tomorrow's bake.

### Does LoungeOS calculate ingredients used from recipes?

No. Ingredients are stock items with units, costs and alerts, and you record their usage as stock out or by a weekly count. That still gives you your real ingredient cost over the period.

### How do I take a deposit on a birthday cake?

Ring up the cake with a note for the details, then pay with two methods: the deposit now in cash or mobile money, and the balance with Pay later on the customer's tab. Take the balance on pickup day.

### Can I sell biscuits by weight and pastries by the box?

Yes. Set a product to be sold by kg or g and the cashier types the weight. A box of six is a pack of the pastry product with its own price and barcode.

### Will the till work during a power or internet cut?

Yes, with the Windows or Mac app. Sales, stock and tabs continue without internet and sync when the connection returns. A laptop's battery covers short power cuts.
