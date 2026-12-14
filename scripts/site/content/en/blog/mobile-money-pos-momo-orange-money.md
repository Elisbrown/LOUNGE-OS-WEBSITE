---
url: /blog/mobile-money-pos-momo-orange-money/
type: blog
title: "Mobile Money POS: Record MTN MoMo and Orange Money Sales"
description: "How a POS records MTN MoMo and Orange Money in shops, bars, pharmacies and depots: references, split payments, closing checks and stopping fake screenshots."
h1: "Mobile money POS: recording MTN MoMo and Orange Money properly in any business"
category: "Operations"
lead: "In Cameroon and across Africa, a large share of sales is paid by phone. A POS that treats MoMo and Orange Money as separate payment methods, with a reference on every sale, is what turns those payments from a daily argument into a five-minute check."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-pos-payment-momo
image_alt: "The LoungeOS payment screen with MTN Mobile Money selected and a field for the transaction reference"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Mobile money POS"
card_title: "Mobile money POS: MoMo and Orange Money"
card_desc: "Separate methods, references, split payments and a closing check against the wallet."
about: ["Mobile money", "MTN MoMo", "Orange Money", "POS software", "Cash reconciliation"]
takeaways:
  - "A mobile money POS **records** each MoMo or Orange Money payment as its own method, with the **transaction reference**, the cashier and the time."
  - "At closing, compare the POS total for each wallet with the **merchant wallet history**, reference by reference. Unmatched references are where losses hide."
  - "Never accept a **screenshot or a forwarded SMS** as proof. Only the confirmation on the business's own merchant line counts."
  - "**LoungeOS** lets each business create its own methods (MTN MoMo, Orange Money, Wave, M-Pesa and others), split one sale across two methods and take tab payments by mobile money. It records payments; it does not move the money."
related:
  - /features/mobile-money-pos/
  - /blog/accept-mobile-money-in-your-restaurant/
  - /blog/end-of-day-cash-closing/
---

A mobile money POS is point of sale software that records MTN MoMo, Orange Money and other wallet payments as separate payment methods, each with its transaction reference, next to cash and card. That way the end-of-day report says exactly how much should be in the drawer and how much in each wallet, and any payment without a matching reference in the operator's history stands out. It works the same for a boutique, a bar, a pharmacy or a drinks depot.

We already wrote a step-by-step guide for restaurants: [how to accept mobile money in your restaurant](/blog/accept-mobile-money-in-your-restaurant/). This article is for every other kind of business that sells over a counter, and goes further on the closing check and on fraud.

Disclosure: we make LoungeOS, a POS made in Cameroon. We say below what it does and what it does not do, and what other options do well.

## Why mobile money needs its own place in the till

In a shop that writes "MoMo" in a notebook, three things go wrong:

1. **Cash and mobile money get mixed.** At night, the drawer is short and the seller says "that customer paid by MoMo". Nobody can prove it either way.
2. **One wallet hides another.** MTN MoMo and Orange Money land on different numbers or merchant accounts. If both are written as "mobile money", you cannot check either one.
3. **Fake proof slips through.** A customer shows a screenshot or forwards an old SMS, the seller hands over the goods, and the money never arrives.

A POS fixes the first two by design, and gives you the evidence to stop the third.

[[figure:photo-g7|A smiling fruit seller holding her mobile phone at her stall|Photo: <a href="https://unsplash.com/@mkumbwajr" rel="noopener">Ali Mkumbwa</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## What a good mobile money POS records

| What is recorded | Why it matters |
|---|---|
| Separate method per wallet (MTN MoMo, Orange Money, Wave, M-Pesa...) | Each total can be checked against its own wallet |
| Transaction reference typed at payment | Each sale can be matched to one line in the operator history |
| Cashier, time and sale number | You know who accepted the payment and when |
| Split payment (part cash, part MoMo) | The drawer total stays right when customers mix |
| Payments on a customer tab | Credit paid back by MoMo reduces the right balance |
| Totals per method in the daily report | The closing check takes minutes, not an hour |

## How it works in different businesses

### Boutiques and supermarkets

Most customers pay small amounts, often by Orange Money or MoMo. The cashier scans the items, chooses the wallet at checkout, types the reference from the confirmation that arrives on the shop's merchant phone and prints the receipt. In LoungeOS, the [retail POS](/retail-pos/) and supermarket till work this way, with the cash drawer opening only for cash.

### Bars, snack bars and lounges

Groups often pay together: one person sends 15,000 FCFA by MoMo, another puts 10,000 FCFA in cash. A split payment records both on the same bill. The restaurant-specific routine is in our [restaurant mobile money guide](/blog/accept-mobile-money-in-your-restaurant/).

### Pharmacies

Payments are a mix of cash, mobile money and sometimes an insurer or a company account. Create one payment method for each, so the daily report shows how much came in each way. See [pharmacy POS](/pharmacy-pos/).

### Wholesalers and depots

Customers buy on credit and pay back in parts, often by mobile money from another town. Record each part payment on the customer's tab with the MoMo or Orange Money method and its reference. See [wholesale POS](/wholesale-pos/) and [customer tabs](/features/customer-tabs/).

## Setting it up in LoungeOS

1. **Create your methods.** The setup wizard asks which payment methods you accept and creates them. Add or rename them later in settings: for example *MTN MoMo*, *Orange Money*, *Cash*, *Card*, *Bank transfer*. In other countries add *Wave*, *M-Pesa*, *Airtel Money* or *Moov Money*.
2. **Ask for the reference.** Each method can ask the cashier for the transaction reference, so a mobile money sale cannot be closed without one.
3. **Charge the sale.** At checkout the cashier picks the method. For a group, split the payment: part cash, part MoMo.
4. **Print or share the receipt.** On a 58 mm or 80 mm thermal printer, or as a PDF.
5. **Read the day.** The daily sales report shows the takings per payment method, on the till, in the [web app](https://app.loungeos.app) or on the Android app.

The step-by-step screens are in the help centre: [payment methods, receipts and cash drawer](/help/payment-methods-and-receipts/) and [split a bill and pay with two methods](/help/split-move-notes-guests/).

[[figure:loungeos-help-pos-split|Splitting one bill between cash and mobile money in LoungeOS|One bill, two methods: cash and MTN MoMo.]]

## The closing check: matching the POS with the wallet

This is where the money is saved. Do it every day, at the same time, before the cashier leaves.

1. **Print or open the daily report** and note the total for each wallet, for example MTN MoMo 186,500 FCFA and Orange Money 94,000 FCFA.
2. **Open the merchant history** for the same business day on each wallet: the merchant app, the operator's web portal or the merchant phone's SMS.
3. **Match by reference.** Each reference in LoungeOS should appear once in the wallet history, with the same amount.
4. **Look at what does not match:**
   - A reference in the POS that is not in the wallet: fake proof, a typo, or a payment sent to the wrong number. Call the customer if you know them, and ask the cashier.
   - A payment in the wallet that is not in the POS: a sale that was not rung up, or a tab payment that was not recorded.
   - Same reference twice in the POS: the same proof used for two sales.
5. **Compare like with like.** If the operator shows amounts after fees, add the fees back before you compare. Withdrawals and transfers out of the wallet are not sales.
6. **Write down the result** and the gap, if any, in the closing note. More on the whole routine in [end-of-day cash closing](/blog/end-of-day-cash-closing/).

On the Business and Pro plans, shifts and cash control add one more layer: each cashier's shift is closed with what they counted.

## Stopping fake payment screenshots and SMS

Fake proof is the most common mobile money loss at the counter. The rules are simple and they work in every business:

- **Only one proof counts:** the confirmation on the business's own merchant line or app, seen by the cashier. Not a screenshot, not a forwarded message, not the customer's phone.
- **Check the sender.** A real operator SMS comes from the operator's official sender name, not from an ordinary phone number.
- **Check the balance or history** for large amounts before handing over the goods.
- **Never accept "I sent it, it will arrive".** Wait for the confirmation, or take cash.
- **Use a business number, not a staff member's personal number.** Payments to personal lines cannot be checked by the owner.
- **Type the reference every time.** A sale with a reference that is not in the wallet history at night points to one cashier and one moment.

LoungeOS adds staff control around this: each seller has their own account, cancellations and refunds need a manager, and every action is written in the activity log. See [loss prevention](/features/loss-prevention/).

[[cta]]

## What LoungeOS does not do

LoungeOS **records** payments; it does not move money. It does not send payment requests to MTN or Orange, does not connect to their APIs and does not process cards. The customer pays your merchant number or code, and the cashier enters the reference. The upside is that there is no LoungeOS commission on any sale, and a Windows or Mac till keeps recording sales when your internet is down. Mobile money itself depends on the operator's network, so record a wallet payment once the operator confirms it.

Some other systems take a different route. Odoo, for example, has third-party POS modules on its app store that connect to MTN MoMo Pay so that the payment request starts from the till. That suits businesses with an Odoo integrator and a merchant API account. For most shops and bars, a clean record with references and a daily check gives the same control with less setup.

## Prices and where it works

LoungeOS starts at 6,000 FCFA a month (US$10) on Starter, with 15,000 FCFA (US$25) for Business and 30,000 FCFA (US$50) for Pro, after a 14-day free trial with no payment up front. You can pay for it with MTN Mobile Money, Orange Money, card or PayPal. Payment methods are in every plan. Businesses in [Cameroon](/cameroon/) see prices in FCFA, and the same tool works across Africa with Wave, M-Pesa, Airtel Money or any wallet you create.

## Frequently asked questions

### Can a POS accept MTN MoMo and Orange Money automatically?

Some systems connect to operator APIs so the till sends the payment request. LoungeOS does not: the customer pays your merchant number and the cashier types the reference. For most counters, a recorded reference and a daily match against the wallet history is what stops losses.

### How do I reconcile mobile money at the end of the day?

Take the POS total for each wallet, open the merchant history for the same day, and match each reference and amount. Anything in the POS but not in the wallet, or in the wallet but not in the POS, is investigated before the cashier leaves.

### Can one customer pay with cash and MoMo on the same bill?

Yes. Use a split payment: for example 10,000 FCFA in cash and 15,000 FCFA by MoMo. Both are recorded on the same sale, and the drawer total only counts the cash part.

### How do I spot a fake Orange Money or MoMo payment?

Do not look at the customer's phone. Look at the business's own merchant line or app for the confirmation, check the sender name and the amount, and type the reference into the POS. If it is not there, the payment did not arrive.

### Does LoungeOS charge a fee on mobile money payments?

No. LoungeOS is a flat monthly subscription. Any fees are charged by your mobile money operator or bank.

### Can I record Wave, M-Pesa or Airtel Money too?

Yes. Create a payment method for any wallet your customers use, and it appears at checkout next to the others, with its own total in the daily report.

### Does mobile money recording work without internet?

On a Windows or Mac till, yes: the sale and its reference are saved on the computer and sync later. Only confirm a wallet payment once the operator's message has arrived on your merchant line.
