---
url: /blog/snack-bar-and-beer-parlour-pos/
type: blog
title: "POS for Snack Bars, Beer Parlours and Off-Licences"
description: "A POS for snack-bars, beer parlours, cabarets and off-licences in Cameroon: bottles and crates, waiter tabs, free drinks control, theft at night, offline."
h1: "POS for snack-bars, beer parlours and off-licences"
category: "Africa"
lead: "In Cameroon a snack-bar is not a fast-food: it is the neighbourhood drinking spot, with crates of 65 cl bottles, waiters running between tables and a cash box that rarely balances. This guide is about controlling that business."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-stock-items
image_alt: "LoungeOS stock items list with beer bottles, stock levels and costs"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Snack-bar and beer parlour POS"
card_title: "POS for snack-bars and beer parlours"
card_desc: "Bottles and crates, waiter tabs, free drinks control, night-shift theft, offline."
about: ["Bar POS", "Snack-bar", "Beer parlour", "Off-licence", "Cameroon"]
takeaways:
  - "A drinking spot loses money on **bottles that leave without a sale**: free rounds, breakages that were never recorded, drinks deleted after cash was paid."
  - "LoungeOS sells **a bottle or a whole crate** from one stock count, sends drinks to a **bar screen**, and requires a **manager for cancels and removed items**."
  - "**Waiter orders by table**, **customer tabs** for regulars and **MoMo and Orange Money with references** replace the credit notebook and the fake confirmation."
  - "The Windows and Mac till **keeps selling without internet**, and waiters' phones keep ordering over the bar's own Wi-Fi."
related:
  - /bar-pos/
  - /blog/bar-inventory-shrinkage-pour-cost/
  - /blog/bar-management-software-cameroon/
---

A POS for a snack-bar, beer parlour or off-licence has to do one thing above all: make sure every bottle that leaves the crate is either paid for, put on a known customer's tab, or recorded as broken or offered by a named person. Around that, it must be fast for waiters, record MTN MoMo and Orange Money with their references, and keep selling when ENEO cuts the power and the internet goes with it.

Disclosure: we make LoungeOS, a POS developed in Cameroon by Sigalix. This guide explains the problems we see in drinking spots and how a POS solves them, including what LoungeOS does not do.

*A note on words:* in Cameroon a **snack** or **snack-bar** is a bar that sells mostly beer and soft drinks, sometimes with grilled fish or soya. A **cabaret** is a bigger drinking spot, often with music. In Côte d'Ivoire the same place is a **maquis**. An **off-licence** sells drinks to take away. If you run a fast-food snack, read our guide to [POS for cafés and fast food](/blog/best-pos-for-cafes-fast-food/) instead.

## Where a drinking spot loses money

| Leak | What happens | What stops it |
|---|---|---|
| Free drinks | A waiter serves friends or "the boss's guest" without a record | Every drink on an order; offers recorded as stock out with a name |
| Deleted drinks | A drink is removed from the bill after the customer paid cash | Removing items from a sent order needs a manager |
| "He left without paying" | The bill is cancelled, the money is in a pocket | Cancels need a reason, a manager, and go in the log |
| Broken bottles | A crate comes in, some bottles are "broken" but never shown | Breakage recorded as damage with quantity and name |
| Fake MoMo | An old or fake confirmation message is shown | The transaction reference is typed and checked at closing |
| Night shift | The owner leaves at 10 p.m.; the cash box is short at 2 a.m. | One account per person, activity log, cash counted per shift |
| Credit notebook | Regulars drink now and pay at the end of the month | Customer tabs with balances and dates |

[[figure:photo-beerbar|Friends cheering with beers at an outdoor bar|Photo: <a href="https://unsplash.com/@chriscreations__" rel="noopener">Christian Agbede</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Bottles, crates and packs

Beer in Cameroon is delivered by the **crate** (usually 12 large bottles) and sold by the **bottle**. Some customers and off-licence buyers take a whole crate. In LoungeOS, create the beer once, for example "Lager 65 cl", and turn on **Units and packs** to add a pack called "Crate of 12" with its own price and barcode. The till asks *one bottle or a crate*, and selling a crate takes 12 bottles from the same stock count. The count never disagrees between the bottle and the crate.

When the depot delivers 10 crates, record a **stock in** of 120 bottles at the unit cost, with the delivery note number as the reference. Breakages are a **stock out: damage** with the quantity and a note. Each movement keeps the name and the time.

**Empties and deposits:** LoungeOS does not manage bottle deposits (the *consigne* you pay the depot) as a separate account. Some owners count empty crates as a simple stock item; the deposit money itself is handled as you do today, or as an expense on the Business plan.

[[figure:loungeos-stock-items|LoungeOS stock items with beer bottles, SKU, stock level and cost|Every bottle has a count, a cost and a minimum level that triggers an alert.]]

## Waiters, tables and the bar screen

Most snack-bars run on waiters. In LoungeOS, each waiter takes the order on their phone (Android app or the web app over the bar's Wi-Fi) at the right table or zone. Drinks go straight to the **bar screen**, where the barman sees the table and notes such as "very cold" or "no glass". When the order is marked ready, the waiter hears an alert. See [table management](/features/table-management/) and the [bar POS](/bar-pos/) page.

The table keeps its open order until it pays, so a group that orders five rounds has one bill. When friends pay separately, split the bill by item, by equal shares or by amount.

### Regulars on credit

The regular who drinks all month and pays on the 30th is a fact of life. Press **Pay later** and choose the customer: the sale counts tonight, and the [customer tabs](/features/customer-tabs/) page shows everyone's balance and who has owed the longest. Part payments in cash or MoMo reduce the balance. Only cashiers and managers take tab payments, and every tab sale is linked to the waiter who made it. Our guide to [customer credit tabs](/blog/customer-credit-tabs-restaurant-bar/) explains how to keep credit under control.

## Controlling free drinks and night-shift theft

1. **Every drink on an order.** If it is not on an order, it shows up as a stock gap at the next count.
2. **Offers recorded.** When the owner offers a round, record it as a stock out with the reason "offered" and the name. Promotions use **discount rules** you configured; staff cannot invent their own.
3. **Manager approval.** Cancelling a bill or removing a drink from a sent order needs a manager or a manager's PIN, and cancels need a reason.
4. **One account per person.** Each waiter and barman signs in with their own account or switches with a PIN on a shared till.
5. **Activity log.** Search by name and time: logins after closing, cancels at 1 a.m., price changes. See [loss prevention](/features/loss-prevention/).
6. **Shifts and cash control** (Business and Pro plans) to count the cash at the end of each shift against what the till says.
7. **Weekly stock comparison.** Deliveries minus sales minus recorded losses should equal what is in the store room. Our guide to [bar shrinkage and pour cost](/blog/bar-inventory-shrinkage-pour-cost/) explains the routine.

[[cta]]

## Mobile money at the bar

Create **MTN Mobile Money** and **Orange Money** as separate payment methods, plus cash and any others you accept. Each can require the transaction reference from the SMS. One bill can be paid with two methods, for example part cash and part MoMo. At closing, the report shows how much should be in the cash box and in each wallet; compare the references with your wallet history. LoungeOS records payments; it does not process them. More in [mobile money POS](/features/mobile-money-pos/).

## When ENEO cuts the power

A laptop till with the Windows or Mac app keeps selling with **no internet**: orders, bar screen, payments, receipts, tabs and stock all continue, and everything syncs when the connection is back. Put the laptop and the Wi-Fi router on a small UPS, and waiters' phones keep sending orders to the till over the local Wi-Fi. See [offline POS](/features/offline-pos/) and our guide to a [POS that works without internet](/blog/pos-that-works-without-internet/).

## Off-licence and counter sales

An off-licence or a counter that sells to take away does not need tables. Use a *Counter* table, scan the bottle's barcode or tap its photo, and sell the bottle or the crate. Low-stock alerts warn you before Saturday so you order from the depot in time.

## What it costs

| Plan | Price per month | Typical spot |
|---|---|---|
| Starter | 6,000 FCFA (US$10) | Small snack: 2 users, 2 devices, stock, tabs, bar screen, daily reports |
| Business | 15,000 FCFA (US$25) | Cabaret with waiters: 5 users, 5 devices, shifts and cash control, expenses, accounting |
| Pro | 30,000 FCFA (US$50) | Several spots or a big venue: unlimited users, all-branches overview |

Every plan starts with a 14-day free trial with Business features, paid afterwards by MoMo, Orange Money or card. See [pricing](/pricing/). For a bigger venue, read our [bar management software guide for Cameroon](/blog/bar-management-software-cameroon/).

## Frequently asked questions

### What is the best POS for a snack-bar in Cameroon?

One that counts bottles and crates in the same stock, makes waiters' orders and cancels traceable, records MoMo and Orange Money with references and keeps selling during power and internet cuts. LoungeOS was built for exactly this in Cameroon, from 6,000 FCFA a month.

### Can I sell beer by the bottle and by the crate?

Yes. Create the beer once and add a pack "Crate of 12" with its own price and barcode. The till asks bottle or crate, and one stock count covers both.

### How do I stop waiters from serving free drinks?

Every drink must be on an order, and removing a drink from a sent order needs a manager. Drinks the owner offers are recorded as a stock out with a name. Any bottle that leaves without a record appears as a gap at the weekly count.

### Can regular customers drink on credit?

Yes. Choose Pay later and the customer's name. The Customer tabs page shows each balance and the oldest debts, and part payments reduce them.

### Does it work without internet at night?

Yes, on the Windows and Mac apps. Everything continues offline and syncs later. With the till and router on a UPS, waiters' phones keep ordering over the bar's Wi-Fi.

### Do I need special hardware?

No. A laptop, the waiters' Android phones, a Wi-Fi router and an optional 58 or 80 mm receipt printer are enough. A tablet behind the bar can show the bar screen.
