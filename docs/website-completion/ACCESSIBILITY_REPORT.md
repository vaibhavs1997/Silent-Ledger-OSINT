# Accessibility Report

**Status: PARTIAL — Medium finding.** Source inspection and existing test definitions cover keyboard, semantic and responsive behavior; no completed assistive-technology review or final Ubuntu run is available.

## Verified in source / defined in E2E tests

- Crawled pages had one H1, primary navigation and footer; non-home pages had breadcrumbs; layout includes a skip-to-content link.
- Theme toggle keyboard persistence is tested.
- Map country paths expose button roles and labels, are keyboard focusable, and have a country-list select alternative. Tests cover Enter/Space, zoom, drag pan and reset.
- Chart marks expose values in SVG titles/labels; SVG labels include indicator, vertical units and selected observation interval. Chart display is visual per product decision; no table is rendered.
- Consent actions are labeled buttons, feedback is announced through a status/live region and privacy policy link is present.
- Category images use descriptive alt and explicitly identify illustrative imagery.
- E2E asserts no horizontal overflow at 375/768/1024/1440 in both themes.

## Untested

- WCAG 2.2 AA manual keyboard and screen-reader evaluation, including chart SVG announcements.
- Automated axe or equivalent audit (no dedicated scanner found in inspected CI workflow).
- Production contrast/focus evaluation across all routes.
- Full consent acceptance, rejection, dismissal, withdrawal and network-request audit in Ubuntu browser CI.
- Lighthouse Accessibility score.

No accessibility threshold was lowered; no unrelated UI was modified.
