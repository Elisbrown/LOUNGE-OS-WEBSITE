# Home page test (EN / and FR /fr/)

Three versions run at the same time on the same address:

- **a_full**: the full page (control).
- **b_short**: short page. Hero, benefits, a short "why" block, pricing,
  downloads, FAQ and contact. The story, demo, business-type tiles, countries
  and guides are hidden; the full story stays on /features/.
- **c_business_first**: outcome headline ("Keep selling when the internet
  drops..."), business-type tiles, the "why" block, countries by continent,
  pricing, downloads, FAQ and contact.

How it works:

- A small script in the page head picks a, b or c at random before the page
  draws (no flicker). Search engine bots always get a, so search results show
  the full page. The canonical address stays / and /fr/.
- `?hv=a`, `?hv=b` or `?hv=c` forces a version for checking. Those addresses
  get `noindex` and are not counted as assignments.
- The version is kept in a first-party cookie `lo_hv` for 90 days, only after
  the visitor accepts analytics in the cookie banner.
- GA4 gets `home_variant` on every event and as a user property; Clarity gets
  the custom tag `home_variant`.

How long: about 357 sessions a month across the site (GA4, 30 days to
2026-12-14), roughly 40% of them on a home page, and a quarter of all visits
look like the team's own. With three versions, telling a trial-click rate of 5%
from 10% needs about 430 home visitors per version, about 1,300 in all: around
5 to 8 months at today's traffic. A clearer signal sooner: compare how many
visitors scroll past the first screen and click any button (around 30%
today); a change from 30% to 40% needs about 350 per version.
Plan: run all three for 4 weeks, drop the weakest, then run the best two until
one leads clearly. Traffic from the new guides will shorten this.
