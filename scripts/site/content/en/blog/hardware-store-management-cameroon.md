---
url: /blog/hardware-store-management-cameroon/
type: blog
title: "Hardware Store Management Software in Cameroon (Quincaillerie)"
description: "Run a quincaillerie in Cameroon with software: thousands of items, cement bags and rods, builders on credit, wholesale and retail sales, stock counts and MoMo."
h1: "Hardware store management in Cameroon: stock, credit and cash for a quincaillerie"
category: "POS buying guides"
lead: "A quincaillerie in Douala or Yaoundé sells a single screw and a truckload of cement on the same morning, often to a builder who pays at the end of the job. Here is how to keep thousands of items, contractor credit and the cash box under control."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-till-hardware
image_alt: "LoungeOS hardware store till with Tools, Building materials, Electrical, Plumbing and Paint categories"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Hardware store software in Cameroon"
card_title: "Hardware store management in Cameroon"
card_desc: "Cement, rods, screws and builder credit: how to run a quincaillerie with software."
about: ["Hardware store software", "Quincaillerie", "Cameroon", "Customer credit", "Inventory management"]
takeaways:
  - "A hardware store needs **one stock count per product with several selling units**: the screw and the box, the rod and the bundle, the tile and the carton, cable **by the metre**."
  - "Builders and contractors on credit need **customer tabs with part payments**, so the notebook never disagrees with what they say they owe."
  - "**LoungeOS** gives a quincaillerie barcode or name search, packs, tabs, supplier deliveries, manager PINs and branches, from **6,000 FCFA a month**, and sells **without internet** on Windows and Mac."
  - "LoungeOS does **not make formal quotes or delivery notes** and has **no automatic trade price list**; a manager changes a price with their PIN."
related:
  - /hardware-store-pos/
  - /blog/hardware-store-pos-software/
  - /blog/wholesale-distributor-software-cameroon/
---

Hardware store management software in Cameroon has to do three jobs: count thousands of items sold in different units (a bag of cement, a 12 mm rod, a box of screws, a metre of cable), follow builders and contractors who buy on credit and pay in parts, and stop sellers from guessing prices when the owner is away. A barcode till with packs, customer tabs and manager approval covers all three.

Disclosure: we make LoungeOS, a point of sale and management app built in Cameroon. We include other options, with what they do well.

## What makes a quincaillerie hard to run

Walk into any quincaillerie at Mboppi, Akwa, Mokolo or Mvog-Mbi and you see the problem: thousands of references on shelves, in drawers and in the yard.

- **Many small items, few barcodes.** Screws, bolts, fittings, sockets and brushes often come without a label.
- **Several units for one product.** Cement by the bag, rods by the bar and the bundle, tiles by the piece and the carton, wire and pipe by the metre.
- **Credit for builders.** A contractor sends a worker for materials three times a week and settles at the end of the job, or in parts when the client pays him.
- **Two kinds of customer.** A homeowner buying one tap, and a contractor buying fifty bags at a negotiated price.
- **Prices in the owner's head.** When the owner travels, the seller guesses and the margin leaves.
- **Stock in the yard.** Cement, sand and rods are heavy, bulky and easy to lose a few units at a time.

[[figure:photo-hardware|A tradesman in a hard hat working with tools on an electrical panel|Photo: <a href="https://unsplash.com/@emmages" rel="noopener">Emmanuel Ikwuegbu</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## What the software must do

### Find any item in seconds

Scan a label when there is one. When there isn't, search by name or browse by category (Building materials, Plumbing, Electrical, Paint, Tools, Fasteners). You can also print your own barcodes for fast movers and attach them to the products.

### Sell one product in several units

The key feature for a quincaillerie is **units and packs from one stock count**. In LoungeOS you create the product once and add its packs, each with its own name, unit count, price and barcode:

| Product | Sold as | Pack |
|---|---|---|
| Screws 4 x 40 | One screw | Box of 100 |
| Iron rod 12 mm | One bar | Bundle of 10 |
| Floor tile 40 x 40 | One tile | Carton of 6 |
| Cement 50 kg | One bag | Pallet of 40 |
| Electrical cable 2.5 mm² | By the metre, to the centimetre | n/a |

Selling a box of 100 takes 100 screws from the same count, so the box and the loose screws never disagree. Cable, pipe and rope can be sold by the metre (choose *m* or *cm* as the selling unit). A pack's own price is also a simple way to give a better rate to people who buy the bundle or the pallet.

### Credit for builders and contractors

At payment, the seller presses **Pay later** and picks the customer. The **Customer tabs** page shows what each contractor owes, since when, and every purchase and payment. When the builder brings money, you record a part payment by cash, MoMo, Orange Money or transfer and the balance updates. The dashboard shows the total owed and the oldest debt every day. See [customer tabs](/features/customer-tabs/).

### Stop the guessing on prices

Every item has a fixed price on the till. Sellers cannot change a price or cancel a sale without a manager's PIN, and each change is written in the activity log. When a contractor negotiates, the manager approves the price on that sale. More on this in [POS user permissions](/blog/pos-user-permissions-voids-discounts/).

### Deliveries from suppliers and stock you can trust

Record each supplier delivery with its reference, quantities and costs. Every sale comes off stock; breakages (a split cement bag, a cracked tile), returns and corrections are recorded with a name and a time. Low-stock alerts tell you to reorder before a builder asks for the item you just ran out of. See [inventory management](/features/inventory-management/).

### Stock counts without closing the shop

Count by category: one week plumbing, the next week electrical, then the yard. Compare the count with the system, record the adjustment and look at the movements and the activity log for the items that don't match.

[[figure:loungeos-help-customers|The LoungeOS customer tabs page with total owed, the oldest debt and customer balances|Customer tabs: what each contractor owes and since when.]]

## Delivering materials to sites

Many quincailleries deliver cement and rods to building sites. LoungeOS has no dispatch or delivery-note module. What works for shops we talk to:

1. Create a product such as *Delivery, Douala centre* with its price, and add it to the sale.
2. Put the sale on the contractor's tab if they pay later, or take the payment before loading.
3. Print the receipt (58 mm or 80 mm) or send it as a PDF with the driver.

The stock leaves at the sale, so your count is right even before the truck arrives.

## Your options compared

| | Notebook | Odoo with a local partner | Custom-built software | LoungeOS |
|---|---|---|---|---|
| Thousands of items, search and barcodes | No | Yes | Yes | Yes |
| Several units per product | By hand | Yes | If specified | Yes, packs and by the metre |
| Builder credit and part payments | Notebook | Yes | If built | Yes, customer tabs |
| Quotes and delivery notes | Paper | Yes | If built | No |
| Price lists by customer type | In the head | Yes | If built | No, manager PIN per sale |
| Works without internet | Yes | Mostly needs the server | Depends | Yes, Windows and Mac |
| Cost | Free | Licences plus integrator | Millions of FCFA | 6,000 to 30,000 FCFA a month |

Odoo is strong if you need formal quotations, price lists and a full ERP, and have a partner to set it up and maintain it. Agencies also build custom systems with quotes and credit limits, at a much higher cost. LoungeOS suits the counter-driven quincaillerie that wants fast sales, exact stock and clean credit at a low monthly price.

## What LoungeOS does for a hardware store

When you choose *Hardware store* in the setup wizard, LoungeOS suggests categories such as Tools, Building materials, Electrical, Plumbing, Paint and Fasteners. You get a barcode and search till, packs and selling by the metre, customer tabs, suppliers and deliveries, low-stock alerts, manager PINs and an activity log, daily reports by payment method, and expenses and accounting on Business and Pro. A second shop or depot is a branch with its own stock and team on Pro. Details on the [hardware store POS page](/hardware-store-pos/).

[[cta]]

## Setting up your quincaillerie

1. **Start with the top 200 items.** Cement, rods, roofing sheets, paint, plumbing basics. Import them from Excel with the CSV template.
2. **Add packs** for everything sold by the box, bundle or carton, and set cable and pipe to sell by the metre.
3. **Enter today's counts** for those items, then add the rest category by category.
4. **Create your contractors** as customers with their phone numbers, and move their current notebook balance onto their tab.
5. **Create payment methods**: Cash, MTN MoMo, Orange Money, Bank transfer, with references required for mobile money.
6. **Invite sellers** with their own PIN and keep price changes for the manager.
7. **Install the Windows or Mac app** on the counter computer so sales continue during cuts.

For more on the counter itself, see our [hardware store POS software guide](/blog/hardware-store-pos-software/). If you also sell by the truckload to other shops, read [wholesale software in Cameroon](/blog/wholesale-distributor-software-cameroon/).

## Frequently asked questions

### What is the best software for a hardware store in Cameroon?

If you need quotes, price lists and a full ERP, Odoo with a local partner is a solid choice. If you need a fast till, exact stock in several units, contractor credit and mobile money for a monthly fee in FCFA, LoungeOS covers that and works offline.

### Can I sell a single screw and a box of screws from the same stock?

Yes. Add a pack *Box of 100* to the product with its price and barcode. Selling the box takes 100 screws from the one stock count.

### Can I sell cable or pipe by the metre?

Yes. Choose *m* or *cm* as the selling unit and give the price per metre. The seller types the length, for example 12.5 m, and the price and stock follow.

### How do I manage builders who pay later?

Use Pay later at payment and pick the customer. Their tab shows every purchase and payment, and you record part payments as they come in. The dashboard shows the total owed every day.

### Can LoungeOS make quotes and invoices?

LoungeOS does not make formal quotes or delivery notes. Every sale gives a printed receipt or a PDF, which many contractors use for their own clients.

### Can I give contractors a different price?

There is no automatic price list per customer type. A manager can change the price on a sale with their PIN, and packs (bundle, pallet, carton) can carry a lower unit price.

### Does it work when the internet or power is cut?

Yes, on the Windows and Mac apps. Sales are saved on the computer and sync when the connection returns. A laptop as the till rides through power cuts on its battery.
