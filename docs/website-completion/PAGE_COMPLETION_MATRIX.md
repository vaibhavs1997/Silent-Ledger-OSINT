# Page Completion Matrix

**Severity key:** C Critical · H High · M Medium · L Low. Historical route status values below are from the prior HTTP crawl. Final Ubuntu CI run #89 passed three consecutive attempts on main SHA `0e9014c7aa6cf3e69ba3da5c24370250de52bd26`; fresh live route status/metadata coverage is still incomplete (see `WEBSITE_CRAWL_REPORT.md`).

| Page / route family | Crawl | Metadata / indexing | Content / hold status | Navigation / responsive / accessibility | Severity / status |
|---|---|---|---|---|---|
| Home `/` | 200 in prior crawl | title, description, canonical verified in prior crawl | Homepage map/charts and empty states verified; source code uses validated observations | Three CI attempts passed; visual suite covers both themes and 375/768/1024/1440; production Lighthouse contrast issue | M — Lighthouse contrast finding |
| About `/about/` | 200 in prior crawl | title, description, canonical verified in prior crawl | Informative page retained from merged change | About screenshots are included in the passing dark/light viewport suite | L — no issue observed in suite |
| Archive `/archive/`, `/archive/{page}` | 200 verified for index; paginated family inventory | Metadata verified for index; pagination untested live | No unauthorized item observed | Browser pagination not individually tested | M — partial |
| Categories `/categories/`, `/categories/{slug}` | Index and query variants verified; generated slugs inventoried | Metadata verified on crawled pages | Four category taxonomy retained | Per-slug keyboard/mobile behavior pending automated CI | M — partial |
| Briefs `/briefs/{slug}` | Templates inventoried; sitemap has no published article URLs | Template metadata source-reviewed | Draft fixture exists in repository; E2E asserts drafts are not routable/listed | Direct-path E2E passed in all three CI attempts | M — CI passed; fresh exhaustive live direct-route enumeration remains pending |
| Intelligence `/intelligence/`, `/intelligence/{slug}` | Index 200; route family inventoried | Index metadata verified | Empty state where no approved content | Per-item availability depends on approved publication; E2E pending | M — partial |
| Research `/research/`, `/research/{slug}` | Index 200; route family inventoried | Index metadata verified | Empty state, no paid reports/membership | Item-route behavior pending | M — partial |
| Signals `/signals/`, `/signals/{slug}` | Index 200 in prior crawl; family inventoried | Index metadata verified in prior crawl | Empty state where no approved signals | Direct unpublished slug E2E passed in all three CI attempts | M — CI passed; fresh exhaustive live direct-route enumeration remains pending |
| Vault `/vault/`, `/vault/{slug}` | Index 200 in prior crawl; family inventoried | Metadata verified on crawled index | Unavailable data remains unavailable; provenance/status links visible | Data provenance, observation accuracy, periods and axes passed in all three CI attempts | M — CI passed; live spot check only |
| Search `/search/` | 200 verified | robots disallow; direct page remains accessible | No protected data observed | Search UI browser checks pending final CI | L — intended crawler exclusion |
| Legal `/privacy/`, `/terms/`, `/disclaimer/`, `/corrections/`, `/editorial-policy/` | 200 in prior crawl | privacy/terms noindex observed; legal hold remains | No copy or hold modified | Consent readiness suite passed in CI; production route-by-route review remains incomplete | H — preserve holds |
| Contact `/contact/` | 200 in prior crawl | Metadata verified in prior crawl | No integration changes | Full E2E suite passed; this closure did not retest production contact action | M — partial |
| Newsletter `/newsletter/` | 200 in prior crawl | Metadata verified in prior crawl | Page present; no new provider activated | CI passed; no newsletter provider activated | H — integration stays inactive |
| Methodology `/methodology/` | 200 verified | Metadata verified | Existing methodology retained | Browser/a11y suite pending final CI | L — no issue observed |
| Design system `/design-system/` | 200 verified | robots disallow | Internal reference | No responsive review in this phase | L — intended crawl exclusion |
| Archive/support pages and RSS | `/archive/`, `/rss.xml` 200 | Feed is not HTML metadata route | RSS endpoint verified available | Feed validation is in E2E; final CI pending | M — CI pending |
| Robots / sitemap | All 200 verified | robots rules and 18 sitemap URLs observed | Sitemap omits legal/feed routes | Crawl policy reviewed | L — no defect established |
| Unknown paths | Random path 404 verified | Not applicable | No fallback content leak observed | Not-found page screenshots not tested | L — expected 404 |

No route was changed as part of this final closure. The homepage visual baseline images are the only existing test artifacts changed by PR #19. Passing CI is not treated as a fresh production crawl or a substitute for manual assistive-technology review.
