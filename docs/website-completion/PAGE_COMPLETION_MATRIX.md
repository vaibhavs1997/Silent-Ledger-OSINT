# Page Completion Matrix

**Severity key:** C Critical · H High · M Medium · L Low. “Verified” is limited to evidence available in the crawl or source/test inspection; other behavior is not assumed.

| Page / route family | Crawl | Metadata / indexing | Content / hold status | Navigation / responsive / accessibility | Severity / status |
|---|---|---|---|---|---|
| Home `/` | 200 verified | title, description, canonical verified | Homepage map/charts and empty states verified; source code uses validated observations | Eight visual snapshots inspected at 375/768/1024/1440, both themes; final Ubuntu suite pending | M — CI not yet complete |
| About `/about/` | 200 verified | title, description, canonical verified | Informative page retained from merged change | Responsive/theme full visual suite pending | L — no issue observed |
| Archive `/archive/`, `/archive/{page}` | 200 verified for index; paginated family inventory | Metadata verified for index; pagination untested live | No unauthorized item observed | Browser pagination not individually tested | M — partial |
| Categories `/categories/`, `/categories/{slug}` | Index and query variants verified; generated slugs inventoried | Metadata verified on crawled pages | Four category taxonomy retained | Per-slug keyboard/mobile behavior pending automated CI | M — partial |
| Briefs `/briefs/{slug}` | Templates inventoried; sitemap has no published article URLs | Template metadata source-reviewed | Draft fixture exists in repository; E2E asserts drafts are not routable/listed | Final direct-path test requires Ubuntu CI | H — verify gate required |
| Intelligence `/intelligence/`, `/intelligence/{slug}` | Index 200; route family inventoried | Index metadata verified | Empty state where no approved content | Per-item availability depends on approved publication; E2E pending | M — partial |
| Research `/research/`, `/research/{slug}` | Index 200; route family inventoried | Index metadata verified | Empty state, no paid reports/membership | Item-route behavior pending | M — partial |
| Signals `/signals/`, `/signals/{slug}` | Index 200; family inventoried | Index metadata verified | Empty state where no approved signals | Direct unpublished slug check pending final CI | H — verify gate required |
| Vault `/vault/`, `/vault/{slug}` | Index 200; family inventoried | Metadata verified on crawled index | Unavailable data remains unavailable; provenance/status links visible | E2E includes data provenance and period accuracy; final CI pending | M — accuracy gate required |
| Search `/search/` | 200 verified | robots disallow; direct page remains accessible | No protected data observed | Search UI browser checks pending final CI | L — intended crawler exclusion |
| Legal `/privacy/`, `/terms/`, `/disclaimer/`, `/corrections/`, `/editorial-policy/` | 200 verified | privacy/terms noindex observed; legal hold remains | No copy or hold modified | Consent/privacy flows pending final CI | H — preserve holds |
| Contact `/contact/` | 200 verified | Metadata verified | No integration changes | Functional browser test pending final CI | M — partial |
| Newsletter `/newsletter/` | 200 verified | Metadata verified | Page present; no new provider activated | Consent and fallback checks pending final CI | H — integration stays inactive |
| Methodology `/methodology/` | 200 verified | Metadata verified | Existing methodology retained | Browser/a11y suite pending final CI | L — no issue observed |
| Design system `/design-system/` | 200 verified | robots disallow | Internal reference | No responsive review in this phase | L — intended crawl exclusion |
| Archive/support pages and RSS | `/archive/`, `/rss.xml` 200 | Feed is not HTML metadata route | RSS endpoint verified available | Feed validation is in E2E; final CI pending | M — CI pending |
| Robots / sitemap | All 200 verified | robots rules and 18 sitemap URLs observed | Sitemap omits legal/feed routes | Crawl policy reviewed | L — no defect established |
| Unknown paths | Random path 404 verified | Not applicable | No fallback content leak observed | Not-found page screenshots not tested | L — expected 404 |

No route was changed as part of Phase A. The homepage visual baseline images are the only existing test artifacts changed. Dynamic direct-route and browser checks are acceptance gates, not inferred from this matrix.
