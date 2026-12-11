# Master Completion Roadmap — Phase A

**Date:** 2026-12-11 (Asia/Calcutta)
**Scope:** Technical stabilization and launch audit only. This roadmap does not approve publication, deployment, data-provider activation, GA4, newsletter, advertising, payment, or a subsequent project phase.

## Acceptance gates

| Gate | Status | Evidence / remaining work |
|---|---|---|
| Work from latest main on a dedicated branch | PASS | Branch `feat/phase-a-technical-stabilization`, based on refreshed `origin/main` at `e7e01ac4d242962945dd7dce686c73eb066cfca9`. |
| Preserve existing working tree and legal/publication holds | PASS | Initial tree was clean. No protected content, legal hold, integration, or unrelated page was changed. |
| Repository merge safeguards audited | FAIL / stakeholder action | `main` has no branch protection or repository rulesets; see audit. No setting changed and auto-merge remains disabled. |
| Website crawl complete | PARTIAL | 60 GET requests from sitemap, route inventory, navigation, and query variants were inspected in the prior crawl; external links and live browser behavior remain unverified. See crawl report. |
| Homepage visuals stabilized | PARTIAL | Reviewed Ubuntu actual vs expected/diff. Eight stale homepage snapshots refreshed on this branch; thresholds unchanged. Full CI must verify all affected and unaffected snapshots. |
| Functional, security, accessibility, performance audit | PARTIAL | Automated repository tests exist; several production/live and Lighthouse checks cannot currently be confirmed from this Windows session. See separate reports. |
| Static checks | PARTIAL | Lint and Python unit tests pass. Windows Application Control blocks Astro native compiler; local typecheck depends on Astro sync. Existing broad formatting check flags pre-existing files. |
| Full Ubuntu CI | BLOCKED | Requires pushing the branch and a GitHub Actions run. Current `gh` token is invalid and outbound DNS is unavailable in this environment. |
| Three consecutive successful final-commit CI runs | NOT STARTED | Requires GitHub access and a green first full CI run. |
| Draft PR | BLOCKED | Feature branch is pushed. GitHub connector denied PR creation (403), GitHub CLI reports invalid token, and the browser session is signed out. Authenticate GitHub to create the draft PR and start candidate CI. |

## Scope safeguards

- Do not merge, enable auto-merge, push to `main`, or promote a deployment.
- Keep the legal and publication holds and inactive integrations in force.
- Do not activate new providers, GA4, newsletters, advertising, or payments.
- Do not weaken test thresholds or bypass Windows security policy.

## Findings severity

Critical: verified publication/security boundary failure. High: material launch risk or required control absent. Medium: meaningful incomplete validation or usability issue. Low: minor documentation or polish. Absence of a finding is not treated as verification where the audit was not run.
