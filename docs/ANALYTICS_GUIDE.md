# Analytics Guide

## Status

The stakeholder reports that the GA4 account, property, **Silent Ledger – Production** web stream (`G-3ZF4N5LTDQ`), and Search Console Domain property link are complete as of 10 December 2026. Production visitor tracking remains disabled. The prepared loader is gated by `PUBLIC_GA4_ENABLED=false` by default; the production build must not include a Google tag, GA cookie, or collection request. See the [Phase 6.2 readiness record](./phase-6-2/GA4_ACTIVATION_READINESS.md).

## Activation requirements

Before activation, obtain stakeholder approval for the privacy policy, consent categories, regional requirements, retention and data-sharing settings, property ownership, and production release. Confirm the production environment and GA4 Admin settings; they were not inspected in this workspace. The measurement ID is a public identifier, not a credential. The old local-only consent key does not authorize GA4; a new explicit versioned choice is required.

## Event plan

The prepared integration sends only a sanitized page view after explicit consent. It strips URL queries and fragments and sends no user ID or custom event. The existing `data-analytics-event` markers for sharing, search, newsletter, and downloads remain inert. Do not connect them without a separate event-level review; never send query text, email addresses, or subscriber information.

## Validation

The default and isolated enabled-mode Playwright checks cover no choice, old local consent, rejection, acceptance, and withdrawal. Production checks must verify that the Google tag and measurement ID are absent while disabled. See the readiness record for the full validation and activation gates.
