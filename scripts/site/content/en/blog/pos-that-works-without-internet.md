---
url: /blog/pos-that-works-without-internet/
type: blog
title: "POS That Works Without Internet: What Keeps Working Offline"
description: "A POS that works fully without internet keeps orders, kitchen screens, payments, refunds, tabs, stock and reports running, then syncs. What to check, and why."
h1: "A POS that works without internet, fully"
category: "POS buying guides"
lead: "Most POS systems say they work offline. Read their help pages and you find the catch: no refunds, no reports, no new customers, sessions that expire. Here is what full offline really means and how to test it before you buy."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-pos-menu-grid
image_alt: "The LoungeOS till menu grid taking an order with no internet connection"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "POS that works without internet"
card_title: "POS that works without internet"
card_desc: "What full offline means, what cloud POS stop doing, and how to test it."
about: ["Offline POS", "POS without internet", "Power cuts", "Local network POS"]
takeaways:
  - "A POS that **works without internet** keeps its data on a computer in your business, so the internet is only needed to sync, not to sell."
  - "Many cloud POS keep **taking payments** offline but stop **refunds, voids, reports, customer lookups or check closing** until they reconnect."
  - "The **LoungeOS Windows and Mac tills** keep every function offline, for as long as the outage lasts: orders, kitchen and bar screens over local Wi-Fi, payments, refunds, tabs, stock, reports and printing. They **sync automatically** when the connection is back."
  - "Run the **unplug test** during a free trial: switch off the internet for 30 minutes of real service and try everything."
related:
  - /features/offline-pos/
  - /blog/cloud-vs-offline-pos/
  - /blog/run-a-restaurant-during-power-and-internet-outages/
---

A POS that works without internet keeps its data on a computer inside your business and only uses the internet to sync, so orders, payments, receipts, refunds, stock and reports carry on when the connection drops. The LoungeOS Windows and Mac apps work this way: the till keeps every function for as long as the outage lasts, phones and kitchen screens talk to it over your own Wi-Fi, and everything syncs automatically when the internet comes back.

That is different from the "offline mode" of most cloud POS, which is an emergency mode with a list of things you cannot do until you reconnect.

Disclosure: we make LoungeOS. We quote other systems from their own help pages so you can check.

## Offline-first vs "offline mode"

There are two ways to build a POS:

| | Cloud POS with an offline mode | Offline-first POS (local till) |
|---|---|---|
| Where your data lives | The vendor's servers | On your till computer, with a copy in the cloud |
| When the internet drops | Limited mode until it returns | Normal service |
| What usually stops | Refunds, voids, reports, customer lookups, some discounts | Only what truly needs the internet (remote viewing, guest phones on mobile data) |
| Phones and kitchen screens | Need the internet, or a vendor hub | Talk to the till over your Wi-Fi |
| When it comes back | Uploads queued sales | Syncs both ways automatically |

Cloud POS is a fine design where the internet is reliable. Where it drops several times a week, a system that assumes internet means limits during every outage.

[[figure:photo-rural|A shopkeeper standing in his small local shop|Photo: <a href="https://unsplash.com/@planeteelevene" rel="noopener">Muhammad-Taha Ibrahim</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## What cloud POS systems stop doing offline

From their own documentation:

- **Shopify POS** keeps cash and custom payment methods and manual discounts working offline, but [its help centre](https://help.shopify.com/en/manual/sell-in-person/shopify-pos/selling-offline/offline-features) lists exchanges, returns and voids, searching or creating customers, discount codes and creating products among what does not work until the connection returns, and warns not to sign out while offline orders are waiting.
- **Square** allows offline card payments for a limited time, after which the device must reconnect, and offline payments must be uploaded within a set window or they expire.
- **Toast** keeps devices running through a local hub, but its documentation says some actions, such as closing checks and reconciling cash and tips, wait for the connection.
- **Loyverse** keeps selling offline, but refunds are disabled and stock levels are hidden until it reconnects.

These limits are reasonable in their home markets. In Douala, Lagos, Kinshasa or Accra, they turn every outage into a busy night without refunds or a closing report. We compare these systems in more detail in [best offline restaurant POS systems](/blog/best-offline-restaurant-pos-systems/).

## What "fully offline" should include

When you evaluate a POS for a place with unreliable internet, check that each of these works with the router's internet cable unplugged:

1. Taking orders at the table and the counter, with notes.
2. Sending food to the kitchen screen and drinks to the bar screen.
3. Splitting, merging and moving bills.
4. Taking cash, mobile money and card payments with references, and paying one bill with two methods.
5. Refunds and cancellations with a manager's approval.
6. Customer tabs (pay later) and tab payments.
7. Stock coming off at each sale, receiving a delivery, recording waste.
8. Staff signing in and out with PINs; the activity log.
9. The day's sales report and the cash figures for closing.
10. Printing receipts and kitchen tickets.

If any of these stops, ask the vendor what you are supposed to do on a Friday night.

## How LoungeOS works without internet

### The till keeps everything

Install LoungeOS on a **Windows 10 or 11 (64-bit) computer or a Mac** and sign it in once. The app keeps your menu, tables, orders, stock, staff and accounts on the computer, with a copy online. When the internet drops, the cloud icon shows "Offline: changes are kept on this till" with the number of changes waiting, and service continues.

On that till, everything used during service works offline:

- orders at tables or the counter, notes, discounts;
- kitchen and bar screens and ticket printing;
- split, merge and move bills;
- payments in every method you created (cash, MTN MoMo, Orange Money, card, bank transfer and others), with references;
- refunds, cancellations and price changes approved by a manager's PIN;
- customer tabs and tab payments;
- stock levels, out-of-stock blocking, receiving deliveries, waste and low-stock alerts;
- expenses, the dashboard and reports for what the till recorded;
- staff PINs, permissions and the activity log;
- receipts on 58 mm or 80 mm printers or as PDF.

It works offline for as long as the outage lasts. There is nothing to switch on.

### Phones and screens use your Wi-Fi, not the internet

A Wi-Fi router does not need an internet connection to connect devices. Waiters' phones, tablets and kitchen screens join your Wi-Fi and open the till in their browser at the computer's address on port 2304 (for example `http://192.168.1.15:2304`). Orders travel from phone to till to kitchen inside the building. Setup steps: [connect other devices](/download/#connect-other-devices).

### Sync when the connection returns

When the internet comes back, the till syncs automatically, every few seconds. Sales are never lost or overwritten: if two tills sold the same bottle offline, both sales are kept and the stock goes down by both. In accounting, **Sync from the till** posts any offline sales that have no entry yet. See [selling offline and sync](/help/offline-and-sync/).

### What uses the internet

Some things are online by nature: checking sales from home on the web app or the Android app, phone notifications, guests ordering from the QR code on their own mobile data, and seeing other tills' sales from another site. The till itself does not need any of them to keep selling.

[[figure:loungeos-pos-menu-grid|The LoungeOS till menu grid used to take an order|The Windows and Mac tills keep selling with no internet and sync later.]]

[[cta]]

## Power cuts are a different problem

No POS runs without electricity, but power is cheap to protect:

- A **laptop as the till** rides through cuts on its battery.
- Put a desktop till, the **Wi-Fi router** and the receipt printer on a **small UPS** or inverter. They draw little power.
- Phones and tablets run on their own batteries.

Everything recorded before a cut is saved on the till. Our guide to [running a restaurant during power and internet outages](/blog/run-a-restaurant-during-power-and-internet-outages/) has a full checklist.

## The unplug test

During any free trial:

1. Set up your real menu, two staff and two payment methods.
2. Take a few orders online.
3. Unplug the internet cable from the router (leave the router on).
4. For 30 minutes, take orders from a phone, send to the kitchen screen, split a bill, take a MoMo payment with its reference, refund an item, put a sale on a tab, receive a delivery and print the day's report.
5. Plug the internet back in and check that the web app shows the same sales and stock.

If it passes, it will pass on a stormy Saturday. More on the architecture in [cloud vs offline POS](/blog/cloud-vs-offline-pos/).

## Frequently asked questions

### Is there a POS that works completely without internet?

Yes. POS systems that keep the data on a local computer, such as the LoungeOS Windows and Mac apps, keep every service function without internet and sync when the connection returns. Many cloud POS only offer a limited offline mode.

### How long can LoungeOS work offline?

The Windows and Mac tills keep working for as long as the outage lasts, with every function used during service, and sync automatically when the internet is back.

### Can waiters take orders on their phones without internet?

Yes, if the phones are on the same Wi-Fi as the Windows or Mac till. They open the till in their browser over the local network; the router does not need an internet connection.

### Do refunds work offline?

On the LoungeOS Windows and Mac tills, yes: refunds, cancellations and price changes work offline with a manager's PIN, and are logged. Some cloud POS disable refunds and voids until they reconnect.

### Can I accept mobile money when the internet is down?

The customer's payment depends on the operator's network, not yours. When the payment is confirmed by SMS, the cashier records it with its reference on the till, which works offline.

### What happens to my data if the till computer breaks?

LoungeOS keeps a cloud copy with daily full backups. Install it on another Windows or Mac computer and sign in: everything that has synced comes back. See [backups and your data](/help/backups-and-your-data/).

### Does the web app work offline?

Use the Windows or Mac app for a till that must sell through outages. The web app and the Android app are made for working online, for example to check sales from home.
