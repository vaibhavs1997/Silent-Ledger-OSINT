# Integration Activation Checklist

Status: **planning only**. No integration is activated, no newsletter provider is selected, and no credentials are present or requested by this document. The instructions below do not authorize any setup or activation.

For the current decision round, see the [Brevo preferred-candidate review](./BREVO_CANDIDATE_REVIEW.md) and [Search Console approval preparation](./SEARCH_CONSOLE_APPROVAL_PREP.md). A preferred candidate is not a provider selection or activation approval.

## Activation runbooks — only after separate written approval

### Google Search Console

1. An authorized site owner signs in to Search Console and adds the approved property. Prefer a **Domain property** for `silentledger.co.in` when the owner controls DNS; it covers protocol and subdomain variants.
2. Copy the verification TXT record from Google's ownership wizard and add it through the domain's DNS provider. Do not put DNS credentials in the repository or share them in a ticket. Keep any existing owner verification records intact.
3. If stakeholders choose a URL-prefix property instead, use only a verification method authorized by the owner. The project has an optional `PUBLIC_GOOGLE_SITE_VERIFICATION` meta-tag setting, but it is not populated by this task. Do not use Analytics or Tag Manager verification while those services are inactive.
4. After verification, test the production sitemap index at `https://www.silentledger.co.in/sitemap-index.xml`, confirm canonical-host URLs and exclusion of draft/unapproved entries, then submit that URL in the Search Console Sitemaps report.
5. Record the property owner, verification method, submission date, and any processing errors. A successful submission is not a guarantee of indexing.

### Google Analytics 4

1. Before creating a property, stakeholders document a specific measurement purpose, accountable owner, retention period, data-sharing choices, and regions where visitors are expected.
2. Obtain privacy/legal review of the consent model, provider terms, disclosures, and applicable laws. The current `silent-ledger-analytics-consent` control only saves a local choice; it does **not** implement GA4 consent gating.
3. After approval, an authorized Analytics administrator creates the property and web data stream using Google's setup guide. Review enhanced measurement and disable events not needed for the approved purpose; use a minimal event dictionary.
4. Implement consent gating as a reviewed code change. Do not load GA4, set analytics cookies, or send analytics requests before the required consent. Do not send search text, email addresses, form content, or other direct identifiers.
5. Keep the measurement ID in the approved deployment configuration; it is an identifier, not a password. Do not add Google account credentials, service-account keys, or other secrets to source control.
6. Test first visit/no choice, accept, reject, and withdrawal in each relevant region. Inspect network requests, cookies, and local storage to verify that reject/withdrawal prevents collection and that the privacy notice matches behavior. Require a separate release approval before production activation.

### Newsletter

1. Do not choose a vendor until stakeholders approve the product purpose and privacy owner. Compare provider terms, data location/transfers, subprocessors, security, retention, export/deletion, and unsubscribe/suppression support.
2. Approve the fields, consent wording, sender identity, frequency expectation, double-opt-in process, retention, and complaint/withdrawal workflow. Update the privacy notice before collecting any address.
3. Implement a server-side submission endpoint; the current preview form is disabled and has no provider or endpoint. Keep provider credentials in protected production environment variables, never in browser code or source control.
4. Add validation, abuse controls, duplicate handling, generic response messages, and failure handling. Verify that consent evidence, unsubscribe, deletion, and suppression work end to end.
5. Test timeout, invalid address, duplicate, confirmation, withdrawal, unsubscribe, deletion, and provider outage. Confirm that no external provider request occurs before the approved form is submitted.
6. Activate only after a separately approved deployment and verify the live data flow against the notice.

These are preparation instructions only. No account, property, provider, DNS change, tag, form endpoint, credential, or integration has been created or activated.

## Newsletter provider

- [ ] Select provider only after editorial and privacy-owner approval.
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
- [ ] Configure the measurement ID only through protected deployment configuration after approval.
- [ ] Ensure no analytics request, cookie, or identifier is set before required consent; verify decline and revocation.
- [ ] Use a minimized event schema. Do not send search query text, email addresses, source form content, or other direct identifiers.
- [ ] Test network requests and browser storage for accept, reject, revoke, and no-choice states in every relevant region.
- [ ] Maintain a written event dictionary and retention/deletion process.

## Google Search Console

- [ ] Confirm an authorized stakeholder controls the Google account and domain/DNS.
- [ ] Verify the `https://www.silentledger.co.in/` URL-prefix property or the approved domain property using an owner-controlled method. Preserve an additional verification method where practical.
- [ ] Do not expose credentials; the site-verification token is public proof-of-ownership metadata and must be treated as configuration, not a password.
- [ ] Confirm the sitemap index is reachable, valid, canonical-host-only, and excludes draft/unapproved entries.
- [ ] An authorized verified owner may submit `https://www.silentledger.co.in/sitemap-index.xml` in Search Console; confirm success and review processing errors.
- [ ] Record submission date and owner in the release log. Submission does not guarantee indexing.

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
