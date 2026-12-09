# Test Strategy

## Phase 4 validation coverage

Run the repository checks:

```text
npm ls --depth=0
npx astro sync
npm run typecheck
npm run astro:check
npm run lint
npm run format:check
npm test
npm run test:e2e
npm run build
```

Unit tests cover:

- Content schema requirements, approval and sponsorship/access gates, unique source IDs, and related slug validation.
- Stable routes per content kind, source citation anchors, normalized tags, pagination edge cases, and related-content ranking.
- JSON-LD serialization escapes script-sensitive characters while preserving valid JSON.

The Playwright suite verifies:

- All required public routes render with unique titles, descriptions, canonical URLs, Open Graph titles, and breadcrumb structured data.
- Existing public URLs remain available and the withdrawn sample is a noindex notice.
- Review-only legal/editorial pages are labelled draft and have `noindex`.
- Rendered same-origin links resolve successfully.
- Desktop/mobile navigation visibility and horizontal overflow at 375px, 768px, 1024px, and 1440px.
- Keyboard tab order reaches the skip link and header, and the mobile menu can be opened and traversed without a pointer.
- Unknown routes return the custom 404.
- Draft content is not routable or listed.
- Article citation links resolve to source-list anchors and article JSON-LD is present in a development-only fixture.

The generated sitemap must be parsed as XML and checked for exclusion of the withdrawn article, draft fixtures, and unapproved policy pages. With no approved content, article routes should not be emitted. Production metadata and routes must be reviewed again after setting the production `PUBLIC_SITE_URL`.

## Current environment limitations

- The repository's Prettier script covers JS, MJS, CJS, JSON, TS, CSS, and YAML, but not `.astro` templates or Markdown.
- The production build reports that the analysis, dossier, insight, and signal collections contain no Markdown files; these empty-collection notices are non-fatal and match the current lack of verified content.
- Remote CI results are unavailable for local Phase 4 changes; no commit or push was authorized.

## Additional release checks

- Validate source licences, freshness, and provenance before publishing data.
- Complete keyboard, landmark, heading, contrast, and mobile review before launch.
- Confirm production canonical host, robots and sitemap URLs, hosting logs, and privacy text after hosting selection.
- Do not enable auth, payments, subscriber collection, GA4, or unapproved provider integrations. Preserve live ingestion and Phase 5 monitoring safeguards.
