---
url: /blog/hotel-room-booking-calendar/
type: blog
title: "Hotel Booking Calendar and Room Pricing: A Practical Guide"
description: "How to read a hotel booking calendar, set season prices per room type, charge each night at its date's price, handle groups and deposits, and avoid overbooking."
h1: "Hotel booking calendar and room pricing: read it, price it, never double-book"
category: "Operations"
lead: "The booking calendar is the front desk's map. Read it well and you sell every room at the right price; read it badly and two guests arrive for the same room on a Friday night. Here is how it works in LoungeOS, with pricing examples."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-hotel-rooms
image_alt: "The LoungeOS Rooms screen with Today, Calendar, Guest register and Daily report tabs, and rooms with their price per night in FCFA"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Hotel booking calendar"
card_title: "Hotel booking calendar and pricing"
card_desc: "The two-week calendar, season prices, groups, deposits and overbooking."
about: ["Hotel booking calendar", "Room rates", "Seasonal pricing", "Hotel reservations"]
takeaways:
  - "The LoungeOS **Calendar** shows every room against the **next two weeks**, so the front desk sees arrivals, departures and free nights at a glance."
  - "Each room type has a usual price, and **seasons** add their own prices. **Each night is charged at the price of its date**, even when a stay crosses two seasons."
  - "**Group bookings** link several rooms, each with its own bill. **Deposits** are recorded with the payment method and reference."
  - "Overbooking is avoided with **one calendar as the single source of truth**: every booking, from the phone, WhatsApp or a website, goes on it at once."
related:
  - /hotel-pos/
  - /blog/hotel-management-software-guide/
  - /blog/guest-house-motel-software/
---

**A hotel booking calendar is a grid with your rooms down the side and the nights across the top, showing which room is taken on which night.** In LoungeOS, the Calendar tab of the Rooms screen covers the next two weeks; you book from it, see arrivals and departures, and the price of each stay is worked out night by night from the room type and the season. Combined with one simple rule, entering every booking on the calendar the moment it is confirmed, it is also how a small hotel avoids overbooking.

Disclosure: we make LoungeOS. Many hotel systems call this view a "tape chart" or "planning". The ideas below apply to any of them; the screens are the LoungeOS ones.

## Reading the two-week calendar

Open **Rooms**, then the **Calendar** tab. Each line is a room and each column is a night, so you see which nights of each room are already booked. What to look for:

1. **Gaps**: one or two free nights between two stays are hard to sell. Offer them to walk-ins or to a guest who asks to extend.
2. **Today's column**: the arrivals and departures of the day. The **Today** tab shows the same as counters (In house, Arriving today, Leaving today, To clean) and room cards.
3. **Out-of-order rooms**: a room put out of order until a date leaves the calendar until then, so it cannot be booked by mistake.
4. **Weekends and events**: if Friday and Saturday fill up while Tuesday is empty, it is time to look at your prices.

[[figure:photo-hotelreception|Guests at the reception desk of a modern hotel lobby|Photo: <a href="https://unsplash.com/@lastmanpaul" rel="noopener">Pavel Gromov</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Making a booking

1. Press **New booking**.
2. Choose the guest (or add a new one), the room and the dates.
3. Add, if you need them, the **meal plan**, the **expected arrival time** and the guest's **company** (useful for corporate invoices).
4. LoungeOS shows the **price night by night and the total**. Check it with the guest.
5. Record a **deposit** if the guest pays one.
6. Confirm, then send the **booking confirmation** PDF by **WhatsApp in one tap**.

A guest at the desk without a booking? Use **Walk-in** instead: it books and checks in at the same time.

## Room types and season prices

Pricing in LoungeOS has two layers:

- **Room types**: Standard, Deluxe, Suite, Family room... each with its usual price per night. Every room belongs to a type.
- **Seasons**: date ranges with their own prices per room type. The end-of-year holidays, a festival week, school holidays at the beach, a big conference in town.

When you book, LoungeOS looks at each night separately and uses the price of that night's date. You never have to split a stay by hand.

### Worked example: a stay that crosses into the holidays

A Standard room costs 25,000 FCFA a night. You create a "Holidays" season from 24 December to 2 January at 35,000 FCFA. A guest books from 21 to 26 December (5 nights):

| Night | Season | Price |
|---|---|---|
| 21 December | Usual | 25,000 FCFA |
| 22 December | Usual | 25,000 FCFA |
| 23 December | Usual | 25,000 FCFA |
| 24 December | Holidays | 35,000 FCFA |
| 25 December | Holidays | 35,000 FCFA |
| **Total** | | **145,000 FCFA** |

The booking shows this detail before you confirm, and the bill at check-out matches it. No argument at the desk about "the price you told me on the phone".

### How to set your seasons

- Start with **two or three seasons** at most: usual, high and perhaps a peak. Too many make quotes hard to explain.
- Base high-season prices on what you saw last year: which weeks filled up first, and at what price.
- Check the **daily report** after each season: occupancy, **average price per night** and **revenue per available room** tell you whether the price was right. Full rooms at a low average price mean you could charge more; half-empty rooms at a high price mean you overshot.

[[cta]]

## Group stays

For a team, a wedding party, a seminar or a funeral, book **several rooms at once**. The rooms stay **linked**: from one guest's bill, open the others in the group. Each room keeps **its own bill**, so:

- the organiser can pay for every room, or
- each guest pays their own room and their own drinks, or
- a mix of the two: the company pays the rooms, guests pay their bar bills.

Each night of each room is priced at its date, like any other booking.

## Deposits

A deposit protects you against no-shows, especially at peak times. Record it on the booking with the payment method, cash, MTN Mobile Money, Orange Money, card or bank transfer, and require the **transaction reference** for mobile money so you can match it with your statement later. The deposit appears on the guest's bill and on the invoice, and the balance is what they pay at check-out. LoungeOS records deposits; it does not collect money itself, so the payment goes to your own accounts. See [mobile money in your POS](/features/mobile-money-pos/).

A simple deposit policy many small hotels use: one night paid in advance for peak dates and groups, nothing for regular guests, all of it written in the booking confirmation.

## Preventing overbooking

Overbooking usually happens because bookings live in several places: the receptionist's notebook, the owner's WhatsApp, an email from a booking website. LoungeOS does not connect to online travel agencies, so the calendar is only as good as the discipline around it. Five rules that work:

1. **One calendar.** Every confirmed booking goes on the LoungeOS calendar at once, whoever took it and however it came in.
2. **Check before you confirm.** Look at the calendar before saying yes on the phone, not after.
3. **Close the room on the booking website** as soon as you book it locally, and the other way round.
4. **Use out of order** for rooms under repair, so they disappear from the calendar.
5. **Send the confirmation** for every booking. A guest with a WhatsApp confirmation is easy to find; a verbal promise is not.

The calendar works offline on the Windows and Mac apps and syncs when the internet returns, so a cut is never an excuse for a booking on paper ([a POS that works without internet](/blog/pos-that-works-without-internet/)).

## Arrivals and departures

On the day of arrival, the room card shows **Arriving** with a **Check in** button. Check-in records the guest register details. On the day of departure, **Leaving today** prompts the front desk to settle the bill; check-out adds the nights, marks the room **to clean** for [housekeeping](/blog/hotel-housekeeping-app/), and waits until the bill is paid unless a manager lets the guest leave owing.

## Frequently asked questions

### How far ahead does the LoungeOS calendar show bookings?

The Calendar tab shows two weeks at a glance, which covers most of the arrivals a small or mid-sized hotel plans day to day. You can still book any later dates with New booking.

### Can I charge different prices on weekends?

You can create seasons for any date range, for example a busy weekend or an event, with their own prices per room type. Each night is charged at the price of its date.

### What happens when a stay crosses two seasons?

Each night is charged at the price of its own date. The booking shows the price night by night and the total before you confirm, and the bill matches.

### Does LoungeOS sync with Booking.com or Expedia?

No. LoungeOS does not connect to online travel agencies. Enter those bookings on the calendar as soon as they arrive, and close the room on the website when you book it directly.

### Can I send the guest a booking confirmation?

Yes. Download the booking confirmation as a PDF, or send it by WhatsApp in one tap, in English or French.

### How do I record a deposit paid by MoMo?

Add the payment to the booking with MTN Mobile Money as the method and type the transaction reference. It shows on the bill and the invoice, and the guest pays only the balance at check-out. See [LoungeOS for hotels](/hotel-pos/) and [pricing](/pricing/).
