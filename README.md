# SECRET BOX — صندوق الأسرار

Anonymous message boxes. Make a box, share one link, anyone sends an anonymous message with no
account, the owner reads them from a private link.

Live: https://secretbox-at3.pages.dev

## What it is

- **Create a box** -> a share link (`/b/<id>`) and a private inbox link (`/i/<id>#k=<owner key>`).
  The owner key is returned once and stored only as a SHA-256 hash; losing it means losing access,
  by design, because there are no accounts.
- **Send** -> no account, no name, no email. Category, 500 characters max.
- **Owner inbox** -> read, delete, report (flags the message and blocks that sender), block a sender,
  rename the box, close it.
- **Age gate** 13+ on first visit, on both the create and send pages.

## Rules baked into the code, not just the copy

- No paid identity reveal, ever. There is no code path that reveals a sender.
- No fake messages: nothing in the system inserts a message. Every row in `messages` came from a
  `POST /api/msg` by a real client.
- No claim of full anonymity to the platform. The privacy page says plainly that a hashed IP and a
  browser id are kept for 30 days for abuse handling and legal requests.
- Reporting and blocking ship with v1.

## Stack

Cloudflare Pages (static + Pages Functions) and D1. No framework, no build step, no runtime deps.

```
dist/            static site: index, send, inbox, privacy, terms, 404, robots, sitemap, _headers, _redirects
functions/api/   one Pages Function: /api/box, /api/msg, /api/inbox, /api/owner, /api/stats
schema.sql       D1 schema
```

Routes: `/b/*` and `/i/*` rewrite to the send and inbox shells through `_redirects`; the box id is
read from the path client-side.

## Abuse controls

- Link-free messages only; a small threat/slur list; repeated-character spam check.
- Rate limits in D1: 5 messages per box per IP-hash per 10 minutes, 30 per IP-hash per hour, 400 per
  box per day, 8 box creations per IP-hash per hour.
- Blocked senders are stored per box by browser id.
- Retention: hashed IPs and device ids are nulled after 30 days, rate rows after 2 days, by an
  opportunistic purge on a fraction of requests.

## Deploy

```bash
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler pages deploy dist --project-name=secretbox --branch=main
```

D1 binding `DB` is configured on the Pages project `secretbox` (database id 16bb38c1-3e56-4dd7-ab9e-d67e35447561).
Apply `schema.sql` once against a fresh database.

## Known gaps

- No Search Console verification for the pages.dev property yet (IndexNow submitted to Bing/Yandex).
- Ads: Adsterra units are in the pages, but no dedicated Adsterra site/unit exists for this domain
  yet, so fill is unverified.
- No notifications, no accounts, no pinned/favourite messages, no public replies: v1 is the four
  core flows.
