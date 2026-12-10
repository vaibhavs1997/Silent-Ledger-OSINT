# GA4 Activation Readiness — Phase 6.2

**Prepared:** 10 December 2026
**Status:** Setup recorded; site instrumentation prepared behind a disabled build switch. Production visitor tracking is **not authorized or active**.

## Account and code audit

The stakeholder reports that the GA4 account and property, **Silent Ledger – Production** web stream for `https://www.silentledger.co.in`, measurement ID `G-3ZF4N5LTDQ`, and linking to the `silentledger.co.in` Search Console Domain property are complete. This is account-side setup, not evidence of visitor collection. The GA4 and Search Console consoles were not independently inspected in this workspace.

Before this change, the site had only a local `silent-ledger-analytics-consent` preference. It had no GA loader, measurement ID, analytics cookie writer, or event sender. No local `.env` or `.env.example` file was present. A read-only fetch of the production homepage HTML on 10 December 2026 found no Google tag URL or `G-3ZF4N5LTDQ`, and its response headers had no `Set-Cookie`. This does not replace a browser network/storage inspection. The connected Vercel account could not be inspected, so production environment variables and GA4 property settings remain unverified.

The prepared integration uses `PUBLIC_GA4_ENABLED` (default `false`) and `PUBLIC_GA4_MEASUREMENT_ID`. Both are required for a future enabled build; the ID is a public identifier, not a credential. The current production configuration must stay disabled. The runtime is rendered only for an enabled build and loads one Google tag only after the versioned `silent-ledger-ga4-consent-v1` choice is explicitly accepted. An earlier acceptance of the local-only preference is ignored. Denial and no choice load no Google script, write no GA cookie, and make no GA request. Withdrawal sets Google's disable flag, denies analytics storage, removes visible `_ga` cookies, and reloads without the tag. It cannot retract data already sent before withdrawal.

The site code prepares only a sanitized page-view event. Its URL omits query strings and fragments; the site code sends no search terms, email addresses, form fields, subscriber data, user IDs, or custom events. Advertising storage, user data, personalization, Google signals, and ad personalization are denied or disabled in the tag configuration. Existing `data-analytics-event` markers remain inert. GA4 Admin can enable additional automatic measurement, so those settings must be inspected before activation.

## Decisions and disclosure still required

- Name the GA4 property owner, privacy owner, backup, and incident contact. Record the exact measurement purpose and approved audience regions.
- Have qualified privacy counsel approve the consent model and the final privacy notice before enabling the build switch. The current privacy page remains a legal-hold draft and describes GA4 as inactive. Its wording must be revised and approved to identify Google as processor/recipient, page-view data and any cookies after consent, purpose, legal basis, retention, transfers, withdrawal, and request/contact route. Do not activate while the official contact email is unconfigured.
- In GA4 Admin, inspect the web stream for existing or connected Google tags so the site does not install a duplicate. Turn off unneeded enhanced measurement, especially site search and outbound clicks, and any automatic events that could carry query strings or identifiers. Verify Google signals, ads personalization, data sharing, and cross-domain measurement settings.
- Decide and record the shortest justified user/event retention setting and whether new activity resets it. Record deletion and access procedures. Do not infer property settings from the code.
- Confirm production and preview environment variables. Keep `PUBLIC_GA4_ENABLED=false` or absent in every production deployment until a separate stakeholder activation authorization. Do not add the measurement ID to production configuration yet unless that authorization covers it.
- Review cookie domain and withdrawal behavior on the canonical production host. A client can stop future collection and delete accessible cookies; it cannot erase previously processed data without a separate request process.

## Validation and later activation procedure

### Technical validation — 10 December 2026

Ubuntu GitHub Actions run [48514276181](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48514276181) passed on commit `94c307b44babd1512fcdd8a4dcf9e3a4f853e331` (PR #4). Passing steps: `npm ci`, Astro sync, typecheck, Astro check, lint, format check, unit tests, Python tests, Chromium install, production build, standard Playwright E2E, GA4 readiness Playwright tests, and visual regression tests. Visual baselines and thresholds were not changed. GitHub emitted a Node 20 deprecation annotation for the existing `actions/*@v4` workflow actions; it did not fail the run.

Earlier local Windows checks had Astro/Rolldown path-resolution failures; Ubuntu CI validates those paths successfully. Local ESLint and changed-file formatting had passed before the CI run.

The GA4 browser tests verify default-off behavior even after a legacy local “allow”, no Google requests or GA cookies before consent, denial, explicit new consent, a single script request, and withdrawal followed by navigation without another Google request and with `_ga` cookies cleared. The isolated test intercepts the Google script and uses dummy ID `G-TEST12345`; it does not send requests to the production property. The test exercises the omitted production measurement ID as the default configuration and a valid dummy ID in the enabled configuration. The environment schema requires `PUBLIC_GA4_MEASUREMENT_ID` to match the `G-` format when enabled, so missing or malformed IDs fail the build before tag rendering.

Technical CI readiness is **PASS** for the requested code and automated checks. Production activation readiness remains conditional on separate stakeholder approval, privacy/legal review, property/environment inspection, and production network review described above.

## Integration closure — 10 December 2026

- Latest requested PR CI run [48514668234](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48514668234) completed successfully on `ef631b994b37eeb3e5ce4933a9e5605d29a489ad`. This reran the full Ubuntu workflow, including Astro checks, unit tests, production build, E2E, GA4 readiness, and visual regression.
- PR [#4](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/pull/4) is already merged at `4aa2df9841ba6f9ced86e0e1239267840232263d` (merged 10 December 2026 09:27:37 UTC). The merge occurred before this closure pass; no merge action was taken here. Main CI [48514751650](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48514751650) passed on the merge commit. Vercel reported production deployment complete for that commit.
- Repository configuration contains no GA4 enable value; `PUBLIC_GA4_ENABLED` defaults to `false`, and no local or tracked deployment environment file sets it to `true`. Vercel production and preview environment settings were not accessible for direct inspection, so absence of an account-side override is not independently confirmed.
- On 10 December 2026, the production homepage returned HTTP 200. A direct HTML scan found no Google tag script, `gtag`, Google Analytics URL, or production measurement ID; response headers contained no `Set-Cookie`. Browser automation was unavailable in this session, so live browser network requests and browser storage were **not directly inspected**. The CI browser tests provide automated simulated coverage but are not a substitute for a live production browser check.
- **Final merge readiness: PASS** (merge already completed; main CI and deployment succeeded). **Production GA4 tracking state: no tag or cookie observed in the HTTP response; browser-level request/storage verification and Vercel account environment inspection remain unverified.** GA4 tracking remains disabled by default and no activation was performed.

Publication and legal holds remain. No article or policy was released; privacy, terms, and CBAM holds remain; Brevo, advertising, and payments remain inactive; official email remains unconfigured; Phase 7 has not started.

1. Run `npm run typecheck`, `npm run astro:check`, `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e`. The default-mode browser test checks that even a legacy local “allow” choice causes no Google request or GA cookie.
2. Run `npm run test:ga4-readiness` in the isolated local configuration. The test uses a dummy `G-TEST12345` ID and intercepts the Google script, so it does not send analytics to the production property. It checks no-choice, legacy choice, rejection, acceptance, and withdrawal.
3. Inspect the built production HTML and assets for Google tag URLs, `G-3ZF4N5LTDQ`, and `_ga` cookies while the switch is off. Inspect first visit, rejection, acceptance, withdrawal, navigation, and browser restart in a non-production preview with approved disclosure. Test relevant regions and browsers; ensure no Google request before explicit consent and no duplicate tag.
4. After the privacy, ownership, property-setting, consent, and live-network evidence is approved, obtain a **separate written production activation decision**. Only then set `PUBLIC_GA4_ENABLED=true` and `PUBLIC_GA4_MEASUREMENT_ID=G-3ZF4N5LTDQ` in the approved deployment environment and redeploy. The build fails if the switch is true without a valid `G-` ID.
5. Check production first visit, reject, accept, withdrawal, cookies, network requests, DebugView/Realtime, and the public privacy wording. If any gate fails, restore `PUBLIC_GA4_ENABLED=false` and redeploy; disable collection in the property as needed. Record the release owner, time, results, and rollback.

Search Console linking does not authorize GA4 visitor collection. All article and policy drafts, privacy and terms legal holds, CBAM hold, and Brevo, advertising, payment, and Phase 7 restrictions remain in force.
