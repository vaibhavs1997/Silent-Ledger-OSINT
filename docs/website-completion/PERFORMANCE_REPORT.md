# Performance Report

**Status: NOT RUN — Medium finding.** No Lighthouse score is reported. The current workspace cannot resolve the live target hostname, and the Astro production build is blocked by Windows Application Control. Run Lighthouse against a production-equivalent Ubuntu build before declaring launch readiness.

| Lighthouse category | Result | Severity |
|---|---|---|
| Performance | Untested | Medium |
| Accessibility | Untested | Medium |
| Best Practices | Untested | Medium |
| SEO | Untested | Medium |

Source-only observations (not Lighthouse results): local WebP category images use lazy loading and descriptive alt; fonts are local Merriweather/JetBrains Mono; map geometry is bundled; Astro renders static content and uses scripts for map/chart enhancements. No new external service was added.
