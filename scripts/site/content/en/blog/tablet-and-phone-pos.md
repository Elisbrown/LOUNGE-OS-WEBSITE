---
url: /blog/tablet-and-phone-pos/
type: blog
title: "Tablet and Phone POS: Use Android, iPad or iPhone as a Till"
description: "Can a tablet or phone be your POS? How LoungeOS runs on Android, iPhone and iPad, printers and scanners, phones on your Wi-Fi with a till, and offline limits."
h1: "Using a tablet or phone as your POS: what works, and how to set it up"
category: "Operations"
lead: "A phone or tablet can take orders at the table, sell at a market stall or run a small shop's counter. Here is what each device can do with LoungeOS, how printing and scanning work, and how to keep selling through internet and power cuts."
published: 2026-12-14
modified: 2026-12-14
image: loungeos-help-phone-pos
image_alt: "The LoungeOS till on an Android phone with menu photos and an order in progress"
breadcrumb:
  - ["Blog", "/blog/"]
crumb: "Tablet and phone POS"
card_title: "Tablet and phone POS"
card_desc: "Android app, web app on iPhone and iPad, printers, scanners and offline."
about: ["Tablet POS", "Mobile POS", "Android POS app", "iPad POS", "Offline POS"]
takeaways:
  - "**Android phones and tablets** run the LoungeOS Android app (Android 7.0 or later): till, tables, kitchen screen, stock, reports, **notifications by role** and a **home-screen widget**."
  - "**iPhone and iPad** use the **web app** in Safari, which can be added to the home screen. Any device with a modern browser works."
  - "For selling through long internet cuts, put a **Windows or Mac till** at the counter: phones and tablets on the **same Wi-Fi** keep using it in their browser **without internet**."
  - "Every phone, tablet and till counts as a device: **2 on Starter, 5 on Business, 10+ on Pro**."
related:
  - /features/mobile-app/
  - /blog/restaurant-pos-app-android-phone/
  - /blog/restaurant-pos-hardware-guide/
---

Yes, a tablet or a phone can be your POS. With LoungeOS, Android phones and tablets run the Android app, and iPhones, iPads and any other device use the web app in a browser, all with the same account. For a counter that must keep selling through long internet cuts, the best setup is a Windows or Mac till with phones and tablets connected to it over your own Wi-Fi, which keeps working with no internet at all.

Disclosure: we make LoungeOS. We explain below where a phone is enough and where a till computer is the better choice.

## Which device does what

| Device | How it runs LoungeOS | Best for |
|---|---|---|
| **Android phone** | Android app (Android 7.0 or later) | Waiters, owners, chefs, small shops, market stalls |
| **Android tablet** | Android app | Counter till in a café or boutique, kitchen or bar screen |
| **iPhone** | Web app in Safari | Owners checking sales, waiters taking orders |
| **iPad** | Web app in Safari | Counter till, kitchen screen, menu display |
| **Any phone or tablet on your Wi-Fi** | Browser pointed at the Windows or Mac till | Venues with frequent internet cuts |
| **Windows or Mac computer** | Windows or Mac app | The main counter till, offline selling, direct printing |

[[figure:photo-tablet|A barista taking an order on a tablet till at a coffee shop counter|Photo: <a href="https://unsplash.com/@nate_dumlao" rel="noopener">Nathan Dumlao</a> on <a href="https://unsplash.com/" rel="noopener">Unsplash</a>]]

## What the Android app does on a phone or tablet

The Android app is the full LoungeOS sized for a small screen: the till, tables, kitchen and bar screens, stock, customer tabs, reports and settings. It adds what only a phone can do:

- **Notifications by role.** Waiters hear about QR orders and dishes ready to serve, the chef about new tickets, managers about cancellations, the stock manager about low stock.
- **A home-screen widget** with up to four figures for the day, chosen by role.
- **The camera as a barcode scanner** on the till, so a small shop needs no scanner.
- **Reports to WhatsApp** as PDF or Excel in two taps.
- **No timeout.** Staff stay signed in, unlike a shared browser.

Install the APK from the [download page](/download/); the step-by-step guide is in [the phone app help](/help/phone-app/). More on running a floor with phones in [Android phones as restaurant POS](/blog/restaurant-pos-app-android-phone/).

[[figure:loungeos-help-phone-trio|LoungeOS on three Android phones: dashboard, till and kitchen screen|One account on every phone: owner, waiter and kitchen each see their own screen.]]

## iPhone and iPad: the web app

On an iPhone or iPad, open [app.loungeos.app](https://app.loungeos.app) in Safari, sign in, then use **Share, Add to Home Screen** so it opens like an app. Everything in LoungeOS is there: the till, tables, kitchen screen, stock, reports and settings. An iPad on a stand makes a tidy counter till or kitchen screen.

The same web app runs on any modern browser, so an old laptop, a Chromebook or a staff member's phone can join in seconds.

## Phones and tablets with a Windows or Mac till: the setup for cuts

This is the setup we recommend for bars, restaurants, lounges and hotels where the internet drops often:

1. Install LoungeOS on a **Windows 10/11 or Mac** computer at the counter. It keeps all the business's data on the computer, with a copy in the cloud.
2. Connect it and the phones or tablets to the **same Wi-Fi router**. The router only needs power, not internet.
3. Allow **port 2304** in the computer's firewall and note its local address, for example `192.168.1.15`.
4. On each phone or tablet, open `http://192.168.1.15:2304` in the browser.
5. Give the computer a **fixed IP address** in the router so the address never changes.

Now an internet cut changes nothing on the floor: waiters keep sending orders, the kitchen screen still beeps, the cashier still closes bills and prints. When the internet returns, the till syncs. Details on the [offline POS](/features/offline-pos/) page.

## Printing receipts from a tablet or phone

- **From the Windows or Mac till:** plug in a 58 mm or 80 mm USB thermal printer (Xprinter, Epson and most ESC/POS models), pick it in settings and turn on one-tap printing. Kitchen and bar tickets can print on their own printers.
- **From the Android app:** print through Android printing, or share the receipt as a PDF. Bluetooth thermal printers work when they come with an Android print service from their maker.
- **From the web app on iPhone, iPad or any browser:** the receipt opens the print dialog; pick the receipt printer and set margins to none.
- **No printer:** send the receipt as a PDF on WhatsApp.

If you want instant, reliable printing at the counter, the Windows or Mac till with a USB printer is the simplest choice. See [receipt printer and cash drawer setup](/help/payment-methods-and-receipts/).

## Barcode scanners

- On a till or tablet, any **USB or Bluetooth scanner that types like a keyboard** works: scan and the item lands in the basket.
- On an Android phone, the **camera** scans barcodes on the till.

This makes a phone a real POS for a boutique, a pharmacy counter or a cosmetics stall.

## Battery, power and offline limits

Be clear about what each setup can survive:

- **Power cuts:** phones and tablets run on their own batteries. Keep a charging point or power bank for a long evening. Put the till computer and Wi-Fi router on a small UPS; a laptop till has its own battery.
- **Internet cuts with a Windows or Mac till:** phones and tablets on the venue Wi-Fi keep working fully, with no internet needed.
- **Internet cuts on the Android app or web app alone:** the person already signed in keeps taking orders, and they are sent when the connection returns. Stock, reports and other devices only update after that. For a counter that must run all evening through a cut, use the Windows or Mac till.
- **Screen size:** a phone is fine for orders and checks; a tablet of 8 inches or more is easier for a busy counter or a kitchen screen.
- **Devices count:** each phone, tablet and till counts toward your plan's device limit (2, 5 or 10+).

[[cta]]

## Three example setups

**A small boutique or cosmetics stall:** one Android phone or tablet with the app, the camera as scanner, receipts as PDF on WhatsApp or a small Bluetooth printer. Starter plan.

**A snack bar or café:** an Android tablet or a laptop at the counter, a USB thermal printer, the owner's phone for sales and stock alerts. Starter or Business.

**A restaurant, bar or hotel outlet:** a Windows or Mac till with a printer and UPS, waiters on phones over the Wi-Fi, a tablet as the kitchen screen, the owner on the Android app or web app. Business or Pro, depending on users and devices. Our [POS hardware guide](/blog/restaurant-pos-hardware-guide/) lists each item.

## Frequently asked questions

### Can I use my phone as a POS?

Yes. Install the LoungeOS Android app, or open the web app on any phone. You can take orders, charge cash or mobile money, print or share receipts, scan barcodes with the camera on Android and see the day's sales.

### Is there a LoungeOS app for iPad or iPhone?

iPhone and iPad use the web app in Safari, which you can add to the home screen. It has the same features as the other versions.

### Can a tablet work as a POS without internet?

Connected over Wi-Fi to a Windows or Mac till, yes, with no internet at all. On the Android app or web app alone, the person already signed in keeps taking orders during a cut and they are sent when the connection returns.

### Which printer works with a tablet POS?

From a Windows or Mac till, most 58 mm or 80 mm USB thermal printers. From Android, printers with an Android print service, including many Bluetooth models. From a browser, any printer the device can print to.

### Can waiters use their own phones?

Yes, if they have a browser or Android. Give each one their own staff account so every order is under their name. Each phone counts as a device in your plan.

### How many phones and tablets can I connect?

Starter covers 2 devices, Business 5 and Pro 10 or more. Phones, tablets and tills all count.

### Do I need a computer at all?

Not for a small shop or stall: a phone or tablet is enough. A Windows or Mac till is best where the internet cuts often or many staff work at once.
