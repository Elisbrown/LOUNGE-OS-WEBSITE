/* ============================================================
   LoungeOS — Interactive Features
   OS Detection, Pricing Toggle, Scroll Animations,
   Mobile Menu, FAQ Accordion
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. MENU: mega menus on desktop, slide-in sections on phones ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const megas = Array.prototype.slice.call(document.querySelectorAll('.nav-dropdown.mega'));
  var small = window.matchMedia('(max-width: 1024px)');
  var hoverTimer = null;

  function setOpen(m, on) {
    m.classList.toggle('open', on);
    var b = m.querySelector('.nav-dropdown-toggle');
    if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  function closeAll(except) {
    megas.forEach(function (m) { if (m !== except) { setOpen(m, false); m.classList.remove('sub-open'); } });
  }
  function closeMobile() {
    if (!menuToggle || !navLinks) return;
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('open');
    document.body.classList.remove('menu-open');
    closeAll();
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var on = !navLinks.classList.contains('open');
      if (!on) return closeMobile();
      this.classList.add('active');
      this.setAttribute('aria-expanded', 'true');
      navLinks.classList.add('open');
      document.body.classList.add('menu-open');
    });
    // Close the menu when a link is followed
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { closeMobile(); });
    });
  }

  megas.forEach(function (m) {
    var btn = m.querySelector('.nav-dropdown-toggle');
    var back = m.querySelector('.mega-back');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (small.matches) {
        closeAll(m);
        m.classList.add('sub-open');
        setOpen(m, true);
        var first = m.querySelector('.mega-back');
        if (first) first.focus({ preventScroll: true });
      } else {
        var on = !m.classList.contains('open');
        closeAll(m);
        setOpen(m, on);
      }
    });
    if (back) back.addEventListener('click', function () {
      m.classList.remove('sub-open');
      setOpen(m, false);
      btn.focus({ preventScroll: true });
    });
    // Desktop: open on hover, with a short delay so passing over doesn't flash
    m.addEventListener('mouseenter', function () {
      if (small.matches) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () { closeAll(m); setOpen(m, true); }, 90);
    });
    m.addEventListener('mouseleave', function () {
      if (small.matches) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () { setOpen(m, false); }, 180);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = megas.filter(function (m) { return m.classList.contains('open'); })[0];
    if (open && small.matches && open.classList.contains('sub-open')) {
      open.classList.remove('sub-open');
      setOpen(open, false);
      open.querySelector('.nav-dropdown-toggle').focus();
    } else if (open) {
      closeAll();
      open.querySelector('.nav-dropdown-toggle').focus();
    } else if (navLinks && navLinks.classList.contains('open')) {
      closeMobile();
      menuToggle.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (small.matches || e.target.closest('.nav-dropdown.mega')) return;
    closeAll();
  });
  // Leaving the phone layout resets the menu
  var onResize = function () { if (!small.matches) closeMobile(); else closeAll(); };
  if (small.addEventListener) small.addEventListener('change', onResize);

  /* ---------- 2. OS DETECTION ---------- */
  // Download cards carry data-os: windows, mac-apple-silicon, mac-intel, android
  // or web. The card for the visitor's system is marked recommended and selected.
  var detectedOS = detectOS();
  var selectedOS = null;

  function detectOS() {
    var ua = navigator.userAgent || '';
    var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (/android/i.test(ua)) return 'android';
    // iPhone, iPad and iPod (iPadOS reports itself as a Mac with a touch screen) use the web app
    if (/iphone|ipad|ipod/i.test(ua) || (/^mac/i.test(platform) && navigator.maxTouchPoints > 1)) return 'web';
    if (/^win/i.test(platform) || /windows nt/i.test(ua)) return 'windows';
    // Browsers report every Mac as Intel, so the chip is unknown here: 'mac'
    // recommends both Mac cards (refined below where the browser tells the chip).
    if (/^mac/i.test(platform) || /macintosh|mac os x/i.test(ua)) return 'mac';
    return 'web';
  }

  function updateDownloadCards() {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.download-card[data-os]'));
    if (!cards.length) return;
    var active = selectedOS || detectedOS;
    // 'mac' (chip unknown) matches both Mac cards
    function matches(os, target) {
      return os === target || (target === 'mac' && os.indexOf('mac-') === 0) || (os === 'mac' && target.indexOf('mac') === 0);
    }
    var hasActive = cards.some(function (c) { return matches(c.dataset.os, active); });
    cards.forEach(function (card) {
      card.classList.toggle('recommended', matches(card.dataset.os, detectedOS));
      // Keep the page's default selection when no card matches
      if (hasActive) card.classList.toggle('selected', matches(card.dataset.os, active));
    });
  }

  updateDownloadCards();

  // Chromium browsers can tell an Intel Mac from an Apple Silicon one
  if (detectedOS === 'mac' && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(['architecture']).then(function (v) {
      if (!v) return;
      detectedOS = v.architecture === 'x86' ? 'mac-intel' : (v.architecture === 'arm' ? 'mac-apple-silicon' : 'mac');
      updateDownloadCards();
    }).catch(function () {});
  }

  // Interactive card selection
  document.querySelectorAll('.download-card[data-os]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      // Don't trigger if clicking the download button
      if (e.target.closest('.btn')) return;
      selectedOS = this.dataset.os;
      updateDownloadCards();
    });
  });


  // Latest version: the pages are rebuilt when a release is published, and this
  // also reads the latest release live so a new version shows straight away.
  var versionEls = document.querySelectorAll('[data-app-version]');
  if (versionEls.length && window.fetch) {
    var showVersion = function (v) {
      if (!/^\d+\.\d+\.\d+$/.test(v || '')) return;
      versionEls.forEach(function (el) { el.textContent = v; });
    };
    var cachedVersion = null;
    try { cachedVersion = sessionStorage.getItem('loungeos-latest-version'); } catch (e) {}
    if (cachedVersion) showVersion(cachedVersion);
    else {
      fetch('https://api.github.com/repos/Elisbrown/lounge-os-website/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (rel) {
          var m = rel && String(rel.tag_name || rel.name || '').match(/\d+\.\d+\.\d+/);
          if (!m) return;
          showVersion(m[0]);
          try { sessionStorage.setItem('loungeos-latest-version', m[0]); } catch (e) {}
        })
        .catch(function () {});
    }
  }


  // A link to a folded section (#connect-other-devices) opens it
  function openHashDetails() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    var el = id && document.getElementById(id);
    var d = el && (el.tagName === 'DETAILS' ? el : el.closest && el.closest('details'));
    if (d) { d.open = true; el.scrollIntoView(); }
  }
  openHashDetails();
  window.addEventListener('hashchange', openHashDetails);


  /* ---------- 3. PRICING & LOCALIZATION ---------- */

  // Plan prices, the same features in both currencies. Visitors in Cameroon see
  // FCFA, everyone else US$. Yearly = 10 months (2 months free). Keep in sync with
  // PRICES in scripts/site/build.py and the price cards in /index.html.
  var PLANS = {
    starter: { USD: { monthly: 10, yearly: 100 }, XAF: { monthly: 6000, yearly: 60000 } },
    business: { USD: { monthly: 25, yearly: 250 }, XAF: { monthly: 15000, yearly: 150000 } },
    pro: { USD: { monthly: 50, yearly: 500 }, XAF: { monthly: 30000, yearly: 300000 } }
  };

  var isBot = /bot|crawl|spider|slurp|bingpreview|mediapartners|facebookexternalhit|embedly|lighthouse|headless|gptbot|claude|perplexity|chatgpt/i.test(navigator.userAgent);
  var pagePath = window.location.pathname;
  var pageLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
  var isFr = pageLang.indexOf('fr') === 0;
  var PRICE_TEXT = isFr
    ? { monthly: '/ mois', yearly: '/ an', save: 'Vous économisez {amount}' }
    : { monthly: '/ month', yearly: '/ year', save: 'You save {amount}' };

  // Until the visitor's country is known, guess Cameroon from the device's time zone
  function inCameroonTimeZone() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Douala'; } catch (e) { return false; }
  }
  var activeCurrency = !isBot && inCameroonTimeZone() ? 'XAF' : 'USD';
  var activeBilling = 'monthly';

  // US$10 / 6,000 FCFA in English, 10 $ US / 6 000 FCFA in French (same as build.py)
  function formatPrice(amount, currency) {
    var n = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, isFr ? '\u202f' : ',');
    if (currency === 'XAF') return n + '\u00a0FCFA';
    return isFr ? n + '\u00a0$\u00a0US' : 'US$' + n;
  }

  // Kind of business picked on the price cards ('' = all). Admin can price a
  // plan per business type on the account site: with no type picked the cards
  // say "From" the lowest price; with one they show that type's price.
  // Keep the keys in sync with BUSINESS_TYPES in scripts/site/build.py.
  var TYPE_FAMILY = {
    restaurant: 'food', lounge: 'food', cafe: 'food', hotel: 'hotel', retail: 'shop',
    supermarket: 'shop', pharmacy: 'shop', hardware: 'shop', wholesale: 'shop', other: 'shop'
  };
  var activeType = '';
  // A business-type landing page shows that type's prices only
  var fixedPlans = document.querySelector('.plans-breakout[data-fixed-type]');
  var fixedType = fixedPlans && TYPE_FAMILY[fixedPlans.dataset.fixedType] ? fixedPlans.dataset.fixedType : '';
  try {
    var asked = fixedType || new URLSearchParams(window.location.search).get('type') || localStorage.getItem('loungeos-biz-type') || '';
    if (TYPE_FAMILY[asked]) activeType = asked;
    // Remember it, so the pricing page opens on the same kind of business
    if (fixedType) localStorage.setItem('loungeos-biz-type', fixedType);
  } catch (e) { /* no storage */ }
  // Live prices from the account site, per tier: { plan: {USD, XAF}, types: { pharmacy: {USD, XAF} } }
  var LIVE = null;

  function pricesOf(tier, type) {
    var live = LIVE && LIVE[tier];
    if (live && type && live.types[type]) return live.types[type];
    if (live) return live.plan;
    return PLANS[tier];
  }
  // The lowest price of a tier across every business type
  function fromPrices(tier) {
    var base = pricesOf(tier, '');
    var live = LIVE && LIVE[tier];
    if (!live) return base;
    var best = base;
    Object.keys(live.types).forEach(function (t) {
      var p = live.types[t];
      if (p[activeCurrency][activeBilling] < best[activeCurrency][activeBilling]) best = p;
    });
    return best;
  }

  // Cards: .price-card[data-plan] with .price, .price-from, .price-period and an
  // optional .price-savings (shown for yearly billing).
  function updatePricing() {
    document.querySelectorAll('.price-card[data-plan]').forEach(function (card) {
      var tier = card.dataset.plan;
      if (!PLANS[tier]) return;
      var p = (activeType ? pricesOf(tier, activeType) : fromPrices(tier))[activeCurrency];
      var price = card.querySelector('.price');
      var from = card.querySelector('.price-from');
      var period = card.querySelector('.price-period');
      var savings = card.querySelector('.price-savings');
      if (price) price.textContent = formatPrice(p[activeBilling], activeCurrency);
      if (from) from.hidden = !!activeType;
      if (period) period.textContent = PRICE_TEXT[activeBilling];
      if (savings) {
        savings.textContent = PRICE_TEXT.save.replace('{amount}', formatPrice(p.monthly * 12 - p.yearly, activeCurrency));
        savings.hidden = activeBilling !== 'yearly' || p.monthly * 12 - p.yearly <= 0;
      }
      // The first Starter line, worded for the kind of business
      var family = activeType ? TYPE_FAMILY[activeType] : 'all';
      card.querySelectorAll('.family-line').forEach(function (line) {
        line.hidden = line.dataset.family !== family;
      });
      // Lines only some kinds of business get
      card.querySelectorAll('.family-item').forEach(function (item) {
        item.hidden = family !== 'all' && (' ' + item.dataset.families + ' ').indexOf(' ' + family + ' ') < 0;
      });
    });
    document.querySelectorAll('.type-switch .type-chip').forEach(function (chip) {
      var on = (chip.dataset.type || '') === activeType;
      chip.classList.toggle('active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    // Billing toggle: a .toggle-switch button between [data-billing] labels
    document.querySelectorAll('.billing-toggle').forEach(function (toggle) {
      var yearly = activeBilling === 'yearly';
      var sw = toggle.querySelector('.toggle-switch');
      if (sw) {
        sw.classList.toggle('active', yearly);
        sw.setAttribute('aria-checked', yearly ? 'true' : 'false');
      }
      toggle.querySelectorAll('[data-billing]').forEach(function (label) {
        label.classList.toggle('active', label.dataset.billing === activeBilling);
      });
    });
  }

  document.querySelectorAll('.type-switch .type-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      activeType = chip.dataset.type || '';
      try { localStorage.setItem('loungeos-biz-type', activeType); } catch (e) { /* no storage */ }
      updatePricing();
    });
  });

  // Live plan prices (and per-type prices) from the account site. The static
  // prices above stay when it can't be reached.
  function loadLivePrices() {
    if (isBot || !document.querySelector('.price-card[data-plan]') || !window.fetch) return;
    fetch('https://account.loungeos.app/api/plans', { mode: 'cors' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (plans) {
        if (!Array.isArray(plans)) return;
        var live = {};
        plans.forEach(function (pl) {
          var tier = pl.code;
          if (!PLANS[tier] || pl.isTrial || !(pl.basePrice > 0)) return;
          var period = pl.durationDays >= 300 ? 'yearly' : 'monthly';
          var t = live[tier] || (live[tier] = { plan: { USD: {}, XAF: {} }, types: {} });
          var usdOf = function (xaf, usd, ref) {
            if (usd != null && usd >= 0) return usd;
            // No US$ price: scale the static one by this FCFA price
            return Math.round(PLANS[tier].USD[period] * xaf / ref);
          };
          t.plan.XAF[period] = Math.round(pl.basePrice);
          t.plan.USD[period] = usdOf(pl.basePrice, pl.priceUsd, PLANS[tier].XAF[period]);
          var own = {};
          try { own = pl.typePrices ? JSON.parse(pl.typePrices) : {}; } catch (e) { own = {}; }
          Object.keys(own).forEach(function (type) {
            if (!TYPE_FAMILY[type]) return;
            var o = own[type] || {};
            var x = o.basePrice != null ? o.basePrice : pl.basePrice;
            var u = o.priceUsd != null ? o.priceUsd : (o.basePrice != null ? usdOf(x, null, PLANS[tier].XAF[period]) : t.plan.USD[period]);
            var tt = t.types[type] || (t.types[type] = { USD: {}, XAF: {} });
            tt.XAF[period] = Math.round(x);
            tt.USD[period] = u;
          });
        });
        // Fill any period or type left out with the plan's own price
        Object.keys(live).forEach(function (tier) {
          var t = live[tier];
          ['monthly', 'yearly'].forEach(function (period) {
            ['USD', 'XAF'].forEach(function (cur) {
              if (t.plan[cur][period] == null) t.plan[cur][period] = PLANS[tier][cur][period];
              Object.keys(t.types).forEach(function (type) {
                if (t.types[type][cur][period] == null) t.types[type][cur][period] = t.plan[cur][period];
              });
            });
          });
        });
        if (Object.keys(live).length) { LIVE = live; updatePricing(); }
      })
      .catch(function () { /* keep the static prices */ });
  }

  function setBilling(billing) {
    if (billing !== 'monthly' && billing !== 'yearly') return;
    activeBilling = billing;
    updatePricing();
  }

  document.querySelectorAll('.billing-toggle').forEach(function (toggle) {
    var sw = toggle.querySelector('.toggle-switch');
    if (sw) {
      sw.addEventListener('click', function () {
        setBilling(activeBilling === 'yearly' ? 'monthly' : 'yearly');
      });
    }
    toggle.querySelectorAll('[data-billing]').forEach(function (label) {
      label.addEventListener('click', function () { setBilling(label.dataset.billing); });
    });
    // The "2 months free" badge belongs to the yearly option; visitors click it too
    var badge = toggle.querySelector('.yearly-badge');
    if (badge) badge.addEventListener('click', function () { setBilling('yearly'); });
  });

  function applyCountryPricing(geo) {
    if (!geo || !geo.country_code) return;
    var currency = geo.country_code === 'CM' ? 'XAF' : 'USD';
    if (currency === activeCurrency) return;
    activeCurrency = currency;
    updatePricing();
  }

  updatePricing();
  loadLivePrices();

  // Multilingual meta descriptions for the machine-translated homepage only
  const seoData = {
      'fr': { desc: "LoungeOS est un logiciel de caisse et de gestion pour restaurants, bars, hôtels, boutiques et supermarchés : ventes, stocks, dépenses, comptabilité et Mobile Money. Essai gratuit de 14 jours." },
      'es': { desc: "LoungeOS es un sistema de punto de venta y gestión para restaurantes, bares, hoteles, tiendas y supermercados: ventas, inventario, gastos y contabilidad. Prueba gratuita de 14 días." },
      'de': { desc: "LoungeOS ist ein Kassen- und Verwaltungssystem für Restaurants, Bars, Hotels, Geschäfte und Supermärkte: Verkauf, Lager, Ausgaben und Buchhaltung. 14 Tage kostenlos testen." },
      'zh-CN': { desc: "LoungeOS是适用于餐厅、酒吧、酒店、零售店和超市的收银与管理系统：销售、库存、支出和会计。14天免费试用。" },
      'ar': { desc: "LoungeOS نظام نقاط بيع وإدارة للمطاعم والحانات والفنادق والمتاجر والسوبرماركت: المبيعات والمخزون والمصروفات والمحاسبة. تجربة مجانية لمدة 14 يومًا." },
      'hi': { desc: "LoungeOS रेस्तरां, बार, होटल, दुकानों और सुपरमार्केट के लिए POS और प्रबंधन सिस्टम है: बिक्री, इन्वेंट्री, खर्च और अकाउंटिंग। 14 दिन का मुफ्त ट्रायल।" },
      'pt': { desc: "LoungeOS é um sistema de PDV e gestão para restaurantes, bares, hotéis, lojas e supermercados: vendas, estoque, despesas e contabilidade. Teste grátis de 14 dias." },
      'ru': { desc: "LoungeOS — кассовая система и система управления для ресторанов, баров, отелей, магазинов и супермаркетов: продажи, склад, расходы и учёт. 14 дней бесплатно." },
      'ja': { desc: "LoungeOSはレストラン、バー、ホテル、小売店、スーパー向けのPOS・管理システムです。販売、在庫、経費、会計。14日間無料トライアル。" }
  };

  function updateDynamicSEO(lang) {
      if (pagePath !== '/' && pagePath !== '/index.html') return;
      if (!seoData[lang]) return;
      document.documentElement.lang = lang;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.content = seoData[lang].desc;
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.content = seoData[lang].desc;
  }

  /* ---------- 3b. LOCATION & LANGUAGE SUGGESTIONS ---------- */
  var COUNTRY_BANNERS = {
    CM: { en: ['Running a business in Cameroon? FCFA prices, MTN MoMo and Orange Money', '/cameroon/'],
          fr: ['Vous êtes au Cameroun ? Tarifs en FCFA, MTN MoMo et Orange Money', '/fr/cameroun/'] },
    NG: { en: ['In Nigeria? See how LoungeOS works for Nigerian businesses', '/nigeria/'] },
    GH: { en: ['In Ghana? See how LoungeOS records MoMo payments', '/ghana/'] },
    ZA: { en: ['In South Africa? See how LoungeOS handles load-shedding', '/south-africa/'] },
    CI: { fr: ["Vous êtes en Côte d'Ivoire ? LoungeOS pour maquis, restaurants, boutiques et supermarchés", '/fr/cote-divoire/'] },
    SN: { fr: ['Vous êtes au Sénégal ? LoungeOS pour restaurants, boutiques et commerces', '/fr/senegal/'] }
  };
  var FRANCOPHONE = ['CM', 'CI', 'SN', 'GA', 'CG', 'CD', 'TD', 'CF', 'GQ', 'BJ', 'TG', 'BF', 'ML', 'NE', 'GN',
    'MG', 'DJ', 'KM', 'BI', 'RW', 'MR', 'FR', 'BE', 'CH', 'LU', 'MC', 'HT'];

  function storageGet(store, key) { try { return window[store].getItem(key); } catch (e) { return null; } }
  function storageSet(store, key, val) { try { window[store].setItem(key, val); } catch (e) {} }

  function showBanner(text, href, linkText) {
    if (document.querySelector('.locale-banner')) return;
    var b = document.createElement('div');
    b.className = 'locale-banner';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', pageLang === 'fr' ? 'Suggestion' : 'Suggestion for your location');
    var span = document.createElement('span');
    span.textContent = text;
    var a = document.createElement('a');
    a.href = href;
    a.textContent = linkText;
    var close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', pageLang === 'fr' ? 'Fermer' : 'Close');
    close.textContent = '×';
    close.addEventListener('click', function () {
      b.remove();
      storageSet('localStorage', 'loBannerDismissed', String(Date.now()));
    });
    b.appendChild(span); b.appendChild(a); b.appendChild(close);
    // Wait until the visitor scrolls past the hero, so the banner never covers its buttons
    whenScrolled(function () {
      if (!document.querySelector('.locale-banner')) document.body.appendChild(b);
    });
  }

  function whenScrolled(fn) {
    function past() { return window.scrollY > window.innerHeight * 0.4; }
    if (past()) return fn();
    function onScroll() {
      if (!past()) return;
      window.removeEventListener('scroll', onScroll);
      fn();
    }
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function suggestLocale(geo) {
    var dismissed = parseInt(storageGet('localStorage', 'loBannerDismissed') || '0', 10);
    if (dismissed && Date.now() - dismissed < 7 * 864e5) return false;
    var country = geo.country_code;
    var browserLang = (navigator.language || '').slice(0, 2).toLowerCase();
    var wantsFr = browserLang === 'fr' || (FRANCOPHONE.indexOf(country) > -1 && browserLang !== 'en');
    var frAlt = document.querySelector('link[rel="alternate"][hreflang="fr"]');
    if (pageLang === 'en' && wantsFr && frAlt) {
      showBanner('Ce site existe en français.', frAlt.getAttribute('href'), 'Voir la version française');
      return true;
    }
    // Not on the pricing pages: they already show the visitor's currency
    var landing = /^\/(index\.html)?$|^\/fr\/$|^\/features\/$|^\/fr\/fonctionnalites\/|^\/download\/|^\/fr\/telecharger\//.test(pagePath);
    if (!landing) return false;
    var cfg = COUNTRY_BANNERS[country];
    var pick = cfg && (pageLang === 'fr' ? (cfg.fr || cfg.en) : (cfg.en || cfg.fr));
    if (!pick && geo.continent_code === 'AF') {
      pick = pageLang === 'fr' ? ['En Afrique ? Mobile Money et vente hors ligne', '/fr/afrique/'] : ['In Africa? See mobile money and offline selling', '/africa/'];
    }
    if (pick && pick[1] !== pagePath) {
      showBanner(pick[0], pick[1], pageLang === 'fr' ? 'Voir →' : 'See →');
      return true;
    }
    return false;
  }

  function onGeo(data) {
    applyCountryPricing(data);

    // Auto-language: real French pages first, machine translation otherwise
    // (always overridden by an explicit ?lang= parameter).
    var primaryLang = paramLang;
    if (!primaryLang && data.languages) {
      primaryLang = data.languages.split(',')[0].split('-')[0];
      if (primaryLang === 'zh') primaryLang = 'zh-CN';
    }
    var suggested = suggestLocale(data);
    var hasRealFrench = !!document.querySelector('link[rel="alternate"][hreflang="fr"]');
    var autoAllowed = paramLang || (!document.documentElement.hasAttribute('data-no-autolang') &&
      !(primaryLang === 'fr' && (hasRealFrench || suggested)));

    var supportedLangs = ['en', 'fr', 'es', 'de', 'zh-CN', 'ar', 'hi', 'pt', 'ru', 'ja'];
    if (autoAllowed && primaryLang && primaryLang !== pageLang && supportedLangs.includes(primaryLang)) {
      var selectField = document.getElementById("customLangSelect");
      if (selectField && selectField.value !== primaryLang && (!storageGet('sessionStorage', 'langAutoSet') || paramLang)) {
        selectField.value = primaryLang;
        storageSet('sessionStorage', 'langAutoSet', 'true');
        // Wait for Google Translate script to be ready
        setTimeout(function() {
          if (typeof changeLanguage === 'function') {
            changeLanguage(primaryLang);
            updateDynamicSEO(primaryLang);
          }
        }, 1000);
      }
    }
  }

  // Detect the visitor's country for the currency (FCFA in Cameroon, US$ elsewhere),
  // the language and local pages.
  // Skipped for crawlers so search engines index each page as published.
  var urlParams = new URLSearchParams(window.location.search);
  var paramLang = urlParams.get('lang');

  if (!isBot) {
    var cachedGeo = storageGet('sessionStorage', 'loGeo');
    if (cachedGeo) {
      try { onGeo(JSON.parse(cachedGeo)); } catch (e) {}
    } else {
      fetch('https://ipapi.co/json/')
        .then(function(response) { return response.json(); })
        .then(function(data) {
          if (data && !data.error) {
            storageSet('sessionStorage', 'loGeo', JSON.stringify({
              country_code: data.country_code, continent_code: data.continent_code,
              languages: data.languages
            }));
            onGeo(data);
          }
        })
        // Lookup blocked or unavailable: keep the default currency and language
        .catch(function () {});
    }
  }


  /* ---------- 4. FAQ ACCORDION ---------- */
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = this.parentElement;
      var wasOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(function (faq) {
        faq.classList.remove('open');
      });

      // Toggle current
      if (!wasOpen) {
        item.classList.add('open');
      }
    });
  });


  /* ---------- 5. SCROLL ANIMATIONS ---------- */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything
    document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }


  /* ---------- 6. SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      // getElementById, not querySelector: ids like "5-setup" are valid in HTML
      // but not as CSS selectors, and querySelector throws on them.
      var target = null;
      try { target = document.getElementById(decodeURIComponent(targetId.slice(1))); } catch (err) { target = null; }
      if (target) {
        e.preventDefault();
        var navHeight = document.querySelector('.navbar').offsetHeight || 56;
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---------- 7. LIGHTBOX FOR SCREENSHOTS ---------- */
  const modal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const btnClose = document.getElementById('lightboxClose');
  const btnNext = document.getElementById('lightboxNext');
  const btnPrev = document.getElementById('lightboxPrev');

  if (modal && lightboxImg) {
    // Collect all unique images
    const images = Array.from(document.querySelectorAll('.carousel-track .carousel-img'));
    
    // We only need the first half (since we duplicated them for the infinite loop)
    const uniqueImages = images.slice(0, images.length / 2).map(img => img.dataset.full || img.src);
    let currentIndex = 0;

    function openModal(index) {
      currentIndex = index;
      lightboxImg.src = uniqueImages[currentIndex];
      modal.showModal();
    }

    function closeModal() {
      modal.close();
      lightboxImg.src = '';
    }

    function showNext() {
      currentIndex = (currentIndex + 1) % uniqueImages.length;
      lightboxImg.src = uniqueImages[currentIndex];
    }

    function showPrev() {
      currentIndex = (currentIndex - 1 + uniqueImages.length) % uniqueImages.length;
      lightboxImg.src = uniqueImages[currentIndex];
    }

    // Attach click events to all images in the carousel
    images.forEach((img, idx) => {
      img.addEventListener('click', () => {
        // Map the clicked image index back to the unique array index
        const mappedIndex = idx % uniqueImages.length;
        openModal(mappedIndex);
      });
    });

    btnClose.addEventListener('click', closeModal);
    btnNext.addEventListener('click', showNext);
    btnPrev.addEventListener('click', showPrev);

    // Close when clicking outside the image
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('lightbox-content')) {
        closeModal();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!modal.open) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    });
  }

})();

/* ---------- 7b. LANGUAGE MENU ----------
   The native <select id="customLangSelect"> stays in the page (it holds the value
   and works without JavaScript) but is hidden behind a branded button and menu in
   the style of the Product and Solutions menus. English and French are real pages;
   the others are machine translated. */
(function () {
  var select = document.getElementById('customLangSelect');
  if (!select || select.dataset.enhanced) return;
  select.dataset.enhanced = '1';
  var wrap = select.closest('.lang-selector');
  var fr = (document.documentElement.lang || 'en').toLowerCase().indexOf('fr') === 0;
  var CODES = { en: 'EN', fr: 'FR', es: 'ES', de: 'DE', 'zh-CN': 'ZH', ar: 'AR', hi: 'HI', pt: 'PT', ru: 'RU', ja: 'JA' };
  var MAIN = ['en', 'fr'];

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-btn';
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', select.getAttribute('aria-label') || 'Language');
  var globe = wrap.querySelector('svg');
  if (globe) btn.appendChild(globe);
  var label = document.createElement('span');
  label.className = 'lang-btn-label';
  btn.appendChild(label);

  var menu = document.createElement('div');
  menu.className = 'lang-menu';
  menu.setAttribute('role', 'listbox');
  menu.id = 'langMenu';
  menu.hidden = true;
  btn.setAttribute('aria-controls', menu.id);

  function addGroup(title) {
    var h = document.createElement('p');
    h.className = 'lang-menu-title';
    h.textContent = title;
    menu.appendChild(h);
  }
  var items = [];
  function addItem(opt) {
    var it = document.createElement('button');
    it.type = 'button';
    it.className = 'lang-item';
    it.setAttribute('role', 'option');
    it.dataset.value = opt.value;
    it.innerHTML = '<span class="lang-code"></span><span class="lang-name"></span>';
    it.querySelector('.lang-code').textContent = CODES[opt.value] || opt.value.toUpperCase();
    it.querySelector('.lang-name').textContent = opt.textContent;
    it.addEventListener('click', function () { choose(opt.value); });
    menu.appendChild(it);
    items.push(it);
  }
  var opts = Array.prototype.slice.call(select.options);
  opts.filter(function (o) { return MAIN.indexOf(o.value) >= 0; }).forEach(addItem);
  var others = opts.filter(function (o) { return MAIN.indexOf(o.value) < 0; });
  if (others.length) {
    addGroup(fr ? 'Traduction automatique' : 'Machine translated');
    others.forEach(addItem);
  }

  select.classList.add('lang-native');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  wrap.classList.add('enhanced');
  wrap.appendChild(btn);
  wrap.appendChild(menu);

  function sync() {
    var v = select.value;
    label.textContent = CODES[v] || v.toUpperCase();
    items.forEach(function (it) {
      var on = it.dataset.value === v;
      it.classList.toggle('active', on);
      it.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }
  function open() {
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    var cur = menu.querySelector('.lang-item.active') || items[0];
    if (cur) cur.focus();
  }
  function close(focusBtn) {
    if (menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (focusBtn) btn.focus();
  }
  function choose(v) {
    close(true);
    if (v === select.value) return;
    select.value = v;
    sync();
    if (typeof window.changeLanguage === 'function') window.changeLanguage(v);
  }
  btn.addEventListener('click', function () { menu.hidden ? open() : close(); });
  menu.addEventListener('keydown', function (e) {
    var i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (items[i + 1] || items[0]).focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); (items[i - 1] || items[items.length - 1]).focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); close(true); }
    else if (e.key === 'Tab') close();
  });
  btn.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' && menu.hidden) { e.preventDefault(); open(); }
  });
  document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
  select.addEventListener('change', sync);
  // app.js may set the value itself (auto language); keep the label in step
  var last = select.value;
  setInterval(function () { if (select.value !== last) { last = select.value; sync(); } }, 500);
  sync();
})();

/* ---------- 8. CUSTOM GOOGLE TRANSLATE ---------- */
window.changeLanguage = function(lang) {
    if (lang === 'fr') {
        var fr = document.querySelector('link[rel="alternate"][hreflang="fr"]');
        if (fr && fr.href && fr.href !== location.href) { location.href = fr.href; return; }
    }
    if (lang === 'en' && document.documentElement.lang === 'fr') {
        var en = document.querySelector('link[rel="alternate"][hreflang="en"]');
        if (en && en.href) { location.href = en.href; return; }
    }
    var selectField = document.querySelector(".goog-te-combo");
    if (selectField) {
        selectField.value = lang;
        selectField.dispatchEvent(new Event('change'));
        // Aggressively remove the Google Translate banner after translation
        setTimeout(function() { hideGoogleTranslateBanner(); }, 100);
        setTimeout(function() { hideGoogleTranslateBanner(); }, 500);
        setTimeout(function() { hideGoogleTranslateBanner(); }, 1500);
    } else {
        // If google translate script is still loading, try again
        setTimeout(function() {
            window.changeLanguage(lang);
        }, 500);
    }
};

function hideGoogleTranslateBanner() {
    // Remove the banner frame
    var banners = document.querySelectorAll('.skiptranslate');
    banners.forEach(function(el) {
        if (el.tagName === 'DIV' || el.tagName === 'IFRAME') {
            el.style.display = 'none';
            el.style.height = '0';
            el.style.visibility = 'hidden';
        }
    });
    // Also target iframes injected by Google
    var iframes = document.querySelectorAll('iframe.goog-te-banner-frame, iframe.goog-te-menu-frame');
    iframes.forEach(function(iframe) {
        iframe.style.display = 'none';
        iframe.style.height = '0';
        iframe.style.visibility = 'hidden';
    });
    // Fix body position that Google Translate shifts
    document.body.style.top = '0px';
    document.body.style.position = 'static';
}

// Run banner cleanup on page load and continuously watch for it
var gtCleanupScheduled = false;
var gtBannerObserver = new MutationObserver(function() {
    if (gtCleanupScheduled) return;
    gtCleanupScheduled = true;
    requestAnimationFrame(function() {
        gtCleanupScheduled = false;
        hideGoogleTranslateBanner();
    });
});
gtBannerObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });

// --- WhatsApp chat button ---
// One button on every page that opens a WhatsApp chat with the LoungeOS team,
// with a first message in the page's language.
(function () {
  if (document.querySelector('.wa-float')) return;
  var fr = (document.documentElement.lang || '').slice(0, 2) === 'fr';
  var text = fr
    ? 'Bonjour, je souhaite en savoir plus sur LoungeOS. (Page : ' + location.pathname + ')'
    : 'Hello, I would like to know more about LoungeOS. (Page: ' + location.pathname + ')';
  var a = document.createElement('a');
  a.className = 'wa-float';
  a.href = 'https://wa.me/237689699688?text=' + encodeURIComponent(text);
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', fr ? 'Discuter avec nous sur WhatsApp' : 'Chat with us on WhatsApp');
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.44-5.02c0-5.21 4.24-9.45 9.46-9.45a9.4 9.4 0 0 1 6.68 2.77 9.39 9.39 0 0 1 2.77 6.69c0 5.21-4.24 9.45-9.46 9.45zm8.04-17.49A11.3 11.3 0 0 0 12.05.67C5.78.67.68 5.77.68 12.04c0 2 .52 3.96 1.52 5.68L.58 23.33l5.74-1.5a11.33 11.33 0 0 0 5.72 1.46h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.89-3.33-8.04z"/></svg><span>WhatsApp</span>';
  document.body.appendChild(a);
})();

// --- Click tracking (every link and button) ---
// Full list and setup steps: seo/tracking-events.md
// Each click on a link or button sends one named event to Google Analytics
// and the same name to Microsoft Clarity (custom event):
//   start_trial, book_demo, whatsapp_click, phone_click, email_click,
//   download_windows, download_mac, download_android, download_page_click,
//   pricing_click, plan_select, language_switch, nav_click, footer_click,
//   guide_click, outbound_click, internal_click, button_click
// Trial, demo and contact clicks also send generate_lead (method = trial,
// demo, whatsapp, phone or email). Page events: pricing_view (pricing page
// opened or the home pricing section seen) and compare_view (comparison pages).
// Every event carries placement (where on the page, e.g. hero, nav, footer,
// pricing, sticky_bar), page_path, page_lang, click_id, link_text and link_url;
// home_variant is added to every event by the home page test.
// Analytics and Clarity only run once the visitor accepts the cookie banner.
(function () {
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  function send(name, params) {
    params = Object.assign({ page_path: location.pathname, page_lang: lang }, params || {});
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {}
    try { if (typeof window.clarity === 'function') window.clarity('event', name); } catch (e) {}
  }
  window.loTrack = send;
  function where(el) {
    var tracked = el.closest('[data-track-area]');
    if (tracked) return tracked.getAttribute('data-track-area');
    if (el.closest('.hero, .page-hero')) return 'hero';
    var box = el.closest('section[id], nav, footer, header, aside');
    if (!box) return 'page';
    return box.id || (box.className && String(box.className).split(' ')[0]) || box.tagName.toLowerCase();
  }
  function eventFor(el, href) {
    if (el.getAttribute('data-track') === 'book_demo') return ['book_demo', 'demo'];
    if (/^https:\/\/app\.loungeos\.app/.test(href)) return ['start_trial', 'trial'];
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)/.test(href)) return ['whatsapp_click', 'whatsapp'];
    if (/^tel:/.test(href)) return ['phone_click', 'phone'];
    if (/^mailto:/.test(href)) return ['email_click', 'email'];
    if (/releases\/(latest\/)?download\//.test(href)) {
      var f = href.split('/').pop();
      return [/\.exe$/.test(f) ? 'download_windows' : /\.dmg$/.test(f) ? 'download_mac' : /\.apk$/.test(f) ? 'download_android' : 'download_other'];
    }
    if (/^\/(fr\/telecharger|download)\//.test(href)) return ['download_page_click'];
    if (/^\/(fr\/tarifs|pricing)\//.test(href)) return ['pricing_click'];
    if (el.closest('.lang-switch, .language-selector, .lang-menu, #langMenu, [data-lang-option]') || (el.hasAttribute('hreflang') && el.getAttribute('hreflang') !== lang)) return ['language_switch'];
    if (el.closest('footer')) return ['footer_click'];
    if (el.closest('nav, .nav-menu, .mobile-menu')) return ['nav_click'];
    if (/^\/(fr\/)?blog\//.test(href)) return ['guide_click'];
    if (/^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?loungeos\.app/.test(href)) return ['outbound_click'];
    if (href && href.charAt(0) !== '#') return ['internal_click'];
    return ['button_click'];
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a[href], button, [role="button"], summary');
    if (!el) return;
    var href = el.getAttribute('href') || '';
    var ev = eventFor(el, href);
    var params = {
      click_id: el.id || el.getAttribute('data-track') || '',
      link_text: (el.textContent || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 80),
      link_url: href.slice(0, 200),
      placement: where(el)
    };
    send(ev[0], params);
    if (ev[0] === 'start_trial') {
      var card = el.closest('.pricing-card, .plan-card, .plan, [data-plan]');
      if (card) {
        var h = card.querySelector('h3, h2, .plan-name');
        send('plan_select', Object.assign({ plan: card.getAttribute('data-plan') || (h ? h.textContent.trim().slice(0, 40) : '') }, params));
      }
    }
    if (ev[1]) send('generate_lead', Object.assign({ method: ev[1] }, params));
  }, true);
  // Language menu (it calls window.changeLanguage)
  var change = window.changeLanguage;
  if (typeof change === 'function') {
    window.changeLanguage = function (to) {
      send('language_switch', { language: to, placement: 'language_menu' });
      return change.apply(this, arguments);
    };
  }
  // Page events
  if (/^\/(fr\/tarifs|pricing)\/$/.test(location.pathname)) send('pricing_view', { placement: 'pricing_page' });
  if (/^\/(fr\/)?(compare|comparer|comparatif)\//.test(location.pathname)) send('compare_view', { placement: 'compare_page' });
  var pricing = document.getElementById('pricing') || document.getElementById('tarifs');
  if (pricing && 'IntersectionObserver' in window) {
    var seen = false, io = new IntersectionObserver(function (list) {
      if (!seen && list[0].isIntersecting) { seen = true; send('pricing_view', { placement: 'home_pricing' }); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(pricing);
  }
})();

// --- Sticky bar on phones ---
// After the visitor scrolls past the first screen, phones show a bar at the
// bottom with the free trial and WhatsApp. Clicks are tracked with
// placement = sticky_bar.
(function () {
  if (document.querySelector('.sticky-cta')) return;
  var fr = (document.documentElement.lang || '').slice(0, 2) === 'fr';
  var bar = document.createElement('div');
  bar.className = 'sticky-cta';
  bar.setAttribute('data-track-area', 'sticky_bar');
  bar.setAttribute('aria-label', fr ? 'Essai gratuit et démo' : 'Free trial and demo');
  bar.innerHTML = '<a class="btn btn-primary" id="stickyTrialBtn" href="https://app.loungeos.app/login">' + (fr ? 'Essai gratuit' : 'Start free trial') + '</a>'
    + '<a class="btn btn-secondary" id="stickyDemoBtn" data-track="book_demo" target="_blank" rel="noopener" href="https://wa.me/237689699688?text='
    + encodeURIComponent(fr ? 'Bonjour, je souhaite réserver une démo gratuite de LoungeOS.' : 'Hello, I would like to book a free LoungeOS demo.') + '">' + (fr ? 'Démo gratuite' : 'Free demo') + '</a>';
  document.body.appendChild(bar);
  var shown = false;
  function check() {
    var on = window.innerWidth <= 768 && window.scrollY > window.innerHeight * 0.9;
    if (on !== shown) { shown = on; document.body.classList.toggle('has-sticky-cta', on); }
  }
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  check();
})();

// --- Article engagement tracking ---
// On blog articles (the <article data-article> wrapper), sends Google Analytics
// events and Microsoft Clarity tags so each guide's reading can be measured:
// scroll depth (25/50/75/90), table of contents clicks, links to other guides,
// call-to-action views, FAQ section views and time spent reading. Every event
// carries article, article_lang and article_category. Clarity gets the same
// as custom tags and events. Both only run once the visitor has given consent,
// as the cookie banner decides what loads.
(function () {
  var art = document.querySelector('article[data-article]');
  if (!art) return;
  var info = {
    article: art.getAttribute('data-article'),
    article_lang: art.getAttribute('data-lang') || document.documentElement.lang || '',
    article_category: art.getAttribute('data-category') || ''
  };
  function send(name, extra) {
    var params = Object.assign({ page_path: location.pathname }, info, extra || {});
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {}
    try { if (typeof window.clarity === 'function') window.clarity('event', name); } catch (e) {}
  }
  try {
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'article', info.article);
      window.clarity('set', 'article_lang', info.article_lang);
      if (info.article_category) window.clarity('set', 'article_category', info.article_category);
    }
  } catch (e) {}

  // Scroll depth, measured on the article itself, each mark sent once
  var marks = [25, 50, 75, 90], sent = {};
  function depth() {
    var r = art.getBoundingClientRect();
    var seen = Math.min(r.height, Math.max(0, window.innerHeight - r.top));
    var pct = r.height > 0 ? Math.round(seen / r.height * 100) : 0;
    marks.forEach(function (m) {
      if (pct >= m && !sent[m]) { sent[m] = 1; send('article_scroll', { percent_scrolled: m }); }
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    setTimeout(function () { ticking = false; depth(); }, 250);
  }, { passive: true });
  depth();

  // Clicks inside the article and the related guides below it
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var text = (a.textContent || '').trim().slice(0, 60);
    if (a.closest('[data-track="toc"]')) {
      send('toc_click', { section: href.replace('#', ''), link_text: text });
    } else if (a.closest('[data-track="related"]')) {
      send('related_click', { link_url: href, link_text: text });
    } else if (a.closest('[data-track="cta"]')) {
      send('guide_cta', { link_url: href, link_text: text });
    } else if (art.contains(a) && href.charAt(0) === '/') {
      send('internal_link_click', { link_url: href, link_text: text });
    } else if (art.contains(a) && /^https?:/.test(href)) {
      send('outbound_click', { link_url: href, link_text: text });
    }
  }, true);
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d && d.matches && d.matches('[data-track="toc"]')) send('toc_toggle', { open: d.open ? 'yes' : 'no' });
  }, true);

  // Things coming into view: the call to action box and the FAQ section
  if ('IntersectionObserver' in window) {
    var faq = document.getElementById('frequently-asked-questions') || document.getElementById('questions-frequentes');
    var watch = [].slice.call(document.querySelectorAll('[data-track="cta"], [data-track="related"]'));
    if (faq) { faq.setAttribute('data-track', 'faq'); watch.push(faq); }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        send(en.target.getAttribute('data-track') + '_view');
      });
    }, { threshold: 0.5 });
    watch.forEach(function (el) { io.observe(el); });
  }

  // Time spent reading: 30s, 60s, 120s and 300s with the tab visible
  var active = 0, steps = [30, 60, 120, 300], done = {};
  setInterval(function () {
    if (document.visibilityState !== 'visible') return;
    active += 5;
    steps.forEach(function (s) {
      if (active >= s && !done[s]) { done[s] = 1; send('article_read_time', { seconds: s }); }
    });
  }, 5000);
})();

// --- Setup help after a download ---
// When someone downloads an app, the download starts as usual and a card offers
// help with installing and setting up: a big WhatsApp button, or "No thanks".
// "No thanks" hides it for the rest of the visit. Text follows the page language.
(function () {
  var fr = (document.documentElement.lang || '').slice(0, 2) === 'fr';
  var T = fr ? {
    title: "Besoin d'aide pour installer ou configurer LoungeOS ?",
    body: "Écrivez-nous sur WhatsApp au +237 689 699 688 ou appelez le même numéro. Nous vous aidons en français et en anglais : installation des applications, assistant de configuration, menu ou produits, imprimantes et comptes du personnel.",
    yes: "J'ai besoin d'aide pour installer et configurer",
    no: "Non merci, je m'en occupe",
    call: "Ou appelez le +237 689 699 688",
    close: 'Fermer',
    pill: "Besoin d'aide pour l'installation ?",
    msg: function (p) { return "Bonjour, je viens de télécharger LoungeOS" + (p ? ' pour ' + p : '') + " et j'ai besoin d'aide pour l'installer et le configurer pour mon commerce."; }
  } : {
    title: 'Need help installing or setting up LoungeOS?',
    body: 'Message us on WhatsApp +237 689 699 688 or call the same number. We help in English and French with installing the apps, the setup wizard, your menu or products, printers and staff accounts.',
    yes: 'I need help installing and configuring',
    no: "No thanks, I've got it covered",
    call: 'Or call +237 689 699 688',
    close: 'Close',
    pill: 'Need help installing?',
    msg: function (p) { return 'Hello, I just downloaded LoungeOS' + (p ? ' for ' + p : '') + ' and I need help installing and setting it up for my business.'; }
  };
  var KEY = 'loungeos-setup-help-dismissed';
  function dismissed() { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function platformOf(file) {
    if (/\.exe$/i.test(file)) return 'Windows';
    if (/\.dmg$/i.test(file)) return 'Mac';
    if (/\.apk$/i.test(file)) return 'Android';
    return '';
  }
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {}
  }
  var card = null;
  function close(remember) {
    if (!card) return;
    if (remember) { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }
    card.remove();
    card = null;
    document.removeEventListener('keydown', onKey);
  }
  function onKey(e) { if (e.key === 'Escape') close(false); }
  function show(platform, force) {
    if (card || (!force && dismissed())) return;
    card = document.createElement('div');
    card.className = 'setup-help-toast';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-live', 'polite');
    card.setAttribute('aria-labelledby', 'setupHelpTitle');
    var wa = 'https://wa.me/237689699688?text=' + encodeURIComponent(T.msg(platform));
    card.innerHTML =
      '<button type="button" class="setup-help-close" aria-label="' + T.close + '">&times;</button>' +
      '<p class="setup-help-title" id="setupHelpTitle"></p>' +
      '<p class="setup-help-body"></p>' +
      '<a class="setup-help-yes" target="_blank" rel="noopener"></a>' +
      '<a class="setup-help-call" href="tel:+237689699688"></a>' +
      '<button type="button" class="setup-help-no"></button>';
    card.querySelector('.setup-help-title').textContent = T.title;
    card.querySelector('.setup-help-body').textContent = T.body;
    var yes = card.querySelector('.setup-help-yes');
    yes.textContent = T.yes;
    yes.href = wa;
    card.querySelector('.setup-help-call').textContent = T.call;
    card.querySelector('.setup-help-no').textContent = T.no;
    yes.addEventListener('click', function () {
      track('setup_help_click', { method: 'whatsapp', platform: platform || 'other', page_path: location.pathname });
      close(true);
    });
    card.querySelector('.setup-help-call').addEventListener('click', function () {
      track('setup_help_click', { method: 'phone', platform: platform || 'other', page_path: location.pathname });
    });
    card.querySelector('.setup-help-no').addEventListener('click', function () {
      track('setup_help_declined', { platform: platform || 'other', page_path: location.pathname });
      close(true);
    });
    card.querySelector('.setup-help-close').addEventListener('click', function () { close(false); });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(card);
    setTimeout(function () { if (yes) yes.focus({ preventScroll: true }); }, 50);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!/releases\/(latest\/)?download\//.test(href)) return;
    // The download continues normally; the card appears on top of the page.
    show(platformOf(href.split('/').pop()));
  });

  // Small button that is always there, just above the privacy (cookie) button
  // in the bottom-left corner. It opens the same card, even after "No thanks".
  // Not on the careers pages: install help means nothing to job applicants
  if (!document.querySelector('.setup-help-pill') && !/^\/(fr\/carrieres|careers)\//.test(location.pathname)) {
    var pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'setup-help-pill';
    pill.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg><span></span>';
    pill.querySelector('span').textContent = T.pill;
    pill.addEventListener('click', function () {
      track('setup_help_open', { source: 'pill', page_path: location.pathname });
      if (card) { close(false); return; }
      show('', true);
    });
    document.body.appendChild(pill);
  }
})();

// --- Website chat (Dayline AI assistant) ---
// Loads the Dayline chat widget after the visitor's first interaction (or after a few
// seconds) so it never slows the first paint. The widget keeps its own state in
// localStorage and sets no cookies. Opening it is tracked as `chat_open` in GA4,
// Clarity and Bing.
(function () {
  var WIDGET_KEY = 'dlw_b29IYQzXCutR_OYKcH6lkCl77pub3u9oIRaOjC6_VsA';
  var SRC = 'https://dayline.social/app/chat-widget.js';
  if (!WIDGET_KEY || WIDGET_KEY.indexOf('dlw_') !== 0) return;
  if (window.DaylineChat || document.querySelector('script[data-dayline-chat]')) return;
  var started = false;
  var events = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
  function track(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {}
    try { if (typeof window.clarity === 'function') window.clarity('event', name); } catch (e) {}
    try { window.uetq = window.uetq || []; window.uetq.push('event', name, { event_category: 'chat', event_label: params && params.page_path }); } catch (e) {}
  }
  function watch(tries) {
    var host = document.querySelector('[data-dayline-chat-root]');
    if (!host || !host.shadowRoot) {
      if (tries < 40) setTimeout(function () { watch(tries + 1); }, 250);
      return;
    }
    document.body.classList.add('has-dayline-chat');
    var css = document.createElement('style');
    css.textContent = '.root{bottom:var(--lo-chat-bottom,20px)!important}' +
      '@media (max-width:768px){.teaser{display:none!important}}';
    host.shadowRoot.appendChild(css);
    var root = host.shadowRoot.querySelector('.root');
    if (!root) return;
    var open = root.classList.contains('is-open');
    new MutationObserver(function () {
      var now = root.classList.contains('is-open');
      if (now && !open) track('chat_open', { page_path: location.pathname, chat_provider: 'dayline' });
      open = now;
      document.body.classList.toggle('dayline-chat-open', now);
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
  }
  function start() {
    if (started) return;
    started = true;
    events.forEach(function (ev) { window.removeEventListener(ev, start, true); });
    var s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.setAttribute('data-dayline-chat', WIDGET_KEY);
    s.onload = function () { watch(0); };
    document.body.appendChild(s);
  }
  events.forEach(function (ev) { window.addEventListener(ev, start, { capture: true, passive: true, once: true }); });
  setTimeout(start, 4000);
})();

// --- Job application form (careers pages) ---
// Checks every field as people fill it in and shows the problem under the
// field, in the page's language (messages come from the form's data-msgs).
// Then sends the form, CV included, to account.loungeos.app, which emails it
// to info@sigalix.com and sends the applicant a confirmation.
(function () {
  var form = document.querySelector('form[data-apply]');
  if (!form) return;
  var M = {};
  try { M = JSON.parse(form.getAttribute('data-msgs') || '{}'); } catch (e) {}
  var btn = form.querySelector('button[type="submit"]');
  var label = btn.innerHTML;
  var banner = form.querySelector('.apply-error');
  var done = document.getElementById('apply-done');
  var closed = new Date(form.getAttribute('data-deadline') + 'T23:59:59+01:00') < new Date();
  var opened = Date.now(); // the server refuses posts sent within seconds of opening (bots)
  var touched = {};
  var DOC = /\.(pdf|docx?)$/i;

  function fmt(msg, vars) {
    return String(msg || '').replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] != null ? vars[k] : ''; });
  }
  function slot(name) {
    var id = 'ap-' + name + '-err';
    var el = document.getElementById(id);
    if (el) return el;
    var input = form.elements[name];
    if (!input) return null;
    var box = input.closest('.apply-links') ? input : (input.closest('.apply-field') || input.closest('.apply-consent'));
    el = document.createElement('p');
    el.className = 'apply-msg';
    el.id = id;
    el.hidden = true;
    if (box === input) input.insertAdjacentElement('afterend', el);
    else box.appendChild(el);
    var by = (input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (by.indexOf(id) < 0) input.setAttribute('aria-describedby', by.concat(id).join(' '));
    return el;
  }
  function mark(name, msg) {
    var input = form.elements[name];
    var el = slot(name);
    if (!input || !el) return;
    if (msg) {
      el.textContent = msg;
      el.hidden = false;
      input.setAttribute('aria-invalid', 'true');
    } else {
      el.hidden = true;
      el.textContent = '';
      input.removeAttribute('aria-invalid');
    }
  }
  function val(name) { return (form.elements[name] && form.elements[name].value || '').trim(); }
  function link(v) {
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    try {
      var u = new URL(v);
      if (!/^https?:$/.test(u.protocol) || !/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(u.hostname) || u.username || u.password) return null;
      return u.href;
    } catch (e) { return null; }
  }
  function fileErr(name, required) {
    var input = form.elements[name];
    var f = input && input.files && input.files[0];
    if (!f) return required ? M.cv : '';
    if (!DOC.test(f.name)) return M.type;
    var max = Number(input.getAttribute('data-max'));
    if (f.size > max) return fmt(M.size, { mb: Math.round(max / 1048576) });
    if (!f.size) return M.cv;
    return '';
  }
  var CHECKS = {
    name: function () { var v = val('name'); return v.length >= 3 && /\p{L}/u.test(v) && /\S\s+\S/.test(v) ? '' : M.name; },
    email: function () { return /^[^\s@<>"(),;:]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(val('email')) ? '' : M.email; },
    phone: function () { var v = val('phone'); return /^[+\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 8 && v.replace(/\D/g, '').length <= 15 ? '' : M.phone; },
    city: function () { return ''; },
    cv: function () { return fileErr('cv', true); },
    letter: function () { return fileErr('letter', false); },
    motivation: function () { var n = val('motivation').length; return n >= 100 ? '' : fmt(M.motivation, { n: n }); },
    link1: function () { var v = val('link1'); if (!v) return M.link1; return link(v) ? '' : M.link; },
    link2: function () { var v = val('link2'); if (!v) return ''; var l = link(v); if (!l) return M.link; return l === link(val('link1')) ? M.same : ''; },
    link3: function () { var v = val('link3'); if (!v) return ''; var l = link(v); if (!l) return M.link; return (l === link(val('link1')) || l === link(val('link2'))) ? M.same : ''; },
    consent: function () { return form.elements.consent.checked ? '' : M.consent; }
  };
  function check(name) { var msg = CHECKS[name](); mark(name, msg); return !msg; }

  // Character count under the letter
  var mot = form.elements.motivation;
  var count = document.createElement('span');
  count.className = 'apply-count';
  count.setAttribute('aria-hidden', 'true');
  mot.closest('.apply-field').querySelector('small').appendChild(count);
  function recount() {
    var n = mot.value.trim().length;
    count.textContent = ' ' + fmt(M.chars, { n: n });
    count.classList.toggle('ok', n >= 100);
  }
  recount();

  Object.keys(CHECKS).forEach(function (name) {
    var input = form.elements[name];
    if (!input) return;
    var kind = input.type === 'file' || input.type === 'checkbox' ? 'change' : 'blur';
    input.addEventListener(kind, function () {
      if (input.type !== 'file' && input.type !== 'checkbox' && !val(name) && !touched[name]) return;
      touched[name] = true;
      check(name);
    });
    input.addEventListener('input', function () {
      if (name === 'motivation') recount();
      if (touched[name]) check(name); // clears the message as soon as it is fixed
      if (/^link/.test(name)) ['link1', 'link2', 'link3'].forEach(function (n) { if (n !== name && touched[n]) check(n); });
    });
  });
  // Tidy a link when leaving the field: add https:// if missing
  ['link1', 'link2', 'link3'].forEach(function (n) {
    form.elements[n].addEventListener('blur', function () {
      var l = link(val(n));
      if (l) form.elements[n].value = l;
    });
  });

  function say(msg) { banner.textContent = msg; banner.hidden = !msg; }
  if (closed) {
    btn.disabled = true;
    say(btn.getAttribute('data-closed'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (closed) return;
    say('');
    var first = null;
    Object.keys(CHECKS).forEach(function (name) {
      touched[name] = true;
      if (!check(name) && !first) first = form.elements[name];
    });
    if (first) {
      say(M.summary);
      first.focus();
      return;
    }
    ['link1', 'link2', 'link3'].forEach(function (n) { var l = link(val(n)); if (l) form.elements[n].value = l; });
    btn.disabled = true;
    btn.textContent = btn.getAttribute('data-sending');
    form.elements.elapsed.value = String(Date.now() - opened);
    fetch(form.getAttribute('data-apply'), { method: 'POST', body: new FormData(form), mode: 'cors' })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, status: r.status, d: d }; });
      }, function () { return { ok: false, status: 0, d: { error: M.network } }; })
      .then(function (res) {
        if (!res.ok || !res.d.ok) throw res;
        try { if (typeof window.gtag === 'function') window.gtag('event', 'job_application', { job: form.elements.job.value, page_path: location.pathname }); } catch (x) {}
        form.hidden = true;
        done.hidden = false;
        done.focus();
        done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function (res) {
        btn.disabled = false;
        btn.innerHTML = label;
        var d = (res && res.d) || {};
        var msg = res && res.status === 429 ? M.busy : d.error || btn.getAttribute('data-error');
        var field = d.field && form.elements[d.field] ? d.field : null;
        if (field) {
          mark(field, msg);
          say(M.summary);
          form.elements[field].focus();
        } else {
          say(msg);
          banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
  });
})();

// --- Contact form (contact pages) ---
// Checks the fields as people fill them in, then posts the message to
// account.loungeos.app, which files it in the Sigalix CRM (crm.sigalix.com).
(function () {
  var form = document.querySelector('form[data-contact]');
  if (!form) return;
  var M = {};
  try { M = JSON.parse(form.getAttribute('data-msgs') || '{}'); } catch (e) {}
  var btn = form.querySelector('button[type="submit"]');
  var label = btn.innerHTML;
  var banner = form.querySelector('.apply-error');
  var done = document.getElementById('contact-done');
  var opened = Date.now(); // the server refuses posts sent within seconds of opening (bots)
  var touched = {};
  // ?topic=demo (or support...) preselects the subject, for links from other pages
  var want = (location.search.match(/[?&]topic=(\w+)/) || [])[1];
  if (want && form.elements.topic.querySelector('option[value="' + want + '"]')) form.elements.topic.value = want;

  function slot(name) {
    var id = 'ct-' + name + '-err';
    var el = document.getElementById(id);
    if (el) return el;
    var input = form.elements[name];
    if (!input) return null;
    el = document.createElement('p');
    el.className = 'apply-msg';
    el.id = id;
    el.hidden = true;
    (input.closest('.apply-field') || input.closest('.apply-consent')).appendChild(el);
    var by = (input.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
    if (by.indexOf(id) < 0) input.setAttribute('aria-describedby', by.concat(id).join(' '));
    return el;
  }
  function mark(name, msg) {
    var input = form.elements[name];
    var el = slot(name);
    if (!input || !el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }
  function val(name) { return (form.elements[name] && form.elements[name].value || '').trim(); }
  var CHECKS = {
    first_name: function () { return val('first_name').length >= 2 ? '' : M.first_name; },
    email: function () { return /^[^\s@<>"(),;:]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(val('email')) ? '' : M.email; },
    phone: function () { var v = val('phone'), n = v.replace(/\D/g, '').length; return /^[+\d\s().-]+$/.test(v) && n >= 8 && n <= 15 ? '' : M.phone; },
    message: function () { return val('message').length >= 10 ? '' : M.message; },
    consent: function () { return form.elements.consent.checked ? '' : M.consent; }
  };
  function check(name) { var msg = CHECKS[name](); mark(name, msg); return !msg; }
  Object.keys(CHECKS).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener(input.type === 'checkbox' ? 'change' : 'blur', function () {
      if (input.type !== 'checkbox' && !val(name) && !touched[name]) return;
      touched[name] = true;
      check(name);
    });
    input.addEventListener('input', function () { if (touched[name]) check(name); });
  });
  function say(msg) { banner.textContent = msg; banner.hidden = !msg; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    say('');
    var first = null;
    Object.keys(CHECKS).forEach(function (name) {
      touched[name] = true;
      if (!check(name) && !first) first = form.elements[name];
    });
    if (first) { say(M.summary); first.focus(); return; }
    btn.disabled = true;
    btn.textContent = btn.getAttribute('data-sending');
    form.elements.elapsed.value = String(Date.now() - opened);
    fetch(form.getAttribute('data-contact'), { method: 'POST', body: new URLSearchParams(new FormData(form)), mode: 'cors' })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, status: r.status, d: d }; });
      }, function () { return { ok: false, status: 0, d: { error: M.network } }; })
      .then(function (res) {
        if (!res.ok || !res.d.ok) throw res;
        try { if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: 'contact', topic: form.elements.topic.value, page_path: location.pathname }); } catch (x) {}
        form.hidden = true;
        done.hidden = false;
        done.focus();
        done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function (res) {
        btn.disabled = false;
        btn.innerHTML = label;
        var d = (res && res.d) || {};
        var msg = res && res.status === 429 ? M.busy : d.error || btn.getAttribute('data-error');
        if (d.field && form.elements[d.field]) { mark(d.field, msg); say(M.summary); form.elements[d.field].focus(); }
        else { say(msg); banner.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      });
  });
})();

/* ---------- 10. LAUNCH FILM (video facade) ----------
   The hero shows a local poster. Only when the visitor presses play is the
   YouTube player loaded, from the privacy-enhanced youtube-nocookie.com
   domain, so no YouTube code or cookies load with the page. Without
   JavaScript the link simply opens the film on YouTube. */
(function () {
  var facades = document.querySelectorAll('.video-facade[data-yt]');
  if (!facades.length) return;
  var warmed = false;
  function warm() {
    if (warmed) return;
    warmed = true;
    ['https://www.youtube-nocookie.com', 'https://i.ytimg.com'].forEach(function (u) {
      var l = document.createElement('link');
      l.rel = 'preconnect';
      l.href = u;
      document.head.appendChild(l);
    });
  }
  Array.prototype.forEach.call(facades, function (a) {
    var id = a.getAttribute('data-yt');
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    a.addEventListener('pointerenter', warm, { once: true });
    a.addEventListener('focus', warm, { once: true });
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&hl=' + (document.documentElement.lang === 'fr' ? 'fr' : 'en');
      f.title = a.getAttribute('data-title') || 'LoungeOS';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      a.parentNode.replaceChild(f, a);
      f.focus();
      try { if (typeof window.gtag === 'function') window.gtag('event', 'video_play', { video_id: id, page_path: location.pathname }); } catch (x) {}
    });
  });
})();

// --- Home page test (seo/home-ab-test.md) ---
// The home page picks version a, b or c in its <head> (window.loHomeVariant).
// Every page then tags Google Analytics (home_variant on every event, and a
// user property) and Microsoft Clarity (custom tag home_variant) so trial and
// contact clicks can be compared per version, on the home page and on the pages
// visitors open after it. The version is kept in a first-party cookie (lo_hv,
// 90 days) only once the visitor has accepted analytics in the cookie banner.
(function () {
  var NAMES = { a: 'a_full', b: 'b_short', c: 'c_business_first' };
  var forced = /[?&]hv=[abc](?:&|$)/.test(location.search);
  var fromCookie = (document.cookie.match(/(?:^|; )lo_hv=([abc])/) || [])[1];
  var v = window.loHomeVariant || fromCookie;
  if (!v || !NAMES[v]) return;
  var label = NAMES[v];
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('set', { home_variant: label });
      window.gtag('set', 'user_properties', { home_variant: label });
      if (window.loHomeVariant) window.gtag('event', 'home_variant_view', { home_variant: label, page_path: location.pathname, forced: forced ? 'yes' : 'no' });
    }
  } catch (e) {}
  try { if (typeof window.clarity === 'function') window.clarity('set', 'home_variant', label); } catch (e) {}
  if (!window.loHomeVariant || forced || fromCookie) return;

  function consented() {
    try {
      var list = window.UC_UI && window.UC_UI.getServicesBaseInfo && window.UC_UI.getServicesBaseInfo();
      return !!(list && list.some(function (s) {
        return /clarity|google analytics/i.test(s.name || '') && s.consent && s.consent.status;
      }));
    } catch (e) { return false; }
  }
  function keep() {
    if (!consented()) return false;
    document.cookie = 'lo_hv=' + v + '; Max-Age=7776000; Path=/; SameSite=Lax; Secure';
    return true;
  }
  if (keep()) return;
  ['UC_UI_INITIALIZED', 'UC_UI_CMP_EVENT', 'UC_UI_VIEW_CHANGED', 'ucEvent'].forEach(function (n) {
    window.addEventListener(n, function () { setTimeout(keep, 300); });
  });
  var tries = 0, timer = setInterval(function () { if (keep() || ++tries > 40) clearInterval(timer); }, 3000);
})();
