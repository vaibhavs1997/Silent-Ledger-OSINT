# Page completion matrix

Each row represents a distinct HTML path observed on the canonical production host on 12 December 2026. Every row returned HTTP 200 with one H1, title, description, production canonical, Open Graph title and Twitter card. All canonical production URLs and per-page response details are retained in the [browser inventory](audit-artifacts/production-supplement.json). Slash and query variants have individual entries in the [HTTP crawl](audit-artifacts/production-crawl.json).

| Path | HTTP | Index directive | Page evidence |
|---|---:|---|---|
| `/` | 200 | Default | Map, chart, consent and responsive tests passed |
| `/about` | 200 | Default | Shared shell and responsive checks passed |
| `/archive` | 200 | Default | No second page in the current inventory |
| `/categories` | 200 | Default | Browser load and metadata checked |
| `/categories/geopolitics-strategy` | 200 | Default | Generated category page |
| `/categories/global-economy-trade` | 200 | Default | Generated category page |
| `/categories/india-south-asia` | 200 | Default | Generated category page |
| `/categories/technology-strategic-resources` | 200 | Default | Generated category page |
| `/contact` | 200 | Default | No monitored submission channel configured |
| `/intelligence` | 200 | Default | Browser load and metadata checked |
| `/newsletter` | 200 | Default | Subscription disabled |
| `/research` | 200 | Default | Browser load and metadata checked |
| `/signals` | 200 | Default | Browser load and metadata checked |
| `/vault` | 200 | Default | Browser load and metadata checked |
| `/vault/baltic-dry-index` | 200 | Default | Unavailable series, no download |
| `/vault/global-food-price-index` | 200 | Default | Unavailable series, no download |
| `/vault/india-consumer-price-inflation` | 200 | Default | CSV matched all published observations |
| `/vault/us-treasury-marketable-average-rate` | 200 | Default | CSV matched all published observations |
| `/search` | 200 | noindex,follow | Search and filter test passed |
| `/methodology` | 200 | noindex,follow | Browser load and metadata checked |
| `/editorial-policy` | 200 | noindex,follow | Browser load and metadata checked |
| `/corrections` | 200 | noindex,follow | Browser load and metadata checked |
| `/privacy` | 200 | noindex,follow | Browser load and metadata checked |
| `/terms` | 200 | noindex,follow | Browser load and metadata checked |
| `/disclaimer` | 200 | noindex,follow | Browser load and metadata checked |
| `/briefs/supply-chain-fragmentation.md` | 200 | noindex,follow | Withdrawn notice |
| `/design-system` | 200 | noindex,follow | Browser load and metadata checked |

The seven current editorial records are draft or withdrawn. Their primary detail URLs all returned branded 404s. Research, signals and tags have no eligible published detail pages. The development-only citation fixture, a representative tag, archive page 2 and an unknown route also returned branded 404s. Signed-off articles are required before production article rendering and positive multi-page archive behavior can be observed. Six held policy pages and the withdrawn notice retained their noindex directives.
