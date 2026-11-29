# Helpdesk knowledge base (crm.sigalix.com/helpdesk)

Source for the LoungeOS knowledge base in Frappe Helpdesk, in English and French.

- `new/*.md`: articles written only for the helpdesk (feature overview, business types, shifts, payroll, hotel, phone printing, staff sign-in, contact support).
- The rest comes from this repo (`scripts/site/content/{en,fr}/help` and the business-type pages) and from the app's in-app tutorials (`src/lib/tutorials.ts` in Elisbrown/LoungeOS, exported to `tutorials.json`).
- `python3 build.py` writes `payload.json` (all articles as HTML). Screenshots are linked from loungeos.app/images/screens and app.loungeos.app/help.
- `catids.json` maps category names to Helpdesk category ids.
