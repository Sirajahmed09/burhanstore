# BURHAN STORE — security and technical SEO

27 October 2026. Baseline: `0fbdb57`.

## Safepay status

Safepay credit/debit-card integration is not present in the current repository. No working card payment is advertised or enabled. Hosted checkout must be integrated and verified with configured merchant credentials and authenticated webhooks before live acceptance. No real payment was attempted.

## Security fixes

- Admin middleware now verifies HS256 session signatures and expiry; an arbitrary cookie no longer opens the panel.
- Anonymous visitors receive 404 for admin pages and admin APIs, including the login page. A private staff-entry link sets a signed, HTTP-only, seven-day gate cookie and redirects to the normal login. The entry cookie does not grant dashboard access. A real active account and password are still required. The private key is delivered separately; only its SHA-256 verifier is in source.
- Current authenticated admins keep access. API authorization reads current database roles and account status. Password resets increment session versions, revoking old API sessions. Gate cookies invalidate when the verifier is rotated.
- Removed public initial-admin endpoint, public login auto-bootstrap and real-database default owner-account seeding. Existing production accounts/passwords were preserved; review and remove unused accounts and replace legacy/default passwords through owner controls.
- Persistent MongoDB login/order/review/tracking throttling uses atomic unique inserts and expiring records. Keys contain HMAC identifiers, not raw phones/IPs. Database failures fail closed.
- New-order limits: 3 new orders per normalized phone per 15 minutes; 8 per IP per 15 minutes. General order requests have a separate 60-per-15-minute limit. Valid idempotent retries recover existing orders before new-order throttling.
- Retail checkout permits at most 5 total units, at most 3 per product and PKR 50,000 order value; bulk customers contact the store. Honeypot and cryptographic checkout reference added. No stock is reserved for a rejected bulk order.
- Optional Cloudflare Turnstile widget and server-side validation are implemented. Activation requires BOTH `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Hostname and action are checked. The secret is never public. Activation and a real challenge are not verified.
- JSON content type, origin, actual streamed body size, nesting and operator-key checks protect mutation endpoints. Search input is treated literally and pagination is bounded.
- Product/category/review responses use public field allowlists. Receipt totals require a random order-specific token; tracking requires a complete phone and a 12+ character order reference. Tracking no longer scans all orders or returns staff timeline notes.
- Generic API errors replace database exception messages. Arbitrary client context/stacks/query strings are not persisted. Admin pages are excluded from analytics and public analytics strips query strings.
- Image uploads now require catalogue permissions, enforce image type/size/pixel limits, reject malformed bytes instead of saving raw content, and use a generic error response. Serverless image-storage fallback no longer fails before it can run. Isolated upload rejection tests and Sharp decoding passed.
- Added HSTS, frame denial and restrictive object/base/form directives; removed unnecessary CORS permission headers.

## Dependency remediation

The production dependency audit initially reported 1 critical and 5 high findings. Patched Next.js 15.5.28, Axios 1.21.0, Sharp 0.35.5, Zod 4.6.7, follow-redirects 1.16.1 and PostCSS 8.5.23. A fresh npm lockfile replaces the obsolete Bun lock; npm clean install and build are checked. Production `npm audit --omit=dev` reports zero known findings at review time. This does not establish absence of undiscovered vulnerabilities.

## Technical SEO

- Unique product titles/descriptions reflect actual product name and selling price; verified custom content is respected.
- Search/filter catalogue URLs are noindex with the main shop canonical.
- Hidden products, empty categories and tracking pages are excluded from the sitemap.
- Admin, staff-entry, API, tracking, checkout, wishlist and confirmation surfaces are excluded from indexing.
- Product/organization/breadcrumb structured data retained, with correct logo/currency and no invented 365-day price validity.
- Added brand web manifest. Existing social-share image and icons are retained.

## Validation and limits

Real lint, production build, isolated security/order-handler tests, existing checkout/settings/email tests and API contracts are run. Security tests cover forged/expired cookies, staff-gate versus admin-session separation, disabled-account/session-version revocation, concurrent rate limits, fail-closed database errors, payload/origin/operator rejection, receipt privacy, bulk limits, CAPTCHA rejection and response allowlists.

No real order, real card transaction, credential reset or deletion of production staff accounts was performed. Existing default accounts, actual employee identities, Vercel environment secrets, real payment verification, Search Console ownership/submission and production WAF/CAPTCHA activation still require account-specific verification. Rate limits reduce abuse; attackers can rotate devices/IPs/phones. Stronger verification requires an activated challenge and, if needed, phone OTP or manual order confirmation.


## 11 December 2026 follow-up review

### Source-level checks and changes in this follow-up
- Reviewed the public API order/receipt path, admin middleware and permission checks, admin login/session handling, request-body parser, security tests, Next.js security headers, and storefront image rendering.
- Tightened mutation request media-type validation. The parser now accepts only `application/json` (optionally UTF-8 charset), rather than any content-type string containing that substring. Added regression checks for rejected `text/plain; application/json` and accepted UTF-8 JSON.
- Removed the second, process-local admin-login failed-attempt lockout from the route. The route already uses the shared persistent atomic rate limiter for both IP and normalized account identifiers; relying on that shared limiter avoids inconsistent per-serverless-instance lockout state.
- Added a product gallery that rotates through the real product image list, pauses on hover/focus, supports manual arrows/thumbnails and pause/resume, and respects reduced-motion preferences. It does not fabricate duplicate images when a product has only one image.
- Updated the product editor guidance to add 3–5 distinct product angles. Product records with only one saved image will still show one image until more genuine photos are uploaded.
- Removed the blocking cinematic intro overlay from the homepage. Added restrained glass surfaces, soft ambient gradients and reduced-motion safeguards.

### Remaining verification / limitations
- This was a source-level review, not a third-party penetration test or proof that no unknown vulnerabilities exist.
- Vercel build/deployment checks must pass before these changes are merged or considered live.
- The current Content-Security-Policy sets object/base/form restrictions but is not a full nonce-based script policy. A strict script policy should be implemented with a tested Next.js nonce strategy rather than adding a brittle policy that breaks app scripts.
- Production environment secrets, MongoDB indexes/permissions, Cloudflare Turnstile activation, production dependency audit, and live admin permission behaviour still need deployment/account-level verification.


### 11 December 2026 dependency audit follow-up
- GitHub Actions initially detected 2 critical and 1 moderate production dependency advisories. The audit output identified MongoDB Node driver <7.8.0, Next.js <=15.5.28, and cross-spawn <7.1.1.
- Updated the manifest to MongoDB 7.8.0, Next.js 15.5.29, and cross-spawn override 7.1.1. The initial regenerated-lockfile run confirmed MongoDB and Next.js no longer appeared in the production audit, but cross-spawn 7.1.0 still triggered a newer high-severity advisory; the override has since been raised to 7.1.1.
- Final npm audit, clean install, regression tests and production build for the latest lockfile are still pending. Do not call the dependency remediation complete until those checks pass and the deployed artifact is verified.
- Upload route now rejects missing/invalid Content-Length and non-multipart requests before calling request.formData(), with a regression test for missing Content-Length.
