# Deployment and Rollback

## Current status

No hosting provider, adapter, domain, or production environment is configured. This document defines the Phase 1 procedure to adopt when deployment is approved; it does not perform a deployment.

## Deployment procedure

1. Confirm the target branch and required `PUBLIC_SITE_URL` value.
2. Run `npm ci` from the lockfile.
3. Run `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run test:e2e`, and `npm run build`.
4. Publish the generated `dist/` output using the selected static host.
5. Verify the homepage, preserved public URLs, `/robots.txt`, sitemap, canonical tags, and metrics endpoint.
6. Confirm `PUBLIC_SITE_URL=https://www.silentledger.co.in` in the Vercel production environment. The build rejects localhost origins and scans generated HTML/XML/TXT metadata for localhost URLs.
7. Confirm the canonical origin is `https://www.silentledger.co.in` in canonical tags, Open Graph URLs, JSON-LD, RSS, robots, and sitemap output.
6. Record the deployed commit, build timestamp, and validation results.

## Rollback procedure

1. Identify the last known-good commit and deployment.
2. Confirm whether the issue is content, data, build, or infrastructure related.
3. Redeploy the last known-good commit without rewriting history.
4. Re-run route, SEO, and smoke checks.
5. Record the incident, impact, root cause, and corrective action.

## Safety rules

- Never commit secrets or production credentials.
- Preserve the existing public URLs; use redirects for approved URL migrations.
- Treat data updates as independently reversible from application deployments.
- Do not roll back by deleting source history or force-pushing shared branches.
