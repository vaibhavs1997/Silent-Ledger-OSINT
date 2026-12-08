# Component Inventory

## Shared layout and page structure

| Component | Purpose | Current use |
|---|---|---|
| `BaseLayout.astro` | Document shell, SEO metadata, responsive navigation, breadcrumbs, footer, and skip link. | All site pages. |
| `ContentPage.astro` | Standard information-page title, description, body slot, and review-draft notice. | Methodology and policy pages. |
| `SectionHeading.astro` | Consistent section title, optional description, and link. | Homepage and content listings. |
| `Breadcrumbs.astro` | Accessible breadcrumb navigation. | Interior pages; JSON-LD is emitted by the layout. |
| `EmptyState.astro` | Explicit no-content messaging with optional next step. | Empty intelligence, archive, indicator, dossier, and signal sections. |

## Editorial and data components

| Component | Purpose | Current use |
|---|---|---|
| `IntelligenceCard.astro` | Summary card for a published brief. | Listing template; no eligible published entries currently. |
| `FeaturedArticleCard.astro` | Larger featured brief presentation. | Homepage conditional; empty state shown until verified content exists. |
| `CategoryCard.astro` | Category title, summary, stable link, and published count. | Homepage and category directory. |
| `EconomicIndicatorCard.astro` | Indicator value and provenance label. | Data Vault; values marked sample-only. |
| `ResearchDossierCard.astro` | Reusable dossier presentation with optional update date. | Future content-ready component; no dossier is published. |
| `NewsletterIntroduction.astro` | Newsletter status and consent-first disclosure. | Homepage and newsletter status page; no form or collection. |
| `SourceReferences.astro` | Source list with optional URLs and access dates. | Intelligence detail template. |
| `ExecSummary.astro` | Executive summary callout. | Existing brief template. |
| `MetricCard.astro` | Existing metric card. | Retained for compatibility; homepage does not show unverified sample values as live indicators. |

Component files and route wiring are summarized in this inventory to support later design-system work without adding active commercial or collection controls.
