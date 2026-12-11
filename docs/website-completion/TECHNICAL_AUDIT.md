# Technical Audit

**Base:** `e7e01ac4d242962945dd7dce686c73eb066cfca9`
**Branch:** `feat/phase-a-technical-stabilization`

## Safeguards and merge history

| Finding | Severity | Evidence |
|---|---|---|
| `main` has no protection/ruleset | High | Branch-protection endpoint returned 404; repository rulesets query returned empty. No repository setting changed. |
| Auto-merge disabled | Low | Repository metadata `allow_auto_merge=false`. |
| Required review and CI enforcement absent | High | No branch ruleset/protection was present. Audited merge PRs had no submitted reviews. |
| Prior merges proceeded while validation failed | High | PR #10 Astro check failed; PR #17 and #18 visual tests failed. Observed main merge CI runs for #11–#18 also failed. GitHub identifies the repository owner as merger; intent/authorization cannot be inferred. |
| Intervention needed | High | Administrator should require PRs, at least one independent approval and full `Quality validation`, require up-to-date branches, prevent force-push/deletion, and keep auto-merge off. |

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
| Online dependency audit | NOT RUN | DNS request to `registry.npmjs.org` failed. |

## Source and behavior review

- Map geometry is bundled Natural Earth GeoJSON plus a bundled Kashmir disputed-area overlay. Existing E2E asserts no common hosted-map requests, unselected India fill matches other countries, keyboard selection works, map zoom/pan/reset work, and detail content reflects approved research/data. The map intentionally maps the Kashmir overlay to India per the requested product representation; that is a representation choice, not a consensus depiction.
- Economic charts read the Data Vault observations; they display periodic snapshots with publisher/freshness/period. E2E source asserts chart marks match observations, filters update period labels and axis domains, bars include zero baseline and unavailable indicators stay unavailable.
- Analytics consent is local preference state; GA4 is gated by a disabled-by-default flag in source and choice dispatch occurs only after an explicit action. Existing readiness tests cover no collection before consent; final Ubuntu execution is pending.
- Fonts and map geometry are local. Category photos are local WebP, lazy loaded, labeled illustrative and have credits/source URLs in `src/pages/index.astro`; actual license terms were not independently re-verified during this pass.

## Production security and vulnerability posture

Production security headers could not be inspected because the current environment could not resolve the target hostname. Do not assume CSP/HSTS/referrer/clickjacking controls are present. Registry-backed vulnerability checks are similarly unverified; offline audit returned zero findings in cached metadata.

## Exact Windows native compiler restriction

Astro CLI cannot load its platform binding because Windows Application Control blocks `satteri_napi.win32-arm64-msvc.node`. Astro-generated collection types therefore remain unavailable and downstream `tsc` errors are expected before `astro sync`. Run `npx astro sync`, `npm run astro:check`, and production build on Ubuntu CI. Do not disable, evade or weaken the Windows policy.
