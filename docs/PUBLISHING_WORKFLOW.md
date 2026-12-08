# File-Based Publishing Workflow

The publishing workflow is editorial and file-based. It does not provide a CMS, approval dashboard, authenticated roles, or automated state-transition tooling.

## Workflow

1. **Draft** — Create a Markdown file in the correct collection directory with `status: draft` and `workflowStage: draft`. Drafts are not assigned public detail routes.
2. **Research verification** — Confirm factual claims against accessible sources, record source IDs/URLs/access dates and applicable licenses, identify uncertainty, and add findings and limitations.
3. **Editorial review** — Review scope, evidence quality, language, category, tags, citations, reading time, and corrections history. Set `workflowStage: editorial-review`.
4. **Approval** — Obtain the designated human approval. Record `approvedBy` and `approvedAt`; set `workflowStage: approval`. This stage remains non-public.
5. **Publication** — After approval, set `status: published` and `workflowStage: publication`. Run schema checks, unit tests, production build, route checks, and sitemap checks before release.
6. **Corrections** — For a published correction/update, add a revision-history record, update the modified date, and use `workflowStage: corrections`. A withdrawn item must use `status: withdrawn` and remains excluded from public listings.

Article bodies support Markdown headings, tables, links, and images. A static chart may be included as an accessible image/figure with a meaningful text alternative, caption, and source citation. The site does not calculate charts, ingest datasets, or provide an interactive visualization layer.

The status and workflow metadata are validated at build time. They do not authenticate the named approver or replace stakeholder approval.

## Publication gate

The build requires source references, key findings, research limitations, approval identity/date, and free access classification for published material. Sponsored entries require a disclosure that is rendered in the article. Premium entries cannot be published because no access control exists. Never treat metadata as a paywall.

All collection listings, tag/category pages, related content, archive pages, dynamic detail routes, and sitemap entries use only content passing the shared publication gate. No RSS/feed endpoint is configured. The test-only draft fixture must never be treated as publishable material.

## Content locations

| Type               | Collection directory    |
| ------------------ | ----------------------- |
| Intelligence brief | `src/content/briefs/`   |
| Strategic analysis | `src/content/analysis/` |
| Research dossier   | `src/content/dossiers/` |
| Data insight       | `src/content/insights/` |
| Emerging signal    | `src/content/signals/`  |

Astro derives `entry.slug` from the filename or its reserved frontmatter `slug`. Once published, changing it changes the public URL and requires an approved redirect plan; redirects are not currently configured.

## Before publication

- Confirm source accuracy, reliability, licensing, and date/access information.
- Ensure inline citation IDs resolve to the source reference list.
- Keep evidence distinct from interpretation and forecasts.
- Include research limitations and a correction contact/process approved by stakeholders.
- Verify canonical host configuration and sitemap output.
- Do not publish stakeholder-unapproved legal/editorial policy text.
