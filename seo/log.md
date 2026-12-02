# Change log

- 2026-11-11: Setup run. Added seo/ state. Marked shifts and cash control and email alerts "coming soon" on every page (not built yet). Added barcode scanning, split/move/pay later, cash drawer, kitchen/bar tickets and manager approval to the homepage and features pages. New page /retail-pos/ and /fr/logiciel-caisse-boutique/. Trimmed 33 meta descriptions and 4 titles to fit search results. GA4 events for trial, download and contact clicks. Removed the old Clerk test script from every page. French in the language menu now opens the real French page. Pricing heading fixed. Replaced the unverified homepage testimonials (owner confirmed they were not real) with a factual "Why owners switch" section.
- 2026-11-11: WhatsApp chat button (+237 679 690 703) on every page, with a first message in English or French; WhatsApp link on the contact page. Clicks tracked as contact_click (method whatsapp).

## 2026-11-12: 2.1 features, help centre, new articles
- Help centre at /help/ and /fr/aide/ (22 articles each, real app screenshots); knowledgebase.html and documentation.html now redirect there.
- New feature pages: QR ordering, branches, phone app, customer tabs (EN + FR).
- New articles: LoungeOS vs Loyverse, best POS Cameroon, Odoo POS alternatives, QR ordering, multiple branches, credit tabs, Android POS app (+ FR versions, FR stock software guide).
- Pricing, download (2.1.4, Android 7.0), FAQ, homepage, schema and llms.txt updated.

## 2026-11-12: one landing page per business type
- Every business type of the app has its own landing page in English and French, with problems, features, what is still coming, FAQ, and that type's own prices: /restaurant-pos/, /lounge-pos/ (+ /bar-pos/, /nightclub-pos/), /cafe-pos/, /hotel-pos/, /retail-pos/ (now clothes, shoes and boutiques), new /supermarket-pos/, /pharmacy-pos/, /hardware-store-pos/, /wholesale-pos/; French: new /fr/logiciel-caisse-fast-food/, /fr/logiciel-gestion-hotel/, /fr/logiciel-caisse-supermarche/, /fr/logiciel-gestion-pharmacie/, /fr/logiciel-caisse-quincaillerie/, /fr/logiciel-gestion-commerce-de-gros/.
- Hub pages /solutions/ and /fr/solutions/; business-type tiles on the homepage, French homepage and pricing pages; Solutions menu and footer list every type.
- Each type page has a SoftwareApplication node with an audience and that type's offers. Prices come from the admin panel: live in the browser (app.js), and copied daily into scripts/site/prices.json by the SEO refresh Action (sync_prices.py), which rebuilds the pages when a price changes.
- /fr/logiciel-gestion-bar-lounge/ now pairs with /lounge-pos/ (was /bar-pos/).

## 2026-12-02: launch film on the home pages
- The home page hero now plays the launch film instead of the device mockup: English film (youtu.be/1qPBLQ_GUu8) on / and every machine-translated language, French film (youtu.be/BTLibNgS078) on /fr/. Up to 1100px wide on desktop, full width on phones.
- Lazy "facade": the page loads only a local poster (images/video/launch-poster*.webp, a frame from the film, 28 KB on phones). The player loads from youtube-nocookie.com only after the visitor presses play, so no YouTube scripts or cookies on page load. Without JavaScript the poster links to the film on YouTube.
- VideoObject structured data on both pages (name, description, duration, upload date, thumbnail, embed URL) for video results in search. GA4 event video_play when someone starts the film.
- Film data lives once in scripts/site/build.py (VIDEOS); the English hero and its schema are filled between the hero-video and video-ld markers in index.html, the French page takes `video: true` in its front matter.
