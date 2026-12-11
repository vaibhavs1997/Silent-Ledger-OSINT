# Accessibility Report

**Status: PARTIAL — Medium finding.** The final merged commit passed three consecutive Ubuntu CI attempts. Lighthouse scores 97 on mobile and desktop because it reports insufficient foreground/background contrast. Manual screen-reader and full WCAG 2.2 AA review remain incomplete.

## Verified in source / defined in E2E tests

- Crawled pages had one H1, primary navigation and footer; non-home pages had breadcrumbs; layout includes a skip-to-content link.
- Theme toggle keyboard persistence is tested.
- Map country paths expose button roles and labels, are keyboard focusable, and have a country-list select alternative. Tests cover Enter/Space, zoom, drag pan and reset.
- Chart marks expose values in SVG titles/labels; SVG labels include indicator, vertical units and selected observation interval. Chart display is visual per product decision; no table is rendered.
- Consent actions are labeled buttons, feedback is announced through a status/live region and privacy policy link is present.
- Category images use descriptive alt and explicitly identify illustrative imagery.
- E2E asserts no horizontal overflow at 375/768/1024/1440 in both themes.

## Untested

- Lighthouse contrast failure is unresolved; inspect the flagged element in Lighthouse before changing styles.
- WCAG 2.2 AA manual keyboard and screen-reader evaluation, including chart SVG announcements.
- Automated axe or equivalent audit (no dedicated scanner found in inspected CI workflow).
- Production contrast/focus evaluation across all routes and themes.
- Lighthouse marks 10 additional items for manual review. Automated contrast finding must be triaged; the audit detail was not accessible in this session.
- Full consent acceptance, rejection, dismissal, withdrawal and network-request behavior is covered by CI tests, but production request traces were not captured during this closure.
- Lighthouse Accessibility: 97 mobile and desktop (contrast issue).

No accessibility threshold was lowered; no unrelated UI was modified.
