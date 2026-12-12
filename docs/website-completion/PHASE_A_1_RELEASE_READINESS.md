# PR #27 release verification record

Reviewed on 12 December 2026. Latest fetched `origin/main` is `d9572029aa03ff94bf24677964b1893808ca3adc`, and the merge base of draft PR #27 is the same commit. The PR head is `e7df2b8f2271513489da1b9d763672507531729a`. GitHub reports a clean merge state and successful required `validate` check for that head. No approving review is recorded. [Draft PR](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/pull/27) · [Final Ubuntu run](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48999046477)

## Candidate review

- The existing fixes validate upstream numeric values, dates, ordering and configured ranges before replacing the Data Vault snapshot. Six Python tests passed in final Ubuntu CI, including invalid upstream and last-known-good recovery cases.
- Vercel configuration scopes the RSS media type to `/rss.xml`, while the candidate static-server and crawl use the same rule. The approved emblem supplies the favicon. World Bank source metadata credits IMF International Financial Statistics and links the CC BY 4.0 license.
- Final CI passed npm and Python audits, Astro and TypeScript checks, lint and formatting, unit, E2E, inactive analytics and visual tests, production build, candidate crawl and Lighthouse capture. The 27-page production audit and restricted-content route tests remain recorded in the Phase A reports.
- The candidate is a draft review branch. Publication, repository confidentiality, human accessibility and operational gates in the [completion report](PHASE_A_COMPLETION_REPORT.md) remain open. CI success does not authorize merge or deployment.

## Required approval before release

Record the stakeholder's explicit release authorization, the repository owner's confidentiality decision, an eligible independent GitHub approval after the review rule is enabled, the human accessibility assessment, and operational recovery evidence. Recheck that the final PR head and required CI result match at approval time. The approving reviewer must examine the actual diff and publication boundaries. A code author or automation cannot supply independent approval for itself.

## Post-deployment checks after an authorized release

1. Record the approved SHA, PR, merge commit, deployment ID, production target, timestamp and release owner. Confirm the canonical host serves the intended Git SHA.
2. Check the apex and HTTP redirects, certificate, HSTS, CSP and the other documented security headers. Run the production crawl and investigate every non-success result.
3. Verify `/rss.xml` returns HTTP 200 with `application/rss+xml` and `/favicon.ico` returns HTTP 200 with an icon media type. Recheck robots, sitemap, canonical URLs and structured metadata.
4. Exercise navigation, search, map, charts, permitted CSV downloads, contact/newsletter inactive states and consent withdrawal. Confirm restricted indicators have no downloads and held publication routes remain inaccessible.
5. Check the World Bank indicator page for the IMF credit and license link. Compare production Data Vault timestamps and observation counts with the approved snapshot.
6. Record console/network errors, CSP violations, monitoring alerts and screenshot results. Reopen the release if a required check fails.

## Recovery checklist

1. Record the incident, failing deployment and affected routes or data. Identify a previously successful, eligible Vercel deployment and confirm its CI and publication state.
2. Obtain the release owner's rollback authorization. Confirm operator permission and Vercel rollback eligibility. Preserve the current deployment identifier and evidence.
3. Restore the approved target through the Vercel project controls. Record the resulting deployment and alias assignment. Recheck the canonical host, SHA, headers, routes, held content, data and inactive integrations.
4. Record alert delivery and the incident outcome. Fix the source on a reviewed branch and require CI before a subsequent release. [Recovery procedure](../DEPLOYMENT_AND_ROLLBACK.md)

The production checks above are prepared for a future authorized release. They have no result for PR #27 in production.
