---
url: /blog/vat-on-sales-cameroon-pos/
type: blog
title: "VAT at 19.25% in Cameroon: Setting Tax on Your POS"
description: "How Cameroon's 19.25% VAT works on sales (17.5% plus 10% council tax), prices with or without tax, receipts, and setting it up on your POS for your accountant."
h1: "VAT on sales in Cameroon: the 19.25% rate and your till"
category: "Inventory & finance"
lead: "Cameroon's VAT rate on sales is 19.25%, but where does the odd number come from, who must charge it, and how should your till show it? A practical guide for shops, bars, restaurants and hotels, with the calculations."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-setup-wizard-money
image_alt: "The LoungeOS setup wizard Money step with FCFA currency, the Charge tax on sales switch and payment methods"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "VAT 19.25% and your POS"
card_title: "VAT at 19.25% in Cameroon and your till"
card_desc: "How the rate is built, who charges it, the calculations and the POS settings."
about: ["VAT", "Cameroon", "19.25%", "POS tax settings", "Receipts"]
takeaways:
  - "Cameroon's general VAT rate is **19.25%**: a **17.5% VAT** plus **10% additional council tax** (centimes additionnels communaux) calculated on that VAT. Exports are zero-rated."
  - "According to the tax administration, VAT is charged by businesses with an annual turnover of **50 million FCFA or more** under the real regime; smaller businesses generally do not charge it. Check your own case with your tax centre."
  - "Price excluding tax x **1.1925** = price including tax. Price including tax / **1.1925** = price excluding tax."
  - "In LoungeOS, **Charge tax on sales** adds the rate you set to each sale, receipts can carry your **NIU**, and the accounting records the tax owed. LoungeOS does not file declarations or connect to the tax administration's invoicing system."
related:
  - /blog/accounting-software-small-business-cameroon/
  - /features/restaurant-accounting/
  - /help/payment-methods-and-receipts/
---

The general VAT rate on sales in Cameroon is 19.25%: 17.5% VAT plus a 10% additional council tax (centimes additionnels communaux) calculated on the VAT itself, because 17.5% x 1.10 = 19.25%. A business that charges VAT must show the price before tax, the rate and the tax amount on its invoices, and declare monthly. On a POS, you set the rate once, choose whether your posted prices already include it, and let the till and the accounts do the arithmetic.

This article is practical information for business owners, not tax advice. Rules change with each finance law. Check the current rules with the Directorate General of Taxes (DGI) on impots.cm, your tax centre or your accountant. Disclosure: we make LoungeOS, the POS used in the examples.

## Where 19.25% comes from

The DGI's own [VAT fact sheet](https://impots.cm/sites/default/files/documents/FICHE%20TVA.pdf) describes the general rate as 19.25%, made of a 17.5% rate increased by 10% additional council tax. In practice, you never split them at the till: you apply 19.25% and your accountant handles the breakdown in the declaration.

| Element | Rate | On 10,000 FCFA before tax |
|---|---|---|
| VAT | 17.5% | 1,750 FCFA |
| Additional council tax (10% of the VAT) | 1.75% | 175 FCFA |
| **Total tax** | **19.25%** | **1,925 FCFA** |
| **Price including tax** | | **11,925 FCFA** |

The same fact sheet gives a zero rate (0%) for exports. The 2026 finance law also introduced a reduced 10% rate for some social-housing operations, which does not concern shops, bars or restaurants.

[[figure:photo-g8|Three businesswomen discussing work around a laptop|Photo: <a href="https://unsplash.com/@iwaria" rel="noopener">Iwaria Inc.</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Who has to charge VAT?

According to the DGI fact sheet and international tax summaries, VAT applies to businesses under the real regime with an annual turnover of **50 million FCFA or more**. Smaller businesses are generally taxed under other regimes and do not add VAT to their prices.

So, before you switch tax on in your till:

1. Check your tax regime on your tax documents or with your tax centre.
2. If you are not liable, do not add VAT to your sales: you would collect money that is not yours to keep and confuse your customers.
3. If you are, set the rate, print your taxpayer number (NIU) on receipts and give your accountant the monthly figures.

## The calculations you need

FCFA has no cents, so round to the franc as your accountant advises.

### From price before tax to price including tax

**Price including tax = price before tax x 1.1925.**
A meal priced at 8,000 FCFA before tax costs 9,540 FCFA including tax.

### From price including tax to price before tax

**Price before tax = price including tax / 1.1925.**
A beer sold at 1,000 FCFA including tax is worth about 839 FCFA before tax, with about 161 FCFA of tax.

### Tax inside a price including tax

**Tax = price including tax x 19.25 / 119.25**, about 16.14% of the price including tax.

| Price including tax | Price before tax | Tax (19.25%) |
|---|---|---|
| 1,000 FCFA | 839 FCFA | 161 FCFA |
| 5,000 FCFA | 4,193 FCFA | 807 FCFA |
| 25,000 FCFA | 20,964 FCFA | 4,036 FCFA |
| 100,000 FCFA | 83,857 FCFA | 16,143 FCFA |

## Prices including or excluding tax?

Two ways of working are common in Cameroon:

- **Posted prices including tax.** The customer pays the price on the shelf or the menu. Usual in shops, supermarkets and pharmacies. Your margin is the price before tax.
- **Prices before tax, tax added to the bill.** The bill shows a subtotal, then the tax. Common in hotels, some restaurants and business-to-business sales.

Choose one and stay consistent across menus, shelves, receipts and price lists. Customers dislike a bill that is higher than the menu.

## Receipts and invoices

The DGI fact sheet says compliant invoices show, among other things, the identity of the parties, the price before tax, and the VAT rate and amount. It also says that for VAT to be deductible, invoices must be generated from the tax administration's invoicing system. Ask your accountant which documents your customers need and how you issue them.

A till receipt should at least show:

- Your business name, address and taxpayer number (NIU), and your RCCM if you wish.
- Each item, the total and the payment method.
- The tax charged, when you charge it.

## Setting tax in LoungeOS

LoungeOS calculates the taxes you configure on every sale and keeps the records for your accountant.

1. **During setup**, the setup wizard's Money step has a **Charge tax on sales** switch. It adds tax to each sale at the rate you set. Leave it off if you do not charge VAT.
2. **Later**, open **Business settings**, then the **Financial** tab, to set the currency and tax. You can define several tax rates (for example VAT at 19.25%) and choose the default used at checkout. See [payment methods and receipts](/help/payment-methods-and-receipts/).
3. **Prices:** because the tax is added to each sale, enter product prices before tax if you want tax shown on top. If your posted prices already include tax, enter prices so that the total matches your posted price, and make a test sale to check the rounding.
4. **Receipts:** in the **Receipt** tab, add extra lines such as your NIU or RCCM. The live preview shows the result. The tax number can also be entered in the setup wizard.
5. **Accounting (Business and Pro):** every paid sale posts a balanced entry, with the tax credited to a taxes-owed account, so your [accounting](/features/restaurant-accounting/) shows what you collected.
6. **Reports:** give your accountant the monthly sales reports and statements as PDF or CSV.

[[figure:loungeos-help-config-receipt|LoungeOS receipt settings with header, extra lines, footer and a live preview|Add your NIU or RCCM as an extra line on every receipt.]]

[[cta]]

## What LoungeOS does not do

- It does **not** file VAT declarations or pay the tax.
- It does **not** connect to the tax administration's electronic invoicing system or fiscal devices.
- It does **not** decide your tax regime. Your tax centre and your accountant do.

What it does is make sure every sale, refund and payment method is recorded, with the tax you set, so the monthly figures are ready and match the cash and mobile money you received. See also [accounting software for small businesses in Cameroon](/blog/accounting-software-small-business-cameroon/) and [business management software](/blog/business-management-software-cameroon/).

## Monthly routine with your accountant

1. Close each day at the till and check the cash and MoMo totals. Our [end-of-day cash closing](/blog/end-of-day-cash-closing/) guide shows how.
2. At month end, export the sales report and the income statement.
3. Add your purchase invoices for deductible VAT.
4. Your accountant prepares the declaration. The DGI fact sheet gives the deadline as the 15th of the following month.

## Frequently asked questions

### What is the VAT rate in Cameroon in 2026?

The general rate is 19.25%: 17.5% VAT plus 10% additional council tax on that VAT. Exports are zero-rated, and the 2026 finance law added a reduced 10% rate for some social-housing operations. Check impots.cm for changes.

### Why is Cameroon's VAT 19.25% and not 17.5%?

Because councils receive an additional tax equal to 10% of the VAT. 17.5% x 1.10 = 19.25%, and that is the rate applied to the price before tax.

### How do I calculate the VAT inside a price including tax?

Divide the price including tax by 1.1925 to get the price before tax; the difference is the tax. For 5,000 FCFA including tax, the price before tax is about 4,193 FCFA and the tax about 807 FCFA.

### Does a small shop in Cameroon have to charge VAT?

According to the tax administration, VAT is charged by businesses under the real regime with a turnover of 50 million FCFA or more. Smaller businesses generally do not, but confirm your regime with your tax centre.

### Can LoungeOS add 19.25% VAT to my sales?

Yes. Turn on Charge tax on sales and set the rate; LoungeOS adds it to each sale and records it in the accounts. Make a test sale to see how it appears on your receipt. You can keep several rates and choose the default.

### Does LoungeOS file my VAT declaration?

No. It records sales, tax and payments and gives your accountant reports and statements. The declaration and payment stay with you or your accountant.
