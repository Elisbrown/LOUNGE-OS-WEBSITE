---
url: /blog/hotel-housekeeping-app/
type: blog
title: "Hotel Housekeeping App: Room Status on Every Phone"
description: "How a hotel housekeeping app works: room statuses, each housekeeper's rooms on the phone, Start and Done, problem reports, plus a checklist for 10 to 60 rooms."
h1: "Hotel housekeeping app: room status, phones and a checklist that works"
category: "Operations"
lead: "Housekeeping decides how fast a room goes back on sale and what the guest thinks on entering it. Here is how a housekeeping app replaces the paper list and the shouting down the corridor, and a routine that works in a 10 to 60 room hotel."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-hotel-housekeeping
image_alt: "The LoungeOS Housekeeping screen with counters for rooms to do, in progress, done today and out of order, and a room card with Start, Done and Report a problem"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Hotel housekeeping app"
card_title: "Hotel housekeeping app"
card_desc: "Room statuses, rooms on the phone, problem reports and a daily checklist."
about: ["Hotel housekeeping", "Housekeeping app", "Room status", "Hotel operations"]
takeaways:
  - "A housekeeping app gives each housekeeper **their own list of rooms on their phone** and tells the front desk **the moment a room is ready**."
  - "In LoungeOS, rooms move from **to clean** to **in progress** to **done** with one tap, and a finished departure room **goes back on sale** with a notification to the front desk."
  - "**Report a problem** opens a ticket for the manager, and the room can be put **out of order until a date** so nobody sells it."
  - "Staff with the **Housekeeper role** see only the housekeeping screen. It is part of LoungeOS for hotels, from US$10 (6,000 FCFA) a month."
related:
  - /hotel-pos/
  - /blog/hotel-management-software-guide/
  - /blog/guest-house-motel-software/
---

**A hotel housekeeping app is a phone screen that shows each housekeeper which rooms to clean today, lets them mark each room started and done, and tells the front desk the moment a room is ready to sell.** It replaces the printed list, the phone calls between reception and the floors, and the guess about whether room 204 is really clean. In LoungeOS, housekeeping is part of the hotel system, so the room status the housekeeper changes is the same one the receptionist sees on the Rooms screen.

Disclosure: we make LoungeOS. Large hotel chains use dedicated housekeeping tools from their PMS vendor (Mews, SabeeApp, protel and others offer good ones). This article is about what a 10 to 60 room hotel really needs, and how LoungeOS does it.

## Why paper housekeeping fails

Most small hotels run housekeeping on a sheet printed or written in the morning. It works until it doesn't:

- **The front desk does not know which rooms are ready.** A guest waits in the lobby with their bags while the receptionist phones the floor.
- **Late changes get lost.** A guest extends by one night at 11 am, but the housekeeper has already stripped the bed.
- **Problems are reported by word of mouth.** The leaking tap is mentioned in the corridor, forgotten by lunch, and the next guest complains.
- **Nobody can tell who cleaned what.** When a room is found dirty, it is one person's word against another's.

A housekeeping app fixes all four because there is one status per room, visible to everyone, changed by the person doing the work.

[[figure:photo-housekeeping|A housekeeper cleaning the floor of a bright room|Photo: <a href="https://unsplash.com/@silverkblack" rel="noopener">Vitaly Gariev</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## Room statuses: the language everyone shares

In LoungeOS each room has one status at a time on the Rooms screen: **free**, **occupied**, **arriving**, **leaving today**, **to clean** or **out of order**. On the Housekeeping screen, the work itself moves through three steps:

| Step | What happened | Who sees it |
|---|---|---|
| **To do** | Guest left, a stay-over needs service, or the front desk asked | Housekeeper and front desk |
| **In progress** | The housekeeper tapped **Start** | Everyone, with the name of the attendant |
| **Done** | The housekeeper tapped **Done** | The room goes back on sale and the front desk is notified |

At check-out, LoungeOS marks the room to clean automatically. Nobody has to remember to tell housekeeping that 103 has left.

## What the housekeeper sees on their phone

The **Housekeeping** screen is made for a phone. At the top, four counters: **To do**, **In progress**, **Done today** and **Out of order**. Below, tabs filter **To do**, **Mine**, **Done** and **All rooms**. Each room card shows the room number, the type and floor, the task (a departure clean, a stay-over, a repair) and the buttons:

- **Start** and **Done**, one tap each.
- **Attendant**: who the room is assigned to.
- **Add a task**: for example "extra bed" or "deep clean".
- **Report a problem**: describe what is wrong.

Give housekeepers the **Housekeeper** role and they see only this screen. They cannot open the till, the reports or the guest bills. On a shared phone, each person signs in with their own PIN, so the work stays under the right name. See [roles and PINs](/help/add-your-team/).

[[figure:loungeos-hotel-housekeeping|LoungeOS housekeeping screen with a room out of order, its repair task, and Start, Done and Report a problem buttons|A room card on the housekeeping screen: the task, the attendant, Start, Done and Report a problem.]]

## Sharing out the rooms

Every morning, the front desk or the manager opens Housekeeping and presses **Share out the rooms** to split the day's list between the housekeepers on duty. Each housekeeper then finds their rooms under **Mine**. When someone is off sick, reassign their rooms by changing the attendant on each card.

A practical rule for sharing: give each housekeeper rooms on the same floor and mix departures (long cleans) with stay-overs (short services), so nobody ends up with six full departures while a colleague has six quick tidies.

## Reporting problems and out-of-order rooms

When a housekeeper finds a fault, they press **Report a problem**. It opens a ticket for the manager with the room and the description. If the room cannot be sold, the front desk puts it **out of order until a date**. The room then leaves the booking calendar until that date, with the reason on its card, for example "air conditioning leaks, until Saturday". When the repair is done, **Back in order** returns it to sale.

This closes the loop that paper never closes: the fault is written down, someone owns it, and the room cannot be booked by mistake while it is broken.

## The manager's view

The manager sees **All rooms** with their status and attendant, how many rooms are still to do, how many are in progress and how many were done today. On the Rooms screen, the **To clean** counter shows the same thing from the front desk's side. Combined with the daily hotel report (occupancy, arrivals, departures, room revenue), it answers the morning question: how many rooms can we sell tonight, and when will they be ready?

[[cta]]

## Checklist: running housekeeping in a 10 to 60 room hotel

### Before you start

1. **Set up every room** with its number, type and floor in **Rooms setup**.
2. **Add each housekeeper** in Staff with the Housekeeper role and a PIN.
3. **Decide on phones**: the hotel's Android phones in the [LoungeOS app](/features/mobile-app/), or staff's own phones in the browser.
4. **Write your cleaning standard** on one page: what a departure clean and a stay-over include, the amenities per room type, and the linen change rule.

### Every morning

1. At 7:00, the front desk checks today's departures and arrivals on the Rooms screen.
2. Press **Share out the rooms**. Departures that have an arrival the same day go first.
3. Short briefing: VIP arrivals, early check-ins, rooms out of order.
4. Housekeepers start with checked-out rooms, then stay-overs after guests leave for the day.

### During the day

1. **Start** when entering a room, **Done** when leaving it. No exceptions, or the front desk is blind.
2. Any fault goes in **Report a problem** the moment it is seen.
3. The front desk adds late requests (extra towels, a cot) with **Add a task**.

### End of day

1. The supervisor checks the **Done today** count against the departures.
2. Open problems are reviewed with maintenance; rooms out of order get a realistic return date.
3. Minibar and amenity use goes into stock, so the store room is reordered on time ([inventory](/features/inventory-management/)).

### Staffing rule of thumb

A departure clean takes much longer than a stay-over, so count them separately when you plan the team. Do not copy a number from another hotel: after two weeks, the Done today counts tell you what your own team really manages in a shift, and you can plan days off and busy weekends from that.

## Housekeeping when the internet is down

The Windows and Mac apps of LoungeOS keep working fully without internet and sync when the connection returns, and staff phones can reach the till over the hotel's Wi-Fi. Keep the router and the front desk computer on a small UPS, so a power cut does not stop the room statuses. More in [a POS that works without internet](/blog/pos-that-works-without-internet/).

## Frequently asked questions

### What is the best housekeeping app for a small hotel?

For a small hotel, the best app is the one that is part of the system the front desk already uses, so a room marked done is instantly free to sell. LoungeOS includes housekeeping with the rooms, bookings and the restaurant and bar till, from US$10 a month, instead of a separate subscription.

### Can housekeepers use their own phones?

Yes. They sign in with their own account or PIN and, with the Housekeeper role, see only the housekeeping screen. The hotel can also keep shared Android phones on each floor.

### How does the front desk know a room is clean?

When the housekeeper taps Done on a departure room, it goes back on sale and the front desk gets a notification. The room card on the Rooms screen changes at the same moment.

### What happens to a room with a broken air conditioner?

The housekeeper reports the problem, which opens a ticket for the manager. The front desk can put the room out of order until a date, and it leaves the booking calendar until then.

### Does LoungeOS have a separate inspection step?

No. A room goes from to do, to in progress, to done. Supervisors who inspect rooms can do it before the housekeeper taps Done, or check the Done today list and reopen a task with Add a task if something was missed.

### Is housekeeping included in every plan?

Housekeeping is part of LoungeOS for hotels. The number of people who can sign in depends on the plan: 2 users on Starter, 5 on Business, unlimited on Pro. See [pricing](/pricing/) and [LoungeOS for hotels](/hotel-pos/).
