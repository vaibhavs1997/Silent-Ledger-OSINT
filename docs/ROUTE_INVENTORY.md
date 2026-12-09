# Route Inventory

## Phase 3 routes

| Route                  | Page                 | Current content/indexing state                                                    |
| ---------------------- | -------------------- | --------------------------------------------------------------------------------- |
| `/`                    | The Briefing         | Indexed; intelligence, indicators, dossiers, and signals use honest empty states. |
| `/intelligence`        | Intelligence         | Indexed; empty until source-reviewed content is published.                        |
| `/intelligence/[slug]` | Intelligence detail  | Generated only for published content; no eligible entries currently exist.        |
| `/categories`          | Categories           | Indexed; lists the four initial categories.                                       |
| `/categories/[slug]`   | Category details     | Indexed; valid initial slugs render; content empty until briefs are published.    |
| `/vault`               | Data Vault           | Indexed; verified snapshots, source-linked historical observations, and explicit unavailable/stale states. |
| `/research`            | Research dossiers    | Indexed; no published dossiers or commercial controls.                            |
| `/archive`             | Intelligence archive | Indexed; empty until source-reviewed content is published.                        |
| `/newsletter`          | Newsletter status    | Indexed; disabled preview interface, no provider action, and no email collection.  |
| `/search`              | Static search        | `noindex`, excluded from sitemap; searches approved published content only.        |
| `/rss.xml`             | RSS distribution     | Generated from the shared publication gate; draft and unapproved entries excluded. |
| `/about`               | About the Ledger     | Indexed.                                                                          |
| `/methodology`         | Research Methodology | Stakeholder-review draft; `noindex`, excluded from sitemap.                       |
| `/editorial-policy`    | Editorial Policy     | Stakeholder-review draft; `noindex`, excluded from sitemap.                       |
| `/corrections`         | Corrections Policy   | Stakeholder-review draft; `noindex`, excluded from sitemap.                       |
| `/contact`             | Contact              | Indexed; states no monitored channel or form exists.                              |
| `/privacy`             | Privacy Policy       | Stakeholder-review draft; `noindex`, excluded from sitemap.                       |
| `/terms`               | Terms of Use         | Stakeholder-review draft; `noindex`, excluded from sitemap.                       |
| `/disclaimer`          | Disclaimer           | Stakeholder-review draft; `noindex`, excluded from sitemap.                       |

## Preserved routes

| Existing route                          | Status                                                                                                                |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `/`                                     | Preserved as The Briefing.                                                                                            |
| `/briefs/supply-chain-fragmentation.md` | Preserved as a noindex withdrawal notice; excluded from sitemap because the sample content has no documented sources. |
| `/vault`                                | Preserved; verified snapshots are periodically refreshed and clearly distinguished from real-time data.             |
| `/about`                                | Preserved.                                                                                                            |
| `/data/metrics.json`                    | Preserved as the existing sample JSON resource.                                                                       |
| `/robots.txt`                           | Preserved and points to the generated sitemap index.                                                                  |
| `/design-system`                        | Internal visual reference; `noindex`, explicitly excluded from the generated sitemap.                                |
| `/404.html`                             | Custom 404 remains noindex.                                                                                           |

No redirect or URL normalization was introduced. Set `PUBLIC_SITE_URL` before deployment so canonical and sitemap URLs use the real public origin.

## Phase 4 publishing routes

| Route                  | Content type / behavior                     | Publication and indexing                                                                           |
| ---------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `/intelligence/[slug]` | Intelligence briefs and strategic analysis  | Generated only for entries passing the shared publication gate.                                    |
| `/research/[slug]`     | Research dossiers                           | Generated only for approved, published dossiers.                                                   |
| `/vault/[slug]`        | Data insights                               | Generated only for approved, published insights; demonstration metrics remain separately labelled. |
| `/signals`             | Emerging signal listing                     | Lists only approved, published signal entries; no live monitoring is active.                       |
| `/signals/[slug]`      | Emerging signal detail                      | Generated only for approved, published signals.                                                    |
| `/archive/[page]`      | Later archive pages                         | Generated only when enough approved entries exist to require pagination.                           |
| `/tags/[tag]`          | Published entries matching a normalized tag | Generated only for tags used by eligible published entries.                                        |

These dynamic routes are absent when no eligible entry exists. The archive index remains available and shows an honest empty state. The development-only citation test route is noindex and is never generated in production.

## Phase 4 content indexing

All five collections share an approval gate. Draft, unapproved, premium, and withdrawn entries cannot appear in public listings, generated article routes, or the sitemap. Sponsored articles require a disclosure. No RSS or other feed endpoint is configured.
