# Phase A.1 governance and operational readiness

**12 December 2026 · Owner decisions pending.** Read-only API and DNS checks covered the personal GitHub repository, Vercel production project and live domain. PR #27 had head `e7df2b8f2271513489da1b9d763672507531729a` at the governance inspection. Recheck subsequent heads against their own required CI and approval.

## GitHub governance

| Check | Observed result |
| --- | --- |
| Effective protection | Active ruleset 29272253 targets `refs/heads/main` with no exclusions or bypass actors. It requires a PR and strict up-to-date GitHub Actions check `validate` from integration 15368, dismisses stale approvals, requires resolved review threads, and blocks force-push and deletion. |
| Approval | Required approving reviews equals 0. The paginated collaborator endpoint with all affiliations returned exactly one account, the repository administrator and PR author. PR #27's review list and requested-reviewer list were both empty. There is currently no eligible independent approver in the collaborator roster. |
| Visibility transition | The authenticated user endpoint omitted plan information. For a personal private repository, the owner must demonstrate GitHub Pro or another applicable private-ruleset entitlement. GitHub Free supports these rulesets for public repositories. The current public ruleset alone cannot establish post-conversion enforcement. |

[Current main rules](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/rules/29272253) · [PR #27](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/pull/27) · [Private ruleset availability](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)

**Owner configuration and evidence**

1. Nominate a human who did not author the change and is authorized to see the repository's material. Verify their identity privately, grant write access with owner approval, and confirm the accepted collaborator grant. A pending invitation cannot satisfy the gate.
2. Edit the existing main ruleset's pull request rule. Set `required_approving_review_count` to **1**. Preserve every other rule, check, check source, strictness, stale-review dismissal, thread resolution, active enforcement and empty bypass list.
3. Re-read `rules/branches/main` and `rulesets/29272253` under the repository API. Capture the effective count, scope and check source. Request review from the eligible collaborator on the final candidate and record their genuine APPROVED review, head SHA, timestamp, resolved threads and successful required check. A later push requires re-verification.
4. Before any visibility change, verify actual plan/entitlements and private Actions budget, backup and restore plan, and Vercel access to the private source. Make a change only with explicit owner authorization. Immediately afterward repeat the effective-rule and reviewer-access reads, confirm validation runs on a non-release PR, and verify preview build and existing production alias. If any control is ineffective, hold release until restored. [Repository confidentiality plan](REPOSITORY_CONFIDENTIALITY_PLAN.md)

## Rollback tabletop

| Production record | Exact CI | Use |
| --- | --- | --- |
| Current `dpl_5hafiAxGHbg4wuUippLJ5BUS9QhS`, `d9572029` | [Passed](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48779005499) | Canonical hostname lookup returned READY on main. Record as pre-release fallback for a future authorized promotion; reconfirm eligibility after promotion. |
| Immediately prior `dpl_Hw3rnWamDit9Gcg797fiTBnT8AL7`, `94ab8e7` | [Failed](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48774459370) | Exclude from the known-good list. |
| Earlier `dpl_565fXQC4qn3wrHSPFgwTvkyvMczt`, `84c89ec` | [Passed](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48762272382) | Historical candidate only. Its deployment age, eligibility and coverage of subsequent fixes require owner review. |

The deployment inventory read succeeded. The separate rollback-candidate inventory returned HTTP 403 for the project and team. This credential could not confirm rollback eligibility. The Vercel CLI was unavailable. The project owner must open the rollback selector using the intended operator account, verify the exact fallback appears and the operator has permission, record a dated redacted reference, and exit before confirmation. No production rollback occurred. Vercel documents plan-specific targeting limits. [Rollback procedure](../DEPLOYMENT_AND_ROLLBACK.md) · [Vercel rollback eligibility](https://vercel.com/docs/instant-rollback)

## Uptime monitoring and alert delivery

The Vercel project returned an empty drain list. Prior inspection found Observability Plus disabled. Neither result identifies any third-party uptime monitor or monitored destination. No confirmed recipient, authorized destination or alert receipt was available. Delivery remains pending.

The owner should designate a primary recipient and backup privately. Using the existing monitoring service if available, check HTTPS from outside Vercel, canonical redirects and a meaningful homepage response. Proposed initial thresholds are five-minute probes, escalation after two consecutive failures, and a recovery notification. Include certificate-expiry warning and a periodic check that the public Data Vault snapshot remains readable. Record the service, interval, thresholds, dashboard reference and escalation owner. Use the provider's test-notification function after the owner confirms the destination. Capture send time, event ID, receipt time, human acknowledgement and recovery delivery privately. A successful page request alone cannot demonstrate alert delivery.

## Search Console, DNS and account recovery

- **Search Console.** The 10 December ownership and submission record is stakeholder-reported. A property owner should provide dated, redacted evidence of verified Domain property access, submitted sitemap processing status, URL Inspection for the canonical homepage, Page Indexing coverage, and desktop/mobile Core Web Vitals coverage. Record field reports with insufficient traffic as unavailable. Classify a defect only when supported by inspection, indexing or performance evidence. [Project verification record](../phase-6-2/SEARCH_CONSOLE_APPROVAL_PREP.md) · [Google field-data requirements](https://support.google.com/webmasters/answer/9205520)
- **Domain.** Both domain bindings were verified by the Vercel project API. Vercel reports external domain service. Public DNS returned ns67.domaincontrol.com and ns68.domaincontrol.com. These reads establish routing and binding; registrar ownership, expiry, renewal payment, transfer lock and recoverability require registrar evidence. Record the responsible operator and backup privately, plus a dated redacted registration/renewal check.
- **Account recovery.** The owner must inspect GitHub, Vercel, registrar/DNS, Search Console and monitoring access, confirming a responsible human, backup access or documented provider recovery, MFA, recovery-method custody and an accessible private recovery runbook. Verify with a non-disruptive owner walkthrough or redacted provider status. Record dates and evidence references only. Keep credentials, recovery codes, recipient addresses and billing identifiers in private custody.

**Release gate.** Obtain evidence of the enabled review rule and genuine approval, a usable rollback target and authorized operator, acknowledged alert delivery, and accountable recovery arrangements. The current project reads provide no authorization for a visibility change, billing change, merge, promotion or rollback.
