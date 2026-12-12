# Accessibility verification

**Manual WCAG 2.2 AA acceptance remains open.** On 12 December 2026 production passed both existing Chromium axe cases at 375 px across 26 configured public pages in dark and light themes. The suite selects WCAG 2.0/2.1 A/AA and best-practice tags. It omits the withdrawn notice and the custom 404. These results cover automated rules in the tested states. [Production test results](audit-artifacts/production-supplement.json)

| Area | Evidence and limits |
|---|---|
| Keyboard and focus | Real Tab navigation at 375 px reached Skip to content, Silent Ledger home and Menu in order. All three showed a computed 2 px solid focus outline. Mobile menu opened by keyboard, and focus moved to its first link. Desktop skip link moved focus to main content. |
| Charts and map | Production browser tests exercised map country selection, Enter/Space, zoom, chart periods and the accessible history selector. The keyboard test explicitly focuses several controls, so it establishes operation there without proving full-page tab order. |
| Themes and layout | Production screenshot/layout test passed at 375, 768, 1024 and 1440 px in both themes. Homepage, About and Research layout checks passed. Existing axe tests and both fresh homepage Lighthouse runs found no contrast violations. The older contrast finding is closed for these states. |
| Forms and preferences | Production E2E verified labelled search filters, disabled subscription and operable local consent controls. Screen-reader announcement quality remains unassessed. |
| Reduced motion | Browser sweep requested reduced motion on 27 pages. The stylesheet disables smooth scrolling and reduces animation/transition duration to 0.01 ms. Human assessment of the resulting experience is pending. |

An accessibility reviewer should record browser, assistive technology/version, operating system, theme, task and outcome for keyboard traversal and screen-reader use of the menu, skip link, map country selector, chart periods and values, search updates, consent and form feedback. Include focus visibility, focus obscuration and ordering at supported viewports. No human session was available in this verification. [Per-page and keyboard evidence](audit-artifacts/production-supplement.json)
