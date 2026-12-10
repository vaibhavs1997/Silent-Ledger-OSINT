# Integration Activation Checklist

Status: **Search Console Domain property activated on 10 December 2026 by stakeholder report; sitemap processing and actual indexing pending**. The stakeholder also reports completed GA4 account, property, web stream, and Search Console linking. GA4 production visitor tracking remains inactive and requires separate approval. Brevo provider selection is approved, but implementation and activation are not authorized. No credentials are present or requested by this document.

For the current decision round, see the [Brevo provider-selection record](./BREVO_CANDIDATE_REVIEW.md) and [Search Console verification record](./SEARCH_CONSOLE_APPROVAL_PREP.md). Provider selection does not authorize implementation or activation.

## Activation runbooks and decision gates

### Google Search Console

**Completed by stakeholder report on 10 December 2026:** Domain ownership verified through DNS; sitemap successfully submitted; sitemap live URL test passed; crawl allowed and page fetch successful; homepage indexing requested. Sitemap processing and actual indexing remain pending. This authorization does not extend to GA4 or other integrations. See the verification record.

1. An authorized site owner signs in to Search Console and adds the approved property. Prefer a **Domain property** for `silentledger.co.in` when the owner controls DNS; it covers protocol and subdomain variants.
2. Copy the verification TXT record from Google's ownership wizard and add it through the domain's DNS provider. Do not put DNS credentials in the repository or share them in a ticket. Keep any existing owner verification records intact.
3. If stakeholders choose a URL-prefix property instead, use only a verification method authorized by the owner. The project has an optional `PUBLIC_GOOGLE_SITE_VERIFICATION` meta-tag setting, but it is not populated by this task. Do not use Analytics or Tag Manager verification while those services are inactive.
4. After verification, test the production sitemap index at `https://www.silentledger.co.in/sitemap-index.xml`, confirm canonical-host URLs and exclusion of draft/unapproved entries, then submit that URL in the Search Console Sitemaps report.
5. Record the property owner, verification method, submission date, and any processing errors. A successful submission is not a guarantee of indexing.

### Google Analytics 4

**Account-side setup reported complete:** The `https://www.silentledger.co.in` web stream is **Silent Ledger – Production**, measurement ID `G-3ZF4N5LTDQ`, linked to the `silentledger.co.in` Search Console property. These settings were not independently inspected. Site instrumentation is prepared behind a disabled build switch; see [GA4 activation readiness](./GA4_ACTIVATION_READINESS.md). Production visitor tracking is not authorized.

1. Before creating a property, stakeholders document a specific measurement purpose, accountable owner, retention period, data-sharing choices, and regions where visitors are expected.
2. Obtain privacy/legal review of the consent model, provider terms, disclosures, and applicable laws. The current `silent-ledger-analytics-consent` control only saves a local choice; it does **not** implement GA4 consent gating.
3. The property and web stream are already created by stakeholder report. Before activation, review enhanced measurement and disable events not needed for the approved purpose; use a minimal event dictionary.
4. Implement consent gating as a reviewed code change. Do not load GA4, set analytics cookies, or send analytics requests before the required consent. Do not send search text, email addresses, form content, or other direct identifiers.
5. Keep the measurement ID in the approved deployment configuration; it is an identifier, not a password. Do not add Google account credentials, service-account keys, or other secrets to source control.
6. Test first visit/no choice, accept, reject, and withdrawal in each relevant region. Inspect network requests, cookies, and local storage to verify that reject/withdrawal prevents collection and that the privacy notice matches behavior. Require a separate release approval before production activation.

### Newsletter

**Brevo is the approved provider selection only.** Do not implement or activate a newsletter connection without separate authorization.

1. Brevo is selected as the provider. Before implementation, approve the product purpose and privacy owner and review provider terms, data location/transfers, subprocessors, security, retention, export/deletion, and unsubscribe/suppression support.
2. Approve the fields, consent wording, sender identity, frequency expectation, double-opt-in process, retention, and complaint/withdrawal workflow. Update the privacy notice before collecting any address.
3. Implement a server-side submission endpoint; the current preview form is disabled and has no provider or endpoint. Keep provider credentials in protected production environment variables, never in browser code or source control.
4. Add validation, abuse controls, duplicate handling, generic response messages, and failure handling. Verify that consent evidence, unsubscribe, deletion, and suppression work end to end.
5. Test timeout, invalid address, duplicate, confirmation, withdrawal, unsubscribe, deletion, and provider outage. Confirm that no external provider request occurs before the approved form is submitted.
6. Activate only after a separately approved deployment and verify the live data flow against the notice.

The Search Console results were supplied by the stakeholder and were not independently inspected in this workspace. No Brevo account, tag, form endpoint, credential, or newsletter integration has been created or activated by this decision record.

## Newsletter provider

- [x] Record Brevo provider selection approval on 10 December 2026; implementation and activation remain unauthorized.
- [ ] Review processor terms, data location/transfers, subprocessors, security, breach notice, deletion, export, and retention.
- [ ] Approve sender identity, list ownership, consent copy, signup purpose, and frequency expectations.
- [ ] Define double opt-in/confirmation, consent timestamp and version, unsubscribe, suppression, deletion, duplicate, and complaint paths.
- [ ] Require server-side submission; no provider secret or subscriber record in browser code, repository, logs, screenshots, or analytics.
- [ ] Store credentials only in protected production environment variables; never commit them.
- [ ] Rate-limit and validate requests; use generic response text that does not disclose subscription status.
- [ ] Test provider timeout/failure, invalid address, duplicate submission, consent withdrawal, unsubscribe, and deletion.
- [ ] Do not enable the existing disabled form until the entire path and privacy notice are approved.

## Google Analytics 4

- [ ] Approve a specific measurement purpose, accountable owner, retention, data-sharing settings, and regional applicability with qualified privacy review.
- [ ] Approve consent categories and policy text before adding any GA tag or measurement ID.
- [x] Record the completed account, property, web stream, measurement ID, and Search Console link as reported on 10 December 2026.
- [ ] Inspect GA4 Admin, connected tags, enhanced measurement, retention, data sharing, Google signals, and production environment configuration.
- [ ] Configure the measurement ID and enable the build switch only in the approved deployment environment after separate activation authorization.
- [ ] Confirm in local, preview, and production checks that no Google script, request, cookie, or identifier appears before explicit versioned consent; verify decline and withdrawal.
- [ ] Use a minimized event schema. Do not send search query text, email addresses, source form content, or other direct identifiers.
- [ ] Test network requests and browser storage for accept, reject, revoke, and no-choice states in every relevant region.
- [ ] Maintain a written event dictionary and retention/deletion process.

## Google Search Console

- [ ] Record the named Google account and DNS owners; their identities have not been supplied for this record.
- [x] Verify the authorized Domain property `silentledger.co.in` through DNS, as reported by the stakeholder on 10 December 2026. Preserve the verification record and an additional method where practical.
- [ ] Do not expose credentials; the site-verification token is public proof-of-ownership metadata and must be treated as configuration, not a password.
- [x] Confirm by read-only fetch on 10 December 2026 that the sitemap index is reachable, canonical-host-only, and excludes draft/unapproved entries.
- [x] Submit `https://www.silentledger.co.in/sitemap-index.xml` in Search Console; stakeholder reports success on 10 December 2026.
- [x] Record that the sitemap live URL test passed, crawl was allowed, page fetch succeeded, and homepage indexing was requested on 10 December 2026.
- [ ] Review sitemap processing and actual indexing; both remain pending. Submission and an indexing request do not guarantee indexing.

## Cross-integration release gate

- [ ] Stakeholders approve the relevant privacy/editorial policy text and provider terms.
- [ ] Review data flow, consent behavior, retention, deletion, incident contact, and ownership.
- [ ] Confirm no external requests occur while each feature is disabled.
- [ ] Run typecheck, lint, unit, functional, visual, build, and production smoke checks.
- [ ] Verify public copy and behavior match active configuration.
- [ ] Record explicit activation approval before changing production settings.

## Official setup references

- [Google Analytics setup guide](https://support.google.com/analytics/answer/9304153?hl=en)
- [Google Analytics privacy and data controls](https://support.google.com/analytics/answer/12017362?hl=en)
- [Google user consent policy](https://www.google.com/about/company/user-consent-policy/)
- [Search Console ownership verification](https://support.google.com/webmasters/answer/9008080?hl=en)
- [Search Console sitemap submission](https://support.google.com/webmasters/answer/7451001?hl=en)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
