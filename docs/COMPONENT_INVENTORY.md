# Component Inventory

## Shared layout and page structure

| Component              | Purpose                                                                                  | Current use                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `BaseLayout.astro`     | Document shell, SEO metadata, responsive navigation, breadcrumbs, footer, and skip link. | All site pages.                                                       |
| `ContentPage.astro`    | Standard information-page title, description, body slot, and review-draft notice.        | Methodology and policy pages.                                         |
| `SectionHeading.astro` | Consistent section title, optional description, and link.                                | Homepage and content listings.                                        |
| `Breadcrumbs.astro`    | Accessible breadcrumb navigation.                                                        | Interior pages; JSON-LD is emitted by the layout.                     |
| `EmptyState.astro`     | Explicit no-content messaging with optional next step.                                   | Empty intelligence, archive, indicator, dossier, and signal sections. |

## Editorial and data components

| Component                      | Purpose                                                                                   | Current use                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `IntelligenceCard.astro`       | Summary card for a published brief.                                                       | Listing template; no eligible published entries currently.                                      |
| `FeaturedArticleCard.astro`    | Larger featured brief presentation.                                                       | Homepage conditional; empty state shown until verified content exists.                          |
| `CategoryCard.astro`           | Category title, summary, stable link, and published count.                                | Homepage and category directory.                                                                |
| `EconomicIndicatorCard.astro`  | Indicator value and provenance label.                                                     | Data Vault; values marked sample-only.                                                          |
| `ResearchDossierCard.astro`    | Reusable dossier presentation with optional update date.                                  | Homepage and research listing; no dossier is published.                                         |
| `NewsletterIntroduction.astro` | Newsletter status and consent-first disclosure.                                           | Homepage and newsletter status page; no form or collection.                                     |
| `SourceReferences.astro`       | Numbered source list with stable citation anchors, URLs, publisher, and access date.      | Shared article template.                                                                        |
| `ExecSummary.astro`            | Executive summary callout.                                                                | Existing brief template.                                                                        |
| `EditorialArticle.astro`       | Shared article shell, SEO, citations, findings, revisions, tags, and related/share areas. | Published briefs, analysis, dossiers, insights, and signals.                                    |
| `KeyFindings.astro`            | Semantically lists editorial findings.                                                    | Shared article template.                                                                        |
| `ResearchLimitations.astro`    | Prominently identifies scope and evidence limitations.                                    | Shared article template.                                                                        |
| `TableOfContents.astro`        | Accessible links to article H2/H3 headings.                                               | Shared article template when headings exist.                                                    |
| `RevisionHistory.astro`        | Displays correction and editorial update history.                                         | Shared article template when revisions exist.                                                   |
| `RelatedContent.astro`         | Links relevant published entries by explicit reference, tags, and category.               | Shared article template.                                                                        |
| `ShareLinks.astro`             | Provides URL-encoded external share and email links.                                      | Shared article template.                                                                        |
| `MetricCard.astro`             | Existing metric card.                                                                     | Retained for compatibility; homepage does not show unverified sample values as live indicators. |

Additional Phase 2 components include `ThemeToggle.astro` for persistent theme preferences and `DataStatus.astro` for available, stale, and unavailable observation states. `/design-system` is an internal, noindex showcase for tokens, typography, controls, and data states. Component files and route wiring are summarized here without adding active commercial or collection controls.
