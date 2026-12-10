# Google Search Console Approval Preparation

**Prepared:** 9 December 2026

**Decision update:** 10 December 2026. Stakeholder authorized Google Search Console Domain property activation for `silentledger.co.in`, DNS TXT verification, and sitemap submission. The individual Google account owner and DNS operator were not identified in the decision.

**Execution result:** Verification and sitemap submission remain unconfirmed. The available account browser failed to start, and the connected Vercel account required reauthentication. No authorized Google Search Console or DNS editing session was available to obtain Google's TXT value, add it to DNS, verify ownership, or submit the sitemap. No property, TXT record, or submission is claimed by this record.

## Read-only preflight

On 9 December 2026, `https://www.silentledger.co.in/sitemap-index.xml`, its `sitemap-0.xml`, and `robots.txt` returned HTTP 200. The index points to the canonical `www.silentledger.co.in` sitemap; `robots.txt` names the index. The sitemap excludes all five draft article slugs, the privacy and editorial-policy draft pages, and the other approval-gated pages under the existing site configuration. Recheck immediately before any submission.

On 10 December 2026, the sitemap index, `sitemap-0.xml`, and `robots.txt` were fetched again. The index named the canonical `https://www.silentledger.co.in/sitemap-0.xml`; `robots.txt` named the index. The sitemap contained 18 canonical `www` URLs and no draft article, policy, search, or CBAM URLs. Public DNS identified `ns67.domaincontrol.com` and `ns68.domaincontrol.com` as nameservers. This read-only check does not establish who can edit the DNS zone or who owns a Google account.

## Authorized scope and remaining access

- [x] Authorize a **Domain property** for `silentledger.co.in`, DNS TXT verification, and submission of `https://www.silentledger.co.in/sitemap-index.xml`. Google explains the [property scopes](https://support.google.com/webmasters/answer/34592?hl=en).
- [ ] Identify the authorized Google account owner and backup and provide an accessible signed-in Search Console session.
- [ ] Identify the DNS operator and provide an authorized DNS editing session for the domain. Preserve existing verification records; keep account credentials out of the repository.
- [ ] Assign an owner for indexing and error review after submission.

## Remaining execution steps

1. The named owner signs in to Search Console and adds the approved property. For a Domain property, enter `silentledger.co.in` without a protocol or path.
2. Copy Google's TXT value into the authorized DNS provider and verify ownership after propagation. Preserve the record because Google periodically checks it. Do not use inactive GA4 or Tag Manager as a shortcut. See [Google's ownership instructions](https://support.google.com/webmasters/answer/9008080?hl=en).
3. Recheck the sitemap index, canonical host, and absence of draft/unapproved URLs. The owner submits `https://www.silentledger.co.in/sitemap-index.xml` in the property Sitemaps report and records the response. See [Google's sitemap instructions](https://support.google.com/webmasters/answer/7451001?hl=en).
4. Record owner, verification method, TXT record host and value in the DNS operator's secure record, date, submission status, errors, and a later review date. Submission does not guarantee crawling or indexing. Do not put credentials in this repository.

## Verification ledger

| Check | Result on 10 December 2026 |
| --- | --- |
| Domain property in Search Console | Not confirmed; authorized Google account session unavailable. |
| Google TXT challenge | Not obtained. |
| DNS TXT change and propagation | Not performed or confirmed. Public nameservers resolve to `ns67.domaincontrol.com` and `ns68.domaincontrol.com`. |
| Ownership verification | Not performed or confirmed. |
| Sitemap preflight | Passed read-only fetch; 18 canonical public URLs and no draft or held pages. |
| Sitemap submission | Not performed or confirmed; requires verified property access. |
| Manual stakeholder step | Supply access to the authorized Google session and DNS editing session, or have their named owners complete steps 1–3 above and provide the verification and submission results. |

**Release boundary:** Search Console activation is authorized, but no successful activation is recorded. This decision does not authorize GA4, Brevo implementation or activation, article or policy publication, or other integrations.
