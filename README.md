# Mahakal website & content studio

TanStack Start + React + TypeScript + MongoDB. The user approved TanStack Start instead of Next.js. Public signup is disabled; administration is restricted to the authenticated website owner. This is a content website, not a betting engine, payment processor or account-issuance platform.

## Included

- Black-and-gold public homepage and responsive navigation.
- Book ID, Cricket ID, Exchange ID, IPL ID, deposit/withdrawal, blog, contact, login help, mobile access and responsible-gaming pages.
- Four editable blog guides (URLs use `blog-article-name`).
- `/admin`: private page editor, Markdown preview, publish/draft control, page titles/descriptions, verified WhatsApp/Telegram links and canonical website address.
- MongoDB collections `pages` and `settings`. Seed content is a read-only fallback until connected. No content is stored in browser storage.
- Per-page server-rendered search metadata and noindex admin metadata.

## Run locally

Install Bun and use `bun install`, then `bun run dev`. Set the environment variables below privately before testing authenticated administration or saving. Run tests with `bun run test --maxWorkers=2`. Build with `bun run build`.

## Private environment settings

This ZIP deliberately includes no `.env`, passwords, keys, database connection strings or authentication secrets. Configure:

- `MONGODB_URI`: your MongoDB Atlas driver connection string. Create a least-privileged database user with read/write access to the application's database, then copy the driver string from Atlas → Database → Connect → Drivers. Restrict network access to the hosting environment where possible; do not indiscriminately allow every IP.
- `MONGODB_DB`: optional database name, default `mahakal`.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD` (at least 12 characters): the owner's sign-in for `/admin`.
- `SESSION_SECRET` (at least 32 random characters): protects the sign-in cookie.

Changing any of these three and redeploying signs out every session. After 10 sign-in attempts from one address, further attempts are blocked for up to 15 minutes (this needs MongoDB).

## Vercel

1. Extract the source ZIP and put the files in your own repository, without any secret files.
2. Import that repository into Vercel as an Other framework project.
3. Use `bun install` as the install command and `bun run build` as the build command. The Vite configuration explicitly selects Nitro's `vercel` preset outside Lovable. Nitro produces Vercel Build Output API artifacts.
4. Add the environment variables above privately in Vercel project settings. All three admin sign-in values are required to use `/admin`.
5. Deploy, check the public pages, then verify owner sign-in at `/admin` and one save/reload flow. Live Vercel deployment and MongoDB writes have not been tested in this delivery.
6. In the admin settings add your real public HTTPS website address and verified support contact details.

A sitemap and its robots declaration await the real public domain. Do not use the Lovable preview address as a canonical domain. After choosing the public domain, add a sitemap containing only published content pages.

## Reference content & media

The design and content were recreated from `https://mahakalofficial.com`. Reference images are currently linked from that domain and are not bundled in this ZIP; they rely on that site's availability. Confirm rights to use the name, content and media before publishing, and replace external image URLs with your own licensed assets if needed. A simple crown icon was created for the recreated website, not copied as the official logo.

Reference support numbers and Telegram accounts were deliberately removed. Add YOUR verified contacts, not the reference owner's. The reference's prices and service claims are reproduced for review only; verify them before going live. The website does not automatically receive deposits, issue IDs or process withdrawals.

## Verification

Public homepage, service navigation, contact placeholder, mobile navigation, hosted sign-in authorization launch, and denial of a signed-in non-owner were checked in a browser. Content validation, owner authorization and route tests pass. MongoDB save/reload and live Vercel deployment require your environment configuration and remain unverified.
