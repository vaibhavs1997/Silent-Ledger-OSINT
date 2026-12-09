# Analytics Guide

## Status

Google Analytics 4 is intentionally disabled. The site contains no GA script, measurement ID, cookies, or network event sender.

## Activation requirements

Before activation, obtain stakeholder approval for the privacy policy, consent categories, regional requirements, retention settings, data-sharing settings, measurement ID, and ownership of Search Console verification. Add credentials only through the hosting provider's protected environment configuration.

## Event plan

The current interface marks future event boundaries for article sharing, search interaction, newsletter conversion, and dataset-download clicks with `data-analytics-event` attributes. When approved, connect these attributes to a consent-gated sender without sending query text, email addresses, or subscriber information.

## Validation

Consent tests must prove that no analytics request occurs before acceptance, rejection prevents requests, and revocation clears the preference. Production checks must verify the measurement ID is absent while disabled.
