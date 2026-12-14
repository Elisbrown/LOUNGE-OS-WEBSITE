---
url: /blog/event-and-festival-pos/
type: blog
title: "POS for Events, Concerts, Weddings and Festivals: How to Set Up"
description: "Run a temporary bar or food stand at a concert, wedding or festival: a laptop till, phones on local Wi-Fi, no internet needed, stock counted out and back."
h1: "POS for events, concerts, weddings and festivals"
category: "Operations"
lead: "An event bar has one night to make its money, often in a field, a hall or a garden with no reliable internet. Here is how to set up a point of sale that keeps serving, keeps the cash honest and tells you exactly what was sold."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-events
image_alt: "The LoungeOS events page with upcoming events, dates and capacity"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "POS for events and festivals"
card_title: "POS for events and festivals"
card_desc: "Temporary bars and stands that keep selling with no internet, and honest cash."
about: ["Event POS", "Festival bar", "Wedding catering", "Offline POS"]
takeaways:
  - "An event POS must **keep selling without internet**, run on **several phones at once**, and be **set up in under an hour** on site."
  - "The reliable setup: a **Windows or Mac laptop as the till**, a **Wi-Fi router** (no internet needed), and staff **phones that open the till in their browser** over that Wi-Fi."
  - "Control comes from **staff PINs, manager approval for cancellations** and a **stock count before and after** the event."
  - "Mobile money still needs the operator's network: record the **transaction reference** for every MoMo or Orange Money payment."
  - "LoungeOS includes an **Events** module with dates, location and capacity, and the device count depends on the plan (2, 5 or 10+)."
related:
  - /features/offline-pos/
  - /lounge-pos/
  - /blog/lounge-nightclub-management/
---

The best POS for an event is one that works with no internet, runs on several phones at once and can be set up on site in under an hour. In practice that means a laptop as the till, a small Wi-Fi router that needs no internet, and staff phones that take orders over that local network, with staff PINs and a stock count before and after the event to keep the money honest.

International guides about festival POS are mostly about card terminals and rented tablets. In Cameroon and much of Africa, events run on cash and mobile money, the venue is often a garden, a school hall or a hotel courtyard, and the 4G signal collapses when two thousand people arrive. The setup has to assume that.

## What kind of event are you serving?

| Event | Typical setup | Main risk |
|---|---|---|
| Wedding or private party (paid by the host) | One bar, drinks counted out and back | Bottles that leave with guests or staff |
| Concert or show | Two to four bars, fast drinks | Queues, cash errors in the rush |
| Festival over several days | Food and drink stands, several shifts | Stock and cash across days and teams |
| Corporate event or conference | Coffee, lunch, open bar to a limit | Tracking what the client pays for |
| Lounge or nightclub special night | Your usual venue, more staff | Free drinks and late cancellations |

The tools are the same. What changes is how many points of sale you run and who pays the bill at the end.

[[figure:photo-event|A festival crowd celebrating with drums in the street|Photo: <a href="https://unsplash.com/@ozzzyphotos" rel="noopener">Oswald Elsaboath</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## What an event POS needs

1. **Works without internet.** Orders, payments, receipts and stock must not depend on a signal that disappears at 10 p.m.
2. **Several devices at once.** Waiters or bar staff on their phones, one or two tills, maybe a screen at the food stand.
3. **Fast to set up.** You arrive three hours before the doors open. The menu and prices should already be ready.
4. **Staff you can trust for one night.** Temporary staff sign in with their own PIN, and cancellations need a manager.
5. **All payment methods.** Cash, MTN Mobile Money, Orange Money, card if you have a terminal, with references.
6. **Stock out and stock back.** You know how many crates went to the event, how many were sold, how many came back.
7. **A clear report at the end**, by bar, by staff member and by payment method, for you and for the client.

## The setup that keeps working without internet

### The till

Use a **Windows or Mac laptop**. It runs on its own battery for hours, so a generator hiccup does not stop the bar. Install the POS app before the event day, sign in at the office with internet, and check that the menu, prices and staff are on it.

### The local network

Bring a **Wi-Fi router** and power it from the generator, a small UPS or a power bank that supports it. The router does not need an internet connection: it only lets the phones talk to the laptop.

### The phones

Staff connect their phones to that Wi-Fi and open the till in the browser. In LoungeOS that is the laptop's address on port 2304, for example `http://192.168.1.15:2304`. Orders go from the phone to the laptop, and to a kitchen or bar screen if you have one, without touching the internet. Full steps are on the [download page](/download/#connect-other-devices).

### Printing

A 58 mm or 80 mm thermal printer on the laptop prints receipts and bar tickets. If it runs out of paper or power, orders still reach the bar screen and the till.

### Mobile money and cards

Customers' wallets and your card terminal need the operator's network, not yours. When the network is slow, wait for the confirmation SMS, then record the **transaction reference** with the sale. A fake or old SMS is the classic event scam; our guide to [mobile money in restaurants and bars](/blog/accept-mobile-money-in-your-restaurant/) explains how to spot it.

## Before the event: a checklist

- Create a menu for the event (often shorter than your usual one), with clear prices.
- Count the stock you take, by item, and write it down. Two signatures.
- Create or check staff accounts, roles and PINs. Waiters take orders; only cashiers and managers take payments.
- Prepare the cash float in small notes.
- Charge the laptop, phones and router. Test the router and the till together at the office.
- Decide the rules: free drinks only with a manager, no tabs except for named people, no cash paid out without a receipt.
- If the client pays for an open bar up to a limit, agree how you will track it (for example on a customer tab in the client's name).

## During the event

- Every order goes through the POS, including drinks for the band and the host. A drink given free is still rung up, with a discount you configured in advance and a manager's approval, not poured off the books.
- The manager watches open bills and the bar screen, not the bottles.
- Cancellations need a reason and a manager's PIN.
- Large cash amounts leave the drawer during the night into a sealed envelope, recorded.

## After the event: close the cash and the stock

1. Close or tab every bill.
2. Count the cash and match mobile money by reference, as in our [end-of-day cash closing checklist](/blog/end-of-day-cash-closing/).
3. Count what comes back, item by item. **Opening count minus sold minus what came back** should be zero. Any difference is breakage, waste or loss, and should be recorded as such.
4. Print or download the sales report for the client, if they pay for consumption.
5. Back at the office, connect the laptop to the internet. It syncs, and the web app shows the event's sales with the rest of the business.

## How LoungeOS fits events

Disclosure: we make LoungeOS. Here is what it does for events today.

- **Offline on Windows and Mac.** The till keeps every service function without internet, for as long as the event lasts: orders, bar and kitchen screens, payments, refunds, tabs, stock and reports, then syncs when it is back online. See [offline POS](/features/offline-pos/).
- **Phones over your Wi-Fi.** Staff use their phones' browsers on the local network. The number of devices depends on the plan: 2 on Starter, 5 on Business, 10 or more on Pro.
- **Events module.** Create each event with its dates, location and capacity; it appears on the dashboard calendar so the team knows what is coming. Combine it with discount rules for promotions such as happy hour. The **Events and tickets** screen can be switched on in the setup wizard.
- **Staff control.** Each person signs in with a PIN; cancellations, refunds and price changes need a manager; the activity log shows who did what. See [loss prevention](/features/loss-prevention/).
- **Stock** with every movement recorded, including waste and damage with a reason.
- **Payments** in cash, MTN MoMo, Orange Money, card or your own methods, with references, and split bills.
- **Floors and tables.** Create a floor for the event area or VIP tables, and assign waiters to it.
- **Customer tabs** for the host or a company that pays at the end.

[[figure:loungeos-events|The LoungeOS events page with upcoming events, their dates and capacity|Events appear on the dashboard calendar for the whole team.]]

LoungeOS does not process card payments or sell tickets through ticketing platforms; customers pay you directly and LoungeOS records it. For a lounge that lives on events, see [lounge management software](/lounge-pos/).

[[cta]]

## Event POS options compared

| | Laptop till + phones on local Wi-Fi | Cloud POS on tablets | Card terminals only | Cash box and notebook |
|---|---|---|---|---|
| No internet | Keeps selling | Limited offline mode | Depends on the terminal | Yes |
| Several sellers | Yes, by phone | Yes | One per terminal | Hard to control |
| Mobile money with references | Yes | Depends | No | By hand |
| Stock and report at the end | Yes | Yes | Payments only | By hand |
| Equipment cost | Laptop and router you may already own | Tablets, often rented | Terminal fees | Almost none |

Cloud systems such as Square are well suited to festivals in countries where they process cards, and their offline modes help with short drops. Where events are paid in cash and mobile money and the signal is unreliable, a local till gives you more control.

## Frequently asked questions

### What is the best POS for a festival or concert bar?

One that keeps selling with no internet, lets several staff take orders on their phones and gives a report by bar and payment method at the end. A laptop till with phones on a local Wi-Fi router is the most reliable setup when the mobile signal is weak.

### Can I use a POS at an event with no internet?

Yes, if the POS keeps its data on a local computer. With LoungeOS, the Windows or Mac till works fully offline and phones connect to it over a router that needs no internet. It syncs when you are back online.

### How do I control stock at a wedding or party bar?

Count every item before it leaves, record each drink in the POS during the event, and count what comes back. The opening count minus sales minus returns should be zero; anything else is breakage or loss to explain.

### How many phones can take orders at an event?

It depends on your POS plan. In LoungeOS, Starter includes 2 devices, Business 5 and Pro 10 or more, all able to use the till over the local Wi-Fi.

### Can I take mobile money payments at an event?

Yes. The customer pays to your merchant number, and the cashier records the payment with its transaction reference once the operator confirms it. The operator's network must be reachable for the payment itself.

### Can a host pay for the drinks at the end of the party?

Yes. Put the host's drinks on a customer tab in their name and take the payment at the end, in cash, mobile money or transfer. The tab shows every item for the bill.

### Do I need special hardware for an event POS?

No. A laptop, a Wi-Fi router, staff phones and optionally a thermal receipt printer are enough. Our [POS hardware guide](/blog/restaurant-pos-hardware-guide/) lists what works.
