# Google Search Console Approval Preparation

**Prepared:** 9 December 2026  
**State:** Read-only preflight complete; activation decision pending. No Search Console property, verification token, DNS record, sitemap submission, or account access was created in this task.

## Read-only preflight

On 9 December 2026, `https://www.silentledger.co.in/sitemap-index.xml`, its `sitemap-0.xml`, and `robots.txt` returned HTTP 200. The index points to the canonical `www.silentledger.co.in` sitemap; `robots.txt` names the index. The sitemap excludes all five draft article slugs, the privacy and editorial-policy draft pages, and the other approval-gated pages under the existing site configuration. Recheck immediately before any submission.

## Decision requested

- [ ] Name the authorized Google account owner and backup, plus the stakeholder who controls `silentledger.co.in` DNS.
- [ ] Approve a **Domain property** for `silentledger.co.in` and DNS TXT verification, or record a reason to use a narrower `https://www.silentledger.co.in/` URL-prefix property. Google explains the [property scopes](https://support.google.com/webmasters/answer/34592?hl=en).
- [ ] Approve the exact DNS change and ownership record. Preserve existing verification records and keep account credentials out of the repository.
- [ ] Approve sitemap submission separately from ownership verification. Assign an owner for indexing/error review.

## Steps only after those approvals

1. The named owner signs in to Search Console and adds the approved property. For a Domain property, enter `silentledger.co.in` without a protocol or path.
2. Copy Google's TXT value into the authorized DNS provider and verify ownership after propagation. Preserve the record because Google periodically checks it. Do not use inactive GA4 or Tag Manager as a shortcut. See [Google's ownership instructions](https://support.google.com/webmasters/answer/9008080?hl=en).
3. Recheck the sitemap index, canonical host, and absence of draft/unapproved URLs. The owner submits `https://www.silentledger.co.in/sitemap-index.xml` in the property Sitemaps report and records the response. See [Google's sitemap instructions](https://support.google.com/webmasters/answer/7451001?hl=en).
4. Record owner, verification method, date, submission status, errors, and a later review date. Submission does not guarantee crawling or indexing.

**Release boundary:** This document prepares a decision; it does not authorize any of the steps above or activate GA4, newsletter, or other integrations.
