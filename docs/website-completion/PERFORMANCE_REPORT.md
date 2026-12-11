# Performance Report

**Status: Lighthouse run completed on production.** Single-page initial-load lab reports were generated with Google PageSpeed Insights on 2026-12-11. Real-user field data is unavailable, so these are lab measurements and not typical-user guarantees.

| Form factor | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 100 | 97 | 100 | 100 | 1.4 s | 1.4 s | 0 ms | 0.019 | 1.8 s |
| Desktop | 100 | 97 | 100 | 100 | 0.3 s | 0.3 s | 0 ms | 0.023 | 0.7 s |

- [Mobile report](https://pagespeed.web.dev/analysis/https-www-silentledger-co-in/o7zenu98zhtrtszoc32bgn?form_factor=mobile) — Lighthouse 13.7.0, emulated Moto G Power, slow 4G, single-page initial load, no field data.
- [Desktop report](https://pagespeed.web.dev/analysis/https-www-silentledger-co-in/o7zenu98zhtrtszoc32bgn?form_factor=desktop) — Lighthouse 13.7.0, emulated desktop, single-page initial load, no field data.
- Lighthouse notes image-delivery savings of 144 KiB on mobile and 264 KiB on desktop, plus render-blocking/layout-shift opportunities. These are optimization suggestions, not release blockers by themselves.
- Both form factors flag insufficient foreground/background contrast; this is tracked in `ACCESSIBILITY_REPORT.md` and keeps the overall Phase A decision at NO-GO.
- The desktop report’s security Best Practices score is 100; raw production HTTP headers were not available for direct inspection, so do not treat the score as a complete header inventory.

Lighthouse report pages include their rendered final screenshots. Workflow run #89 did not publish screenshot artifacts. The committed dark/light screenshot baselines for the homepage and other covered pages are referenced in `VISUAL_VALIDATION_REPORT.md`.
