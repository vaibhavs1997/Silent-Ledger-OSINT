# Test Strategy

## Current validation baseline

- Dependency install: executed successfully with `npm install`.
- Dependency inventory: `npm ls --depth=0` completed successfully.
- Production build: `npm run build` passed and generated four static pages.
- Local startup: Astro dev server started successfully on an available local port.
- Route smoke test: `/`, the sample article, `/vault`, `/about`, and `/data/metrics.json` all returned HTTP 200.
- Type checking: no dedicated `astro check` or type-check script is configured; not reported as passed.
- Linting: no lint script is configured; not reported as passed.
- Automated tests: no test runner or test files are configured; not reported as passed.

## Required future checks

### Content and build

- Schema validation for every brief.
- Draft exclusion from public pages and feeds.
- Broken-link and canonical URL checks.
- Build reproducibility on CI.

### Accessibility

- Keyboard navigation and visible focus.
- Landmark, heading, link, table, contrast, and form checks.
- Mobile and reduced-motion checks.

### Performance

- Core Web Vitals on representative mobile and desktop pages.
- Font loading and image budget checks.
- Static asset cache and compression checks.

### Data

- Source, freshness, unit, range, duplicate, and license validation.
- Failed-ingestion quarantine and last-known-good behavior.

### Security

- Dependency audit and update review.
- Secret scanning.
- Security headers and content policy review when deployment is selected.

### Commercial

- Entitlement, purchase, refund, and access-expiration tests before paid launch.
