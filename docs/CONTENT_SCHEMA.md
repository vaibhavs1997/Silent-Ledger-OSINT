# Content Schema

## Collections

Astro collections are declared in `src/content.config.ts`. Each collection uses the shared Zod schema in `src/lib/content-schema.ts`.

| Collection | `contentType`        | Public detail route    |
| ---------- | -------------------- | ---------------------- |
| `briefs`   | `intelligence-brief` | `/intelligence/[slug]` |
| `analysis` | `strategic-analysis` | `/intelligence/[slug]` |
| `dossiers` | `research-dossier`   | `/research/[slug]`     |
| `insights` | `data-insight`       | `/vault/[slug]`        |
| `signals`  | `emerging-signal`    | `/signals/[slug]`      |

Astro reserves the `slug` frontmatter property and exposes the resolved value as `entry.slug`; it is not part of `entry.data`. The generated slug is checked against the lowercase hyphenated URL pattern when entries are aggregated. Treat content filenames or explicit Astro frontmatter slugs as stable public URLs.

## Validated metadata

- Identity and display: `title`, Astro-generated `slug`, `summary`, optional `executiveSummary`, category, tags, author, and author type.
- Dates and format: publication date, optional modification date, reading time, optional featured image and alt text.
- Research quality: confidence level, key findings, research limitations, source references, and related slugs.
- Editorial state: draft/published/withdrawn status, workflow stage, approver, approval date, and revision history.
- Future commercial classification: free/premium access, sponsorship flag, and sponsorship disclosure.

Categories are restricted to the centralized values in `src/lib/categories.ts`. Source IDs and related slugs use lowercase, hyphen-separated URL-safe identifiers. Source IDs and related slugs must be unique within an entry.

Each source reference requires a stable ID, title, publisher, valid URL, access date, and source type (`primary`, `secondary`, or `dataset`); an optional license may be recorded.

## Publication validation

An entry with `status: published` must:

- Be at the publication or corrections workflow stage.
- Include at least one source, key finding, and research limitation.
- Include `approvedBy` and `approvedAt`.
- Be classified as free until access controls exist.
- Include a sponsorship disclosure when sponsored.

The schema rejects invalid published metadata. The shared `isPubliclyPublishable` gate is additionally applied when building listings and route paths. Premium metadata is not access protection; premium entries cannot be published by this implementation.

## Public route mapping

`getContentUrl` maps each content type to its route namespace. Cross-entry URL collisions fail the build. Dynamic article routes are generated only from entries passing the publication gate. Drafts and withdrawn content are absent from listings and sitemap; the existing withdrawn sample URL is an explicit noindex exception.

No sample intelligence is published. The draft collection entry exists solely as an exclusion-test fixture.
