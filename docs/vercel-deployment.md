# Deploy the complete Tav site on Vercel

Authority: [build.md](../build.md), sections 7–10. See [single-site access](single-site-access.md) for the account and organization contract.

## Diagnosed deployment mismatch

On November 20, `https://usetav.dev/login/` served the standalone-preview notice and `/api/session` returned an HTML 404. The repository-root Next.js app uses `output: "export"`; it cannot supply sign-in or private APIs. A successful homepage response does not verify the product deployment.

The combined application is the Next.js project in `beta/`. It imports shared frontend and server code from the repository root. Configure the existing Vercel project to build that application; do not publish `out/` for the product.

## Project build settings

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Next.js |
| Root Directory | `beta` |
| Include source files outside Root Directory | Enabled |
| Install Command | `cd .. && npm ci` |
| Build Command | `cd .. && npm run build:beta` |
| Output Directory | Next.js default `.next`, relative to `beta`; remove an `out` override |
| Node.js | A supported version satisfying package.json's `>=22.18.0` requirement |

`beta/next.config.ts` traces server dependencies from the repository root. Its public assets are under `beta/public`. Keep the existing domain attached to this project. These settings need a new deployment; changing a domain alone does not change the build target.

References: [Vercel build settings](https://vercel.com/docs/builds/configure-a-build), [source outside the project root](https://vercel.com/docs/monorepos/monorepo-faq), [Next.js output tracing](https://nextjs.org/docs/app/api-reference/config/next-config-js/output).

## Server configuration

Inspect the existing Production environment settings before changing anything. Use the intended, approved hosted project and its credentials; do not copy secrets into Git, public assets, or `NEXT_PUBLIC_*` variables.

- `BETA_ORIGIN=https://usetav.dev` and `SITE_URL=https://usetav.dev`.
- `BETA_ENABLED=true` and `BETA_AUTH_LIFECYCLE=true` for the configured account server.
- Existing `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY` for that same project.
- `SCHEDULING_URL=https://cal.com/npk-cnesstkcp/15min`, or omit it to use this built-in default. An explicitly empty value selects the contact fallback.
- Keep optional feature/provider flags at their actually verified values. Enabling Google or GitHub UI does not configure the provider.

The Auth provider's allowed email redirects must include `https://usetav.dev/login`; inspect its Site URL and actual email/provider configuration. Preserve email verification, invitation membership and organization isolation. No email delivery, provider acceptance or customer-hosting approval follows from setting variables. See [account access](account-access.md) and [Supabase redirect guidance](https://supabase.com/docs/guides/auth/redirect-urls).

## Acceptance after redeployment

1. `/login` displays the real account form, not the standalone-preview notice.
2. `/api/status` returns JSON with `configured: true` (connectivity is still `not_checked`). `/api/session` returns a JSON 401 for a signed-out browser, not an HTML 404. A 503 indicates missing/disabled server configuration.
3. `/app` redirects a signed-out browser to sign-in. The public `/demo` stays synthetic and separate.
4. Book a demo is visible in the hero at desktop/mobile widths and opens the configured booking URL; sign-in and signup links remain accessible.
5. Verify actual sign-in, confirmation/recovery and sign-out with an authorized test account, then tenant isolation and the remaining release gates. Do not claim a fully working launch based only on a homepage or build result.

The November 20 repair prepares code and these settings. Dashboard changes, production environment inspection and a successful replacement deployment must be verified separately before marking the live incident resolved.
