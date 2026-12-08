# Route Inventory

## Phase 3 routes

| Route | Page | Current content/indexing state |
|---|---|---|
| `/` | The Briefing | Indexed; intelligence, indicators, dossiers, and signals use honest empty states. |
| `/intelligence` | Intelligence | Indexed; empty until source-reviewed content is published. |
| `/intelligence/[slug]` | Intelligence detail | Generated only for published content; no eligible entries currently exist. |
| `/categories` | Categories | Indexed; lists the four initial categories. |
| `/categories/[slug]` | Category details | Indexed; valid initial slugs render; content empty until briefs are published. |
| `/vault` | Data Vault | Indexed; fixture values are labelled demonstration-only. |
| `/research` | Research dossiers | Indexed; no published dossiers or commercial controls. |
| `/archive` | Intelligence archive | Indexed; empty until source-reviewed content is published. |
| `/newsletter` | Newsletter status | Indexed; informational page only, no signup or email collection. |
| `/about` | About the Ledger | Indexed. |
| `/methodology` | Research Methodology | Stakeholder-review draft; `noindex`, excluded from sitemap. |
| `/editorial-policy` | Editorial Policy | Stakeholder-review draft; `noindex`, excluded from sitemap. |
| `/corrections` | Corrections Policy | Stakeholder-review draft; `noindex`, excluded from sitemap. |
| `/contact` | Contact | Indexed; states no monitored channel or form exists. |
| `/privacy` | Privacy Policy | Stakeholder-review draft; `noindex`, excluded from sitemap. |
| `/terms` | Terms of Use | Stakeholder-review draft; `noindex`, excluded from sitemap. |
| `/disclaimer` | Disclaimer | Stakeholder-review draft; `noindex`, excluded from sitemap. |

## Preserved routes

| Existing route | Status |
|---|---|
| `/` | Preserved as The Briefing. |
| `/briefs/supply-chain-fragmentation.md` | Preserved as a noindex withdrawal notice; excluded from sitemap because the sample content has no documented sources. |
| `/vault` | Preserved; values clearly labelled as fixtures, not current indicators. |
| `/about` | Preserved. |
| `/data/metrics.json` | Preserved as the existing sample JSON resource. |
| `/robots.txt` | Preserved and points to the generated sitemap index. |
| `/404.html` | Custom 404 remains noindex. |

No redirect or URL normalization was introduced. Set `PUBLIC_SITE_URL` before deployment so canonical and sitemap URLs use the real public origin.
