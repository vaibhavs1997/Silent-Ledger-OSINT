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

Local validation on 10 December 2026: ESLint, changed-file Prettier, and `git diff --check` passed; TypeScript passed before the Windows Astro sync attempt. Astro check and build failed in the repository's existing Windows Rolldown/WASI path-resolution setup, and Vitest could not load its config for the same reason. The isolated Playwright server could not start under that setup. The default and enabled-mode browser checks are wired into Ubuntu CI but have not yet passed there. Treat runtime validation as an open activation gate.

1. Run `npm run typecheck`, `npm run astro:check`, `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e`. The default-mode browser test checks that even a legacy local “allow” choice causes no Google request or GA cookie.
2. Run `npm run test:ga4-readiness` in the isolated local configuration. The test uses a dummy `G-TEST12345` ID and intercepts the Google script, so it does not send analytics to the production property. It checks no-choice, legacy choice, rejection, acceptance, and withdrawal.
3. Inspect the built production HTML and assets for Google tag URLs, `G-3ZF4N5LTDQ`, and `_ga` cookies while the switch is off. Inspect first visit, rejection, acceptance, withdrawal, navigation, and browser restart in a non-production preview with approved disclosure. Test relevant regions and browsers; ensure no Google request before explicit consent and no duplicate tag.
4. After the privacy, ownership, property-setting, consent, and live-network evidence is approved, obtain a **separate written production activation decision**. Only then set `PUBLIC_GA4_ENABLED=true` and `PUBLIC_GA4_MEASUREMENT_ID=G-3ZF4N5LTDQ` in the approved deployment environment and redeploy. The build fails if the switch is true without a valid `G-` ID.
5. Check production first visit, reject, accept, withdrawal, cookies, network requests, DebugView/Realtime, and the public privacy wording. If any gate fails, restore `PUBLIC_GA4_ENABLED=false` and redeploy; disable collection in the property as needed. Record the release owner, time, results, and rollback.

Search Console linking does not authorize GA4 visitor collection. All article and policy drafts, privacy and terms legal holds, CBAM hold, and Brevo, advertising, payment, and Phase 7 restrictions remain in force.
