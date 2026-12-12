# Deployment and rollback

Silent Ledger runs on Vercel as a static Astro project. The production Git branch is `main`. The canonical origin is `https://www.silentledger.co.in`. See the [technical audit](website-completion/TECHNICAL_AUDIT.md) for the dated deployment record.

## Release verification

1. Identify the approved candidate SHA. Check the required GitHub Actions `validate` job, including the clean install, audits, Astro build, metadata and CSP checks, browser tests and visual tests.
2. Review the preview for publication holds, inactive integrations, and the approved canonical origin. Obtain explicit authorization for the merge or promotion.
3. After the authorized release, inspect the deployment returned for the canonical hostname. Match its Git SHA and production target to the release record and confirm its state is READY.
4. Check redirects, response headers, representative routes, feeds, assets, error responses, and production crawl results. Record the deployment ID, commit, time and evidence.

## Recovery

1. Record the affected deployment and incident scope. Identify an earlier production deployment with successful CI and acceptable publication, data and integration states. Verify rollback eligibility with the Vercel project owner.
2. Obtain release-owner authorization. Use Vercel's rollback action for the selected eligible deployment. Record the previous and restored deployment IDs. Restoring an earlier build also restores its build-time configuration.
3. Verify the canonical hostname, Git SHA, routes, headers, Data Vault timestamps and integration states. Record the impact and checks.
4. Correct the source on a reviewed branch and run full CI. Resume production promotion only after separate release authorization. Preserve repository history.

The project owner must verify current access and eligibility before an incident. The technical audit records the limits of the read-only inspection. [Vercel rollback procedure](https://vercel.com/docs/instant-rollback)

## Phase A.1 pre-release tabletop

Before approving a release, record the canonical hostname's current deployment ID and Git SHA, match its CI result and public smoke checks, and ask the intended operator to inspect the eligible rollback targets without confirming a rollback. After an authorized release, confirm the recorded deployment remains selectable. Record the operator and evidence privately. During recovery, verify RSS media type, favicon, security headers, Data Vault attribution, public routes and publication boundaries as well as the restored SHA. The [operational readiness record](website-completion/PHASE_A_1_OPERATIONAL_READINESS.md) identifies the observed fallback, failed predecessor and permission gap.
