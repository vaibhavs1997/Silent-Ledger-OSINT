# Brevo Newsletter Candidate Review

**Prepared:** 9 December 2026

**Decision state:** Brevo provider selection approved by the stakeholder on 10 December 2026. Implementation and activation are not authorized. No account opening, credential setup, subscriber collection, form enablement, or email sending is recorded.

## Why Brevo is the preferred candidate

Brevo's [published plan guide](https://help.brevo.com/hc/en-us/articles/208589409-About-Brevo-s-pricing-plans) lists a free tier with 300 sends per day and a Starter tier from USD 9 per month. Starter pricing and contact limits vary with monthly send volume; the guide says tier limits can lead to automatic upgrades. Confirm the current quote, taxes, billing currency, and expected list size before a purchase decision. Brevo [describes EU database storage](https://help.brevo.com/hc/en-us/articles/360001005510-Data-storage-location), but that statement alone does not resolve all processing, access, subprocessor, or transfer questions.

The existing Silent Ledger signup is a disabled preview. The site has no submission endpoint or subscriber database. The preferred implementation, if later approved, is a server-side submission path with a reviewed double-opt-in flow and protected credentials. Brevo [documents double confirmation for its forms](https://help.brevo.com/hc/en-us/articles/208771869-Create-a-sign-up-form-in-Brevo) and a [separate automation path for external forms](https://help.brevo.com/hc/en-us/articles/27353832123026-Set-up-a-double-opt-in-process-for-a-sign-up-form-created-outside-of-Brevo); the latter needs specific design review for this site's form. Do not choose or configure either path yet.

## Decision dossier to complete

- [ ] Name the legal operator, privacy owner, newsletter editor, sender identity, and incident/contact backup.
- [ ] Review Brevo's current [Data Processing Agreement location](https://help.brevo.com/hc/en-us/articles/15403782599570-Where-can-I-find-the-Data-Processing-Agreement-DPA), subprocessors, transfers, access, retention, deletion, export, suppression, and breach terms with qualified privacy counsel.
- [ ] Approve the minimum fields (email address only unless justified), purpose, frequency, consent wording/version, legal basis, and withdrawal process.
- [ ] Choose a double-opt-in design; document treatment and deletion of unconfirmed records and evidence of confirmation. Brevo [describes confirmation logs](https://help.brevo.com/hc/en-us/articles/208733449-Double-opt-in-DOI-What-it-is-and-how-to-track-user-sign-ups).
- [ ] Confirm unsubscribe links, suppression retention, access and deletion requests, and how a monitored contact route handles them.
- [ ] Approve a privacy-notice revision that matches the selected configuration and international data flows.
- [ ] If implementation is later authorized, keep API credentials server-side in protected deployment configuration, avoid subscriber data in the repository or logs, and test invalid, duplicate, timeout, withdrawal, unsubscribe, and provider-outage cases.
- [x] Record stakeholder approval of Brevo provider selection on 10 December 2026; individual approver identity was not supplied.
- [ ] Obtain separate stakeholder authorization for implementation and production activation. Record each decision and date.

**Current gate:** Provider selection alone permits no setup or data processing. The newsletter form remains disabled, and no marketing request is sent from the site.
