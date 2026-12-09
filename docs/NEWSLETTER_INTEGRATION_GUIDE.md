# Newsletter Integration Guide

## Status

The Silent Dispatch interface is present, but provider submission is disabled. The current form does not have an action, does not send a request, and has a disabled submit control.

## Approval requirements

Approve a managed provider, sender identity, double-opt-in flow, consent copy, unsubscribe endpoint, suppression handling, retention/deletion policy, processor terms, privacy policy update, and an accountable editorial owner. Do not place credentials in source or browser code.

## Activation plan

1. Configure provider credentials only in protected production environment variables.
2. Add a server-side endpoint with rate limiting and generic feedback that does not reveal subscriber status.
3. Store no subscriber data in this Astro repository.
4. Test opt-in confirmation, duplicate requests, invalid addresses, unsubscribe, provider timeout, and failure recovery.
5. Enable the form only after privacy and editorial approvals are recorded.

Until then, the interface remains an honest unavailable state and collects nothing.
