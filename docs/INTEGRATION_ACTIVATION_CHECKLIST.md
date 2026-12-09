# Integration Activation Checklist

These integrations remain disabled. Activation requires stakeholder approval and a reviewed production deployment.

## Newsletter — The Silent Dispatch

- [ ] Approve provider, data-processing terms, retention, and privacy-policy language.
- [ ] Configure provider credentials only in Vercel protected environment variables.
- [ ] Implement double opt-in, unsubscribe, consent timestamp, and deletion handling.
- [ ] Verify no subscriber data is logged, exposed to the client, or included in test artifacts.
- [ ] Test provider failure, duplicate subscription, unsubscribe, and consent withdrawal paths.

## GA4 and Search Console

- [ ] Approve analytics purpose, retention, consent categories, and privacy notice.
- [ ] Configure the GA4 measurement ID only after consent behavior is approved.
- [ ] Verify analytics requests are absent before consent and on opt-out.
- [ ] Add Search Console verification metadata through `PUBLIC_GOOGLE_SITE_VERIFICATION`.
- [ ] Validate article engagement, search, newsletter, and licensed-download events without personal data.

## Release gate

- [ ] Run all quality, Python adapter, Playwright, accessibility, visual, and production-build checks.
- [ ] Confirm `PUBLIC_SITE_URL=https://www.silentledger.co.in` and no localhost metadata.
- [ ] Confirm draft/unapproved content is absent from search, RSS, sitemap, and public routes.
- [ ] Record stakeholder approval before enabling any provider or analytics code.
