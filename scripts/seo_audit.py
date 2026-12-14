#!/usr/bin/env python3
"""Audit the metadata of every built page on loungeos.app.

Run from the repository root after building the site:

    python3 scripts/site/build.py
    python3 scripts/seo_update.py
    python3 scripts/seo_audit.py                 # writes seo/metadata-audit.csv
    python3 scripts/seo_audit.py --summary seo/reports/metadata-audit-summary.txt

For each .html page (skipping .git, node_modules, Screenshots, images and
scripts) it checks the <title>, meta description, canonical, robots, Open Graph
and Twitter tags, hreflang (en / fr / x-default, reciprocal), the html lang
attribute and the JSON-LD structured data (BreadcrumbList, BlogPosting, FAQPage,
SoftwareApplication, Organization and WebSite where each one belongs).

The CSV has one row per page with its problems; the summary counts pages per
problem type. The exit code is 1 when any page has an error.

Needs beautifulsoup4 (pip install beautifulsoup4).
"""
import argparse
import collections
import csv
import html
import json
import os
import re
import sys
from urllib.parse import urlparse

from bs4 import BeautifulSoup

SITE = "https://loungeos.app"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {".git", "node_modules", "Screenshots", "images", "scripts", ".github"}
CONTENT = os.path.join(ROOT, "scripts", "site", "content")

TITLE_MIN, TITLE_MAX = 30, 65
DESC_MIN, DESC_MAX = 110, 160
DESC_TARGET = 140  # below this a description passes but is flagged as a warning
# Problems that are reported but do not fail the audit
WARNINGS = {"description_short_warning", "title_short_warning"}
# Phrases that must never appear in page metadata (head tags and JSON-LD)
BANNED = [(re.compile(r"\u2014"), "em dash"), (re.compile(r"coming soon|bient[oô]t disponible", re.I), "coming soon"),
          (re.compile(r"\b(7|seven|sept)[- ](day|jours?)[^.\"]{0,40}offline|hors ligne[^.\"]{0,40}\b(7|sept) jours", re.I),
           "7-day offline limit"),
          (re.compile(r"679\D{0,3}690\D{0,3}703"), "old phone number")]
LOCALE = re.compile(r"^[a-z]{2}_[A-Z]{2}$")
FAQ_HEADING = re.compile(r"^(frequently asked questions|questions fréquentes|questions frequentes|faq|common questions)\b", re.I)

# Page kinds that must describe the product as a SoftwareApplication with offers
SOFTWARE_KINDS = {"home", "pricing", "feature", "solution"}


# ---------------------------------------------------------------- page kinds
def front_matter_types():
    """{relative output path: (type, url)} from the Markdown sources, when present."""
    out = {}
    if not os.path.isdir(CONTENT):
        return out
    try:
        import yaml
    except ImportError:
        return out
    for root, _, files in os.walk(CONTENT):
        for f in files:
            if not f.endswith(".md"):
                continue
            raw = open(os.path.join(root, f), encoding="utf-8").read()
            m = re.match(r"^---\n(.*?)\n---\n", raw, re.S)
            if not m:
                continue
            meta = yaml.safe_load(m.group(1)) or {}
            url = meta.get("url", "")
            rel = meta.get("output") or (url.strip("/") + "/index.html" if url.strip("/") else "index.html")
            out[rel] = meta.get("type", "page")
    return out


def page_kind(rel, fm_type, url_path):
    if rel in ("index.html", "fr/index.html"):
        return "home"
    if url_path in ("/pricing/", "/fr/tarifs/"):
        return "pricing"
    if url_path in ("/solutions/", "/fr/solutions/"):
        return "solution"
    if url_path in ("/features/", "/fr/fonctionnalites/"):
        return "feature"
    if url_path in ("/blog/", "/help/", "/fr/aide/"):
        return "collection"
    return {"blog": "blog", "help": "help", "feature": "feature", "industry": "solution",
            "region": "region", "core": "page", "page": "page", "home-fr": "home"}.get(fm_type, "page")


def url_for(rel):
    rel = rel.replace(os.sep, "/")
    if rel == "index.html":
        return "/"
    if rel.endswith("/index.html"):
        return "/" + rel[: -len("index.html")]
    return "/" + rel


def expected_lang(url_path):
    return "fr" if url_path.startswith("/fr/") or url_path == "/fr/" else "en"


def file_for_url(url):
    """Repository file that serves an absolute loungeos.app URL, or None."""
    p = urlparse(url)
    if p.scheme != "https" or p.netloc != "loungeos.app":
        return None
    path = p.path.lstrip("/")
    cands = [path] if path and not path.endswith("/") else [os.path.join(path, "index.html")]
    if path and not path.endswith("/") and "." not in os.path.basename(path):
        cands += [path + ".html", os.path.join(path, "index.html")]
    for c in cands:
        if os.path.isfile(os.path.join(ROOT, c)):
            return c
    return None


# ---------------------------------------------------------------- JSON-LD
def ld_nodes(blocks):
    """Every JSON-LD object on the page, flattened out of @graph and nested values."""
    nodes = []

    def walk(o):
        if isinstance(o, dict):
            nodes.append(o)
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    for b in blocks:
        walk(b)
    return nodes


def types_of(n):
    t = n.get("@type", [])
    return set(t if isinstance(t, list) else [t])


def resolve(ref, by_id):
    if isinstance(ref, dict) and set(ref) == {"@id"}:
        return by_id.get(ref["@id"], ref)
    return ref


def has_price(offers):
    offers = offers if isinstance(offers, list) else [offers]
    return bool(offers) and all(isinstance(o, dict) and "price" in o and o.get("priceCurrency") for o in offers)


# ---------------------------------------------------------------- page audit
def audit_page(rel, src, kind, problems):
    soup = BeautifulSoup(src, "html.parser")
    head = soup.head or soup
    url_path = url_for(rel)
    add = problems.append

    def meta(attr, name):
        tag = head.find("meta", attrs={attr: name})
        return html.unescape(tag.get("content", "")).strip() if tag else None

    info = {"rel": rel, "url": SITE + url_path, "kind": kind}
    lang_attr = (soup.html.get("lang") if soup.html else "") or ""
    info["lang"] = lang_attr
    robots = meta("name", "robots")
    redirect = head.find("meta", attrs={"http-equiv": re.compile("refresh", re.I)})
    canonical_tag = head.find("link", rel="canonical")
    canonical = canonical_tag.get("href", "") if canonical_tag else ""
    info["robots"] = robots or ""
    info["noindex"] = bool(robots and "noindex" in robots)

    if lang_attr != expected_lang(url_path):
        add(("html_lang_mismatch", f"lang={lang_attr!r}, expected {expected_lang(url_path)}"))
    if robots is None:
        add(("robots_missing", ""))

    if redirect is not None:
        info["kind"] = "redirect"
        if not info["noindex"]:
            add(("redirect_not_noindex", ""))
        if not canonical.startswith(SITE + "/") or not file_for_url(canonical):
            add(("redirect_canonical_bad", canonical))
        return info

    title_tag = head.find("title")
    title = html.unescape(title_tag.get_text()).strip() if title_tag else ""
    desc = meta("name", "description") or ""
    info["title"], info["description"] = title, desc
    if not title:
        add(("title_missing", ""))
    elif not TITLE_MIN <= len(title) <= TITLE_MAX:
        add(("title_length", f"{len(title)} chars"))
    if not desc:
        add(("description_missing", ""))
    elif not DESC_MIN <= len(desc) <= DESC_MAX:
        add(("description_length", f"{len(desc)} chars"))
    elif len(desc) < DESC_TARGET:
        add(("description_short_warning", f"{len(desc)} chars"))
    if title and TITLE_MIN <= len(title) < 40:
        add(("title_short_warning", f"{len(title)} chars"))
    head_text = html.unescape(str(head))
    for rx, label in BANNED:
        if rx.search(head_text):
            add(("metadata_banned_phrase", label))

    # canonical
    if not canonical:
        add(("canonical_missing", ""))
    elif canonical != SITE + url_path:
        add(("canonical_mismatch", canonical))
    info["canonical"] = canonical

    # Open Graph
    og = {k: meta("property", "og:" + k) for k in
          ("type", "site_name", "locale", "title", "description", "url", "image",
           "image:width", "image:height", "image:alt")}
    for k, v in og.items():
        if not v:
            add((f"og_{k.replace(':', '_')}_missing", ""))
    if og["locale"] and not LOCALE.match(og["locale"]):
        add(("og_locale_format", og["locale"]))
    if og["locale"] and lang_attr and not og["locale"].startswith(lang_attr + "_"):
        add(("og_locale_lang_mismatch", og["locale"]))
    if og["url"] and canonical and og["url"] != canonical:
        add(("og_url_not_canonical", og["url"]))
    if og["image"]:
        if not og["image"].startswith(SITE + "/"):
            add(("og_image_not_absolute", og["image"]))
        elif not file_for_url(og["image"]):
            add(("og_image_file_missing", og["image"]))
    if kind == "blog" and og["type"] != "article":
        add(("og_type_not_article", og["type"] or ""))
    alt_locales = [t.get("content", "") for t in head.find_all("meta", attrs={"property": "og:locale:alternate"})]
    info["og_locale_alternate"] = alt_locales

    # Twitter
    if meta("name", "twitter:card") != "summary_large_image":
        add(("twitter_card_not_large_image", meta("name", "twitter:card") or ""))
    for k in ("title", "description", "image"):
        if not meta("name", "twitter:" + k):
            add((f"twitter_{k}_missing", ""))

    # hreflang (reciprocity is checked site-wide later)
    info["hreflang"] = {t.get("hreflang"): t.get("href") for t in
                        head.find_all("link", rel="alternate") if t.get("hreflang")}

    # JSON-LD
    blocks = []
    for s in soup.find_all("script", type="application/ld+json"):
        try:
            blocks.append(json.loads(s.string or ""))
        except ValueError as e:
            add(("jsonld_invalid", str(e)[:80]))
    if not blocks:
        add(("jsonld_missing", ""))
    for b in blocks:
        ctx = b.get("@context", "") if isinstance(b, dict) else ""
        if not (isinstance(ctx, str) and re.match(r"https?://schema\.org/?$", ctx)):
            add(("jsonld_context", str(ctx)[:40]))
    nodes = ld_nodes(blocks)
    by_id = {}
    for n in nodes:  # the fullest node for each @id (others are references or partial copies)
        if "@id" in n and len(n) > len(by_id.get(n["@id"], {})):
            by_id[n["@id"]] = n
    found = collections.defaultdict(list)
    for n in nodes:
        for t in types_of(n):
            found[t].append(n)
    info["ld_types"] = sorted(t for t in found if t)

    webpages = [n for n in nodes if any(t.endswith("Page") and t != "FAQPage" for t in types_of(n))
                and n.get("url") == canonical]
    if not webpages:
        add(("webpage_node_missing", ""))
    for w in webpages[:1]:
        if not w.get("name") or not w.get("description"):
            add(("webpage_name_or_description_missing", ""))
        elif html.unescape(w["description"]).strip() != desc:
            add(("webpage_description_differs", ""))
        if not w.get("inLanguage"):
            add(("webpage_inlanguage_missing", ""))
    for n in nodes:
        lang_ld = n.get("inLanguage")
        if "WebPage" in types_of(n) and isinstance(lang_ld, str) and lang_ld != lang_attr:
            add(("jsonld_inlanguage_mismatch", lang_ld))

    if kind != "home" and not info["noindex"]:
        crumbs = found.get("BreadcrumbList", [])
        if not crumbs:
            add(("breadcrumb_missing", ""))
        else:
            items = crumbs[0].get("itemListElement", [])
            last = items[-1].get("item") if items else None
            last = last.get("@id") if isinstance(last, dict) else last
            if last != canonical:
                add(("breadcrumb_last_not_canonical", str(last)))

    if kind == "home":
        if not found.get("Organization"):
            add(("organization_missing", ""))
        if not found.get("WebSite"):
            add(("website_missing", ""))

    org_ok = any(isinstance(n.get("logo"), (dict, str)) and n.get("logo") for n in found.get("Organization", []))
    if found.get("Organization") and not org_ok:
        add(("organization_logo_missing", ""))

    if kind in ("blog", "help"):
        arts = found.get("BlogPosting", []) + found.get("Article", []) + found.get("TechArticle", [])
        if not arts:
            add(("article_missing", ""))
        for a in arts[:1]:
            for k in ("headline", "description", "image", "datePublished", "dateModified", "author", "inLanguage"):
                if not a.get(k):
                    add((f"article_{k}_missing", ""))
            if a.get("headline") and len(a["headline"]) > 110:
                add(("article_headline_too_long", f"{len(a['headline'])} chars"))
            author = resolve(a.get("author"), by_id)
            if isinstance(author, dict) and not author.get("name"):
                add(("article_author_name_missing", ""))
            pub = by_id.get(a["publisher"].get("@id"), a["publisher"]) if isinstance(a.get("publisher"), dict) else None
            if not (isinstance(pub, dict) and "Organization" in types_of(pub) and pub.get("logo")):
                add(("article_publisher_org_logo_missing", ""))
            for k in ("datePublished", "dateModified"):
                if a.get(k) and not re.match(r"^\d{4}-\d{2}-\d{2}", str(a[k])):
                    add((f"article_{k}_format", str(a[k])))
            if a.get("inLanguage") and a["inLanguage"] != lang_attr:
                add(("article_inlanguage_mismatch", a["inLanguage"]))

    apps = found.get("SoftwareApplication", [])
    if kind in SOFTWARE_KINDS and not apps:
        add(("softwareapplication_missing", ""))
    for app in apps:
        if app.get("applicationCategory") != "BusinessApplication":
            add(("software_category", str(app.get("applicationCategory"))))
        if not app.get("operatingSystem"):
            add(("software_os_missing", ""))
        if not app.get("offers"):
            add(("software_offers_missing", ""))
        elif not has_price(app["offers"]):
            add(("software_offer_price_missing", ""))
        if "aggregateRating" in app or "review" in app:
            add(("software_rating_present", ""))

    # FAQ: a visible FAQ section with questions needs FAQPage, and FAQPage needs a visible FAQ
    visible_q = 0
    body = soup.body or soup
    for h2 in body.find_all(["h2"]):
        if FAQ_HEADING.match(h2.get_text(" ", strip=True)):
            for sib in h2.find_all_next(["h2", "h3"]):
                if sib.name == "h2":
                    break
                visible_q += 1
    visible_q += len(body.select(".faq-question"))
    faqs = found.get("FAQPage", [])
    if visible_q and not faqs:
        add(("faqpage_missing", f"{visible_q} visible questions"))
    for f in faqs:
        ents = f.get("mainEntity") or []
        if not ents or not all(isinstance(q, dict) and q.get("name") and (q.get("acceptedAnswer") or {}).get("text")
                               for q in ents):
            add(("faqpage_incomplete", ""))
    if faqs:
        # Every question in the structured data must be visible on the page
        page_text = re.sub(r"\s+", " ", body.get_text(" ")).lower()
        hidden = [q.get("name", "") for f in faqs for q in (f.get("mainEntity") or []) if isinstance(q, dict)
                  and re.sub(r"\s+", " ", html.unescape(q.get("name", ""))).lower().strip() not in page_text]
        if hidden:
            add(("faqpage_question_not_visible", f"{len(hidden)}: {hidden[0][:50]}"))
    return info


def check_site(pages, problems_of):
    """Uniqueness of titles and descriptions, and hreflang reciprocity."""
    by_url = {p["url"]: p for p in pages}
    indexable = [p for p in pages if p.get("kind") != "redirect" and not p.get("noindex")]
    for field in ("title", "description"):
        seen = collections.defaultdict(list)
        for p in indexable:
            if p.get(field):
                seen[p[field].lower()].append(p)
        for group in seen.values():
            if len(group) > 1:
                for p in group:
                    others = ", ".join(q["url"].replace(SITE, "") for q in group if q is not p)
                    problems_of[p["rel"]].append((f"{field}_duplicate", others))

    incoming = collections.defaultdict(set)
    for p in pages:
        for lang, href in (p.get("hreflang") or {}).items():
            if href != p["url"]:
                incoming[href].add(p["url"])
    for p in pages:
        if p.get("kind") == "redirect" or p.get("noindex"):
            continue
        h = p.get("hreflang") or {}
        probs = problems_of[p["rel"]]
        if not h:
            if incoming.get(p["url"]):
                probs.append(("hreflang_missing", "linked from " + ", ".join(sorted(u.replace(SITE, "") for u in incoming[p["url"]]))))
            continue
        if h.get(p["lang"]) != p["url"]:
            probs.append(("hreflang_self_missing", ""))
        if set(h) - {"x-default"} >= {"en", "fr"}:
            pass
        else:
            probs.append(("hreflang_pair_incomplete", ",".join(sorted(h))))
        if "x-default" not in h:
            probs.append(("hreflang_xdefault_missing", ""))
        elif h.get("en") and h["x-default"] != h["en"]:
            probs.append(("hreflang_xdefault_not_english", h["x-default"]))
        for lang, href in h.items():
            if lang == "x-default" or href == p["url"]:
                continue
            other = by_url.get(href)
            if not other:
                probs.append(("hreflang_target_missing", href))
                continue
            if other.get("lang") != lang:
                probs.append(("hreflang_target_lang_mismatch", f"{href} is {other.get('lang')}"))
            if (other.get("hreflang") or {}).get(p["lang"]) != p["url"]:
                probs.append(("hreflang_not_reciprocal", href))
        others = [l for l in h if l not in ("x-default", p["lang"])]
        locs = set(p.get("og_locale_alternate") or [])
        want = {{"en": "en_US", "fr": "fr_FR"}.get(l, l) for l in others}
        if want - locs:
            probs.append(("og_locale_alternate_missing", ",".join(sorted(want - locs))))


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--csv", default=os.path.join(ROOT, "seo", "metadata-audit.csv"))
    ap.add_argument("--summary", help="also write the summary to this file")
    args = ap.parse_args()

    fm = front_matter_types()
    pages, problems_of = [], collections.defaultdict(list)
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS and not d.startswith("."))
        for f in sorted(filenames):
            if not f.endswith(".html"):
                continue
            path = os.path.join(dirpath, f)
            rel = os.path.relpath(path, ROOT).replace(os.sep, "/")
            src = open(path, encoding="utf-8").read()
            kind = page_kind(rel, fm.get(rel), url_for(rel))
            info = audit_page(rel, src, kind, problems_of[rel])
            pages.append(info)
    check_site(pages, problems_of)

    os.makedirs(os.path.dirname(args.csv), exist_ok=True)
    with open(args.csv, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["page", "url", "lang", "kind", "title", "title_len", "description", "description_len",
                    "jsonld_types", "hreflang", "problem_count", "problems"])
        for p in sorted(pages, key=lambda p: p["url"]):
            probs = problems_of[p["rel"]]
            w.writerow([p["rel"], p["url"], p.get("lang", ""), p.get("kind", ""), p.get("title", ""),
                        len(p.get("title", "")), p.get("description", ""), len(p.get("description", "")),
                        " ".join(p.get("ld_types", [])),
                        " ".join(f"{k}={v.replace(SITE, '')}" for k, v in sorted((p.get("hreflang") or {}).items())),
                        len(probs), "; ".join(f"{k} ({d})" if d else k for k, d in probs)])

    counts = collections.Counter(k for probs in problems_of.values() for k in {k for k, _ in probs})
    total = sum(1 for p in pages if any(k not in WARNINGS for k, _ in problems_of[p["rel"]]))
    warn = sum(1 for p in pages if any(k in WARNINGS for k, _ in problems_of[p["rel"]]))
    errors = {k: v for k, v in counts.items() if k not in WARNINGS}
    warnings = {k: v for k, v in counts.items() if k in WARNINGS}
    lines = [f"Pages audited: {len(pages)}", f"Pages with errors: {total}", f"Pages with warnings: {warn}",
             f"Problem instances: {sum(len(v) for v in problems_of.values())}", "",
             "Errors (pages per problem type):"]
    lines += [f"  {k:40} {v}" for k, v in sorted(errors.items(), key=lambda kv: (-kv[1], kv[0]))] or ["  none"]
    lines += ["", "Warnings (pages per problem type):"]
    lines += [f"  {k:40} {v}" for k, v in sorted(warnings.items(), key=lambda kv: (-kv[1], kv[0]))] or ["  none"]
    text = "\n".join(lines) + "\n"
    print(text, end="")
    if args.summary:
        os.makedirs(os.path.dirname(os.path.abspath(args.summary)), exist_ok=True)
        open(args.summary, "w", encoding="utf-8").write(text)
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
