# Visual Validation Report

## Ubuntu baseline review

The eight homepage visual failures on main compared current screenshots with an older, much shorter placeholder homepage. Ubuntu actuals show the merged approved page: hero, world map, economic charts, category photography, empty-state sections, methodology/newsletter and footer. The difference was the intentional approved hierarchy/content expansion, not a missing/clipped region. Dark and light actuals were reviewed at 375, 768, 1024 and 1440px. Small screens stack the content; the category grid uses one, two and four columns at the expected breakpoints. Existing test tolerance stays `maxDiffPixelRatio: 0.01`.

Ubuntu actual screenshots came from successful baseline-generation run `48738412889` on then-current main. Only these eight snapshot files were refreshed on this branch:

- [Dark 375px](../../tests/e2e/visual-baselines/briefing-dark-375.png)
- [Dark 768px](../../tests/e2e/visual-baselines/briefing-dark-768.png)
- [Dark 1024px](../../tests/e2e/visual-baselines/briefing-dark-1024.png)
- [Dark 1440px](../../tests/e2e/visual-baselines/briefing-dark-1440.png)
- [Light 375px](../../tests/e2e/visual-baselines/briefing-light-375.png)
- [Light 768px](../../tests/e2e/visual-baselines/briefing-light-768.png)
- [Light 1024px](../../tests/e2e/visual-baselines/briefing-light-1024.png)
- [Light 1440px](../../tests/e2e/visual-baselines/briefing-light-1440.png)

Both themes and all four widths were inspected; no threshold was weakened. An artifact is available at [Ubuntu baseline-generation run 48738412889](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48738412889).

## Existing functional layout coverage

E2E source checks both themes, no overflow at all four viewports, map selection and unselected state, keyboard navigation, zoom/pan/reset, and no external map-service requests. Chart tests compare all chart marks with source observations, check selected-period labels and axis math, ensure percent unit labeling and zero-based bar geometry. The merged candidate’s full Ubuntu workflow passed three consecutive attempts on main SHA `0e9014c7aa6cf3e69ba3da5c24370250de52bd26` in [run #89](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48742155446). Each attempt passed `test:visual`.

GitHub Actions did not attach screenshots to run #89. The committed actual/expected baseline inventory is available in `tests/e2e/visual-baselines/`; the screenshots embedded in the [mobile](https://pagespeed.web.dev/analysis/https-www-silentledger-co-in/o7zenu98zhtrtszoc32bgn?form_factor=mobile) and [desktop](https://pagespeed.web.dev/analysis/https-www-silentledger-co-in/o7zenu98zhtrtszoc32bgn?form_factor=desktop) PageSpeed reports are from the live homepage and are not per-viewport/theme regression screenshots.

**Status: PASS for the configured CI screenshot suite; PARTIAL for fresh manual production visual review.** No visual threshold was weakened. Overall Phase A remains NO-GO due to nonvisual blockers recorded in `PHASE_A_COMPLETION_REPORT.md`.
