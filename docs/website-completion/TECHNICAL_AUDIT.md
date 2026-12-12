# Technical audit

Reviewed on 12 December 2026. The GitHub main branch and Vercel production alias both reported `d9572029aa03ff94bf24677964b1893808ca3adc`. Findings below distinguish repository settings, deployed behavior and changes proposed by the verification branch.

## Repository controls

| Control | Live evidence | Assessment |
| --- | --- | --- |
| Main branch | Effective branch rules include deletion and non-fast-forward restrictions, a pull request requirement and strict `validate` from GitHub Actions (integration 15368). Ruleset 29272253 is active, targets main and lists zero bypass actors. Auto-merge is disabled. | PR and current CI enforced. The classic protection endpoint returns 404 because enforcement comes from a ruleset. |
| Review gate | The ruleset dismisses stale reviews and requires resolved conversations. Its approving-review count is **0**. | High governance gap against the previously documented independent-approval control. An administrator must configure one required approval and ensure an eligible second reviewer is available. |
| Dependabot | Paginated open-alert endpoint returned zero. Security updates are enabled. The checkout has no periodic version-update configuration. | Prior disabled-alert finding superseded. Security updates and periodic version-update PRs are separate settings. |
| Secret scanning | Repository metadata reports secret scanning and push protection enabled. The open-alert endpoint returned zero. Non-provider pattern detection and validity checks are disabled. | Verified for configured detectors. Tracked path inventory found no environment file, private-key extension, PDF, Word or Excel document. Contents and historical clones have no blanket clearance. |
| Workflow access | Repository default token permissions are read-only, and workflow PR approval is disabled. All three tracked workflows use `contents: read`. The scheduled fetch uploads artifacts and has no push step. | Read-only scope verified. Third-party supply-chain exposure remains through action major-version tags and floating tool/runtime versions. |
| Source exposure | GitHub marks the repository public. Main tracks five editorial drafts, one draft test fixture, one withdrawn item, and four approval packages. The stakeholder review includes legal and editorial holds. | High. Public-source access persists even when a page is absent from the site. The owner must classify the material, restrict access as appropriate and assess branches, history, forks and existing copies. Moving current files alone cannot revoke previous access. |

Evidence comes from authenticated reads of repository metadata, effective branch rules, ruleset detail, repository alert counts and Actions permissions. [Active ruleset](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/rules/29272253) · [GitHub rule definitions](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)

## Dependencies and build

- The committed npm v3 lockfile supported a clean Ubuntu `npm ci`. A fresh registry-backed `npm audit --audit-level=low` reported zero vulnerabilities on 12 December.
- Baseline Python requirements specified only `requests`. The verification branch pins the five packages resolved in the baseline Ubuntu job. Its Ubuntu `pip-audit` reported no known vulnerabilities. A fresh isolated Windows installation of these exact pins passed `pip check`; each version's PyPI release metadata listed zero advisories on 12 December. Windows Application Control blocked the local pip-audit import of tomli. The Windows ingestion tests passed with a character-detector warning.
- The Python pins fix package-version drift. CI still resolves operating-system images, Node and Python versions, action tags and audit tooling over time. Byte-identical build output across dates has not been demonstrated.
- Baseline Ubuntu CI passed Astro sync, TypeScript, Astro checks, ESLint, formatting, build including metadata and CSP hashes, 18 unit tests, 3 Python tests, 27 end-to-end tests, 1 GA4 readiness test, 54 visual tests, production crawl and both Lighthouse captures. Earlier failing merge runs and local Windows issues describe earlier executions. Use the final completion report for candidate-specific results. [Baseline Ubuntu run](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48779005499)

## Production and recovery

- Looking up the canonical hostname in Vercel returned READY production deployment `dpl_5hafiAxGHbg4wuUippLJ5BUS9QhS`, source branch main and the full baseline SHA above. Both www and apex appear on the deployment alias list. Project framework is Astro.
- The production environment inventory returned two production-targeted GA4 keys and zero hidden production entries. The read used decryption disabled. The deployed homepage returned HTTP 200, with the public analytics control set to false, no enabled control and no Google tag loader URL. The canonical origin is supplied by the source default. See the route and crawl reports for rendered URLs, production headers and other public integration checks.
- The production list included two earlier READY deployments. The immediately preceding deployment's SHA `94ab8e7` has failed main CI and requires diagnosis before it could be considered a recovery target. The Vercel rollback-candidate permission returned HTTP 403. The owner must verify an eligible, tested target and release-authority access. The corrected [recovery procedure](../DEPLOYMENT_AND_ROLLBACK.md) documents the checks. No live rollback drill occurred.
- A production runtime query grouped error/fatal logs over 30 minutes and returned no groups. The team endpoint reported Observability Plus disabled. Runtime logs have limited coverage for a static site. No external availability alert, monitored contact or end-to-end incident notification was evidenced. The operator must supply a monitor and delivery test or identify the existing evidence.
- Search Console's DNS verification and sitemap submission were stakeholder-reported on 10 December. Current coverage, accepted sitemap, indexing and field Web Vitals require account evidence.

Historical claims that branch rules, Dependabot and production headers were absent must be evaluated against these dated API reads and the current [crawl report](WEBSITE_CRAWL_REPORT.md). Technical review does not authorize editorial releases, removal of holds, or commercial activation.
