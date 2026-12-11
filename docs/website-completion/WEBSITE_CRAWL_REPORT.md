# Website Crawl Report

**Target:** `https://www.silentledger.co.in/`
**Method:** Read-only HTTP GET crawl combining sitemap index/child sitemap, static repository route inventory, internal anchors, and category/query variants. A prior crawl observed 60 request URLs including canonical/trailing-slash and query variants. The current execution environment cannot resolve the production hostname; live-browser rechecks are therefore explicitly not claimed.

## Summary

| Finding | Severity | Result |
|---|---|---|
| Known public HTML pages and listed assets resolve | Low | Verified in the recorded crawl: HTTP 200 for known routes, sitemap/RSS/robots, and sampled local assets. |
| Unknown route behavior | Low | Verified: `__phase_a_not_found_check__` returned a real HTTP 404. |
| Page metadata coverage | Low | Verified for crawled HTML: title, description, canonical URL present; one H1, navigation and footer present. Breadcrumb present on non-home pages. |
| External link reachability | Medium | Untested; 64 external links were found but not probed. |
| Production browser console and dynamic interactions | Medium | Untested by the HTTP crawler. See E2E suite and CI gate. |
| Search/design-system crawler policy | Low | `robots.txt` disallows `/search` and `/design-system`; these are still routable for users. Their exclusion from crawling is not the same as access control. |
| Legal and restricted content | High | No public content leak observed in crawled pages. Full direct-route enumeration of unpublished records is pending final E2E/CI confirmation. |

## Robots, feeds, and sitemap

- `/robots.txt`: HTTP 200; allows `/`, disallows `/search` and `/design-system`, advertises `https://www.silentledger.co.in/sitemap-index.xml`.
- `/sitemap-index.xml`: HTTP 200 XML; child `/sitemap-0.xml`: HTTP 200 XML; 18 sitemap URLs observed.
- `/rss.xml`: HTTP 200.
- `/search/` and `/design-system/` are intentionally excluded from crawler discovery; do not treat robots as a confidentiality boundary.
- Sitemap omission of RSS and legal pages was observed. This is not itself a broken route; legal pages have publication/indexing holds that must remain intact.

## Route inventory results

`200` means GET returned HTTP 200 in the recorded crawl. `/` has no breadcrumb by design; non-home HTML pages had breadcrumbs.

| Route | Status | Redirect / metadata / content notes |
|---|---:|---|
| `/` | 200 | Canonical metadata present; one H1; nav/footer. Homepage includes map, Data Vault-backed charts, and empty states for unpublished content. |
| `/about/` | 200 | Title, description, canonical present. |
| `/archive/` | 200 | Title, description, canonical present. |
| `/categories/` | 200 | Title, description, canonical present. |
| `/contact/` | 200 | Title, description, canonical present. |
| `/corrections/` | 200 | Title, description, canonical present. |
| `/design-system/` | 200 | Internal reference route; robots disallow. |
| `/disclaimer/` | 200 | Legal route; keep current hold/indexing policy. |
| `/editorial-policy/` | 200 | Title, description, canonical present. |
| `/intelligence/` | 200 | Empty/published collection state; no unapproved content observed. |
| `/methodology/` | 200 | Title, description, canonical present. |
| `/newsletter/` | 200 | Page available; no evidence of an activated mailing integration. |
| `/privacy/` | 200 | Legal route; noindex policy observed in source/site crawl. |
| `/research/` | 200 | Empty dossier state; no paid report or membership offer observed. |
| `/robots.txt` | 200 | Policy summarized above. |
| `/rss.xml` | 200 | Feed endpoint. |
| `/search/` | 200 | User route, robots disallowed. |
| `/signals/` | 200 | Empty/published collection state. |
| `/terms/` | 200 | Legal route; noindex policy observed in source/site crawl. |
| `/vault/` | 200 | Data Vault page; unavailable indicators remain explicitly unavailable. |
| `/sitemap-index.xml` | 200 | XML sitemap index. |
| `/sitemap-0.xml` | 200 | XML sitemap; 18 URLs listed. |
| `/__phase_a_not_found_check__` | 404 | Expected unknown-route response. |

Repository-generated route families also include `/categories/{slug}`, `/tags/{tag}`, `/briefs/{slug}`, `/intelligence/{slug}`, `/research/{slug}`, `/signals/{slug}`, `/vault/{slug}`, and `/archive/{page}`. Sitemap inventory showed no published article URLs at crawl time; direct-route behavior for all unpublished content slugs is covered by the existing E2E test but needs final Ubuntu run evidence.

## Links and assets

- Sampled local emblem, four category photographs and bundled stylesheet returned HTTP 200.
- Category photography had descriptive alt text and `loading=lazy`; photos are labeled illustrative in alt text. Source credit and source URL are recorded in `src/pages/index.astro`.
- The visual crawl parser treated `alt=""` on the decorative emblem as missing alt; that is a parser false positive, not a missing-alt defect.
- CSS-referenced font requests and all 64 external hyperlinks were not independently availability-checked in this crawl.

## Explicitly unverified

Live console errors, production security headers, all external-link status codes, Lighthouse scores, interactive browser behavior on production, and exhaustive unpublished-slug access checks require network/browser/CI validation. Do not interpret HTTP success or robots rules as proof of access control.
