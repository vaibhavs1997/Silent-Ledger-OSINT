# Test Strategy

## Phase 3 validation coverage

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

The current Playwright suite verifies:

- All Phase 3 routes render with unique titles, descriptions, canonical URLs, Open Graph titles, and breadcrumb structured data.
- Existing public URLs remain available and the withdrawn sample is a noindex notice.
- Review-only legal/editorial pages are labelled draft and have `noindex`.
- Rendered same-origin links resolve successfully.
- Desktop/mobile navigation visibility and horizontal overflow at 375px, 768px, 1024px, and 1440px.
- Keyboard tab order reaches the skip link and header, and the mobile menu can be opened and traversed without a pointer.
- Unknown routes return the custom 404.

The generated sitemap is parsed as XML and checked for exclusion of the withdrawn article and unapproved policy pages. Production metadata and routes must be reviewed again after setting the production `PUBLIC_SITE_URL`.

## Current environment limitations

- `npm run astro:check` currently fails before diagnostics because the local Astro language-server transformer reports `convertToTsx is not a function`. TypeScript strict check and production build pass.
- The repository's Prettier script covers JS, MJS, CJS, JSON, TS, CSS, and YAML, but not `.astro` templates or Markdown.
- Remote CI has not been rerun after adding `npx astro sync` ahead of typecheck; the fix must be pushed and observed in GitHub Actions before reporting a fresh remote result.

## Additional release checks

- Validate source licences, freshness, and provenance before publishing data.
- Complete keyboard, landmark, heading, contrast, and mobile review before launch.
- Confirm production canonical host, robots and sitemap URLs, hosting logs, and privacy text after hosting selection.
- Do not add auth, payments, subscriptions, analytics, live ingestion, or a full publishing workflow without approval for their designated phases.
