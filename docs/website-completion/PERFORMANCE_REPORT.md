# Performance, indexing and asset delivery

Two successful Lighthouse 13.7.0 homepage runs on 12 December 2026 measured the canonical production origin. Initial Windows trace recordings reported NO_NAVSTART. The table uses only completed runs. [Scores, metrics and console detail](audit-artifacts/production-supplement.json)

| Form factor | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop | 98 | 100 | 96 | 100 | 0.4 s | 0.4 s | 0 ms | 0.028 | 1.7 s |
| Mobile | 100 | 100 | 96 | 100 | 1.4 s | 1.4 s | 0 ms | 0 | 1.4 s |

Both reports identify a 404 for /favicon.ico. The earlier contrast issue passed on both form factors. The exact-main Ubuntu production run on 11 December measured 100 performance, 100 accessibility, 96 best practices and 100 SEO on both form factors. [Ubuntu workflow](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48779005499)

Lab LCP and CLS were low in these two observations. Field LCP, INP and CLS at the 75th percentile require real-user coverage. Stakeholders previously reported Search Console DNS verification and sitemap submission. The account owner must confirm sitemap processing, current indexing and field Web Vitals in the property. [Stakeholder record](../phase-6-2/STAKEHOLDER_REVIEW_RECORD.md)

The recorded page loads requested same-origin assets. Fingerprinted CSS and the emblem carried a one-year immutable cache policy. Four local WOFF2 fonts (21–49 KB), four category WebP images (44–110 KB) and the 285-byte theme initializer revalidate on reuse. No separate analytics bundle loaded during the consent checks. The existing headless checks do not measure the CPU cost of every interactive state. [Asset inventory](audit-artifacts/production-supplement.json)
