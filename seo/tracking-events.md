# Click and page tracking on loungeos.app

Every link and button click sends one named event to Google Analytics 4 and the
same name to Microsoft Clarity (custom event). Code: `app.js`, section "Click
tracking". Analytics and Clarity only run after the visitor accepts the cookie
banner (Usercentrics).

## Events

| Event | When | Key event in GA4? |
|---|---|---|
| start_trial | Any link to app.loungeos.app (Start free trial, Essai gratuit) | No (generate_lead counts it) |
| book_demo | "Book a free demo" / "Réserver une démo gratuite" (opens the Sigalix Meet booking page) | No (generate_lead counts it) |
| whatsapp_click | Any WhatsApp link, including the floating button | No (generate_lead counts it) |
| phone_click | Any tel: link | No (generate_lead counts it) |
| email_click | Any mailto: link | No (generate_lead counts it) |
| generate_lead | Sent with each of the five above; parameter method = trial, demo, whatsapp, phone or email | **Yes** |
| download_windows, download_mac, download_android | Direct installer downloads | **Yes** (all three) |
| download_page_click | Links to /download/ or /fr/telecharger/ | No |
| pricing_click | Links to /pricing/ or /fr/tarifs/ | No |
| pricing_view | Pricing page opened, or the home pricing section seen | No |
| plan_select | A trial button inside a plan card (parameter plan) | No |
| language_switch | Language menu or a link to the other language | No |
| compare_view | A comparison page opened | No |
| guide_cta | The call-to-action box inside a guide | No |
| guide_click | Links to a guide | No |
| nav_click, footer_click | Menu and footer links | No |
| outbound_click, internal_click, button_click | Every other link or button | No |
| home_variant_view | Home page opened (home page test) | No |

Parameters on every click event: placement (hero, nav, footer, pricing,
sticky_bar, business-types, faq...), page_path, page_lang, click_id, link_text,
link_url. The home page test adds home_variant (a_full, b_short,
c_business_first) to every event.

## Steps for the owner (settings only you can change)

1. GA4 > Admin > Events: mark **generate_lead**, **download_windows**,
   **download_mac** and **download_android** as key events. Unmark
   start_trial_click and file_download if they are marked, so leads are not
   counted twice.
2. GA4 > Admin > Custom definitions: create event-scoped dimensions
   **placement**, **click_id**, **method**, **page_lang**, **plan** and
   **home_variant**, and a user-scoped dimension **home_variant**.
3. GA4 > Admin > Data streams > Configure tag settings > Define internal
   traffic: add your office and home IP addresses, then turn the internal
   traffic data filter to Active. A large share of visits comes from
   Nkolafamba, which looks like the team's own visits.
4. Clarity: the events and the home_variant tag appear by themselves under
   Filters > Custom events and Custom tags. Nothing to set up.

Old names replaced on 2026-12-14: start_trial_click (now start_trial),
contact_click (now whatsapp_click, phone_click, email_click),
article_cta_click (now guide_cta). GA keeps the old data under the old names.
