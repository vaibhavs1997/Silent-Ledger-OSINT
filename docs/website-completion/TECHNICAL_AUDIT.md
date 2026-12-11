# Technical Audit

**Reviewed main commit:** `0e9014c7aa6cf3e69ba3da5c24370250de52bd26` (PR #19 merge)
**PR #19 feature head:** `342ec9fc0a70c27b1ab5a4a12119783151be0ee8`

## Safeguards and merge history

| Finding | Severity | Evidence |
|---|---|---|
| `main` has no protection/ruleset | High | Authenticated GitHub Settings > Branches page showed only the Add ruleset / Add classic protection actions and no configured rules. No repository setting changed. |
| Auto-merge disabled | Low | Earlier repository metadata showed `allow_auto_merge=false`; it was not enabled by this closure. |
| Required review and CI enforcement absent | High | No branch rule/ruleset is configured, so required review and CI enforcement are not enforced at repository level. |
| Prior merges proceeded while validation failed | High | PR #10 Astro check failed; PR #17 and #18 visual tests failed. Observed main merge CI runs for #11–#18 also failed. GitHub identifies the repository owner as merger; intent/authorization cannot be inferred. |
| Intervention needed | High | Administrator should require PRs, at least one independent approval and full `Quality validation`, require up-to-date branches, prevent force-push/deletion, and keep auto-merge off. |
| Dependabot alerts disabled | High | Authenticated GitHub Security > Dependabot alerts reports “Dependabot alerts are disabled.” No setting was changed. |

## Local check results

| Check | Result | Detail |
|---|---|---|
| ESLint | PASS | `npm run lint`. |
| Python unit tests | PASS | 3 tests with `python -m unittest discover -s scripts/tests`; optional charset-detector warning. |
| Offline npm audit | PASS, limited | `npm audit --offline`: 0 known vulnerabilities in cached advisory data; registry freshness unverified. |
| TypeScript | BLOCKED | `npm run typecheck` reports Astro collection types as `never`; generated types require `astro sync`. |
| Astro sync/check/build | BLOCKED by Windows Application Control | Policy blocks `@bruits/satteri-win32-arm64-msvc/satteri_napi.win32-arm64-msvc.node`. No bypass was attempted. |
| Vitest | BLOCKED locally | Vite `UNRESOLVED_ENTRY` for existing `vitest.config.ts` in this Windows installation. |
| Formatting | FAIL (pre-existing files) | `npm run format:check` flags 19 existing files across unrelated config/pages/style/test code. No broad formatting changes applied. |
| Online dependency audit | BLOCKED | DNS request to `registry.npmjs.org` failed. Cached offline audit is not a fresh vulnerability check. GitHub Dependabot alert inventory is unavailable while alerts are disabled. |

## Source and behavior review

- Map geometry is bundled Natural Earth GeoJSON plus a bundled Kashmir disputed-area overlay. Existing E2E asserts no common hosted-map requests, unselected India fill matches other countries, keyboard selection works, map zoom/pan/reset work, and detail content reflects approved research/data. The map intentionally maps the Kashmir overlay to India per the requested product representation; that is a representation choice, not a consensus depiction.
- Economic charts read the Data Vault observations; they display periodic snapshots with publisher/freshness/period. E2E source asserts chart marks match observations, filters update period labels and axis domains, bars include zero baseline and unavailable indicators stay unavailable.
- Analytics consent is local preference state; GA4 is gated by a disabled-by-default flag in source and choice dispatch occurs only after an explicit action. Existing readiness tests cover no collection before consent; final Ubuntu execution is pending.
- Fonts and map geometry are local. Category photos are local WebP, lazy loaded, labeled illustrative and have credits/source URLs in `src/pages/index.astro`; actual license terms were not independently re-verified during this pass.

## Production security and vulnerability posture

Production Lighthouse Best Practices scored 100 and did not report a security-audit failure, but raw response header values could not be retrieved because the current shell cannot resolve the production hostname. Do not infer the exact CSP/HSTS/referrer/clickjacking header values from the Lighthouse score. Registry-backed dependency checks remain unverified; the offline audit returned zero findings in cached metadata, and GitHub Dependabot alerts are disabled.

## Exact Windows native compiler restriction

Astro CLI cannot load its platform binding because Windows Application Control blocks `satteri_napi.win32-arm64-msvc.node`. Astro-generated collection types therefore remain unavailable and downstream `tsc` errors are expected before `astro sync`. Run `npx astro sync`, `npm run astro:check`, and production build on Ubuntu CI. Do not disable, evade or weaken the Windows policy.
