# Site Refactor Notes — WhatsApp-Only Marketing Site

Handoff notes for the change from a full-stack tutoring app to a static `www`
marketing site, separate from the tutoring tools built elsewhere.

## Goal

- Public website only: no backend, no signup, no login, no database, no email
  sending, no online payments.
- Students contact and register via WhatsApp.
- Payment happens outside the site: OXXO or bank transfer, 1 class or 10.
- $50 MXN per hour, flat rate.
- 1:1 classes only (no group lessons), for kids and adults of all ages.
- Add a colorful kids section: learning English can be fun (reading
  comprehension, vocabulary, syntax, games, funny stories, reading/writing).

## Backend removed

Deleted:

- Teacher portal: dashboard, campaigns, campaign sheets, login.
- Student /join server action (the old registration form).
- Campaign QR redirect `/q/[code]`, campaign attribution middleware.
- API routes: `/api/health`, `/api/e2e/*`, teacher session helper.
- MongoDB layer: `src/lib/db.ts`, models (`lead`, `teacher`, `campaign`,
  `calendar-entry`), schemas, `src/lib/campaigns.ts`, `src/lib/calendar.ts`,
  `src/lib/e2e.ts`.
- Backend tests and tooling: campaign unit/e2e tests, in-memory Mongo helper,
  `tools/audit-run.ts`.
- Stale docs: QA plan, student/teacher/homepage inventories, redirect spec.
- Dependencies: `mongodb`, `stripe`, `@stripe/stripe-js`, `nodemailer`,
  `qrcode`, `maildev`, and their type packages.
- `package-lock.json` (repo uses `bun.lock`), `playwright.prod.config.ts`,
  remote e2e hook scripts, Vercel cron config, unused analytics conversion
  helpers.

Retired URLs redirect to `/` (301): former club pages, experiences page, and
`/teacher/*`, `/q/*`.

## Content changes

- Homepage sections: Hero, Why Different, How It Works, Kids, Pricing, About,
  FAQ.
- Hero: classes over WhatsApp, 1:1, all ages, $50 MXN/hour.
- Why Different: no groups, WhatsApp delivery, speaking from day one.
- How It Works: message on WhatsApp → level chat → choose 1 or 10 classes →
  pay (OXXO/transfer) and schedule.
- Kids section (colorful): all ages, material adapted to age and level, 1:1,
  reading comprehension, vocabulary, syntax, games, funny stories,
  reading/writing. No group lessons.
- Pricing: $50 MXN/hour flat; 1 class or 10-hour package; OXXO or bank
  transfer; no online checkout.
- `/join` is now a static WhatsApp contact page (no form, no account, no
  server action).
- Header/footer CTAs point to WhatsApp or `/join`.
- In-person club content (Sunday meetups, cafés/markets/parks, calendar)
  removed.
- Legal pages (privacy, terms, refunds) rewritten for WhatsApp contact,
  OXXO/transfer payments, 1:1 classes, and packages; email-based instructions
  replaced with WhatsApp.
- Metadata, sitemap, robots, llms.txt, OG image and structured data updated.
- Inline `/signup` links in blog/landing content now point to `/join`.

## Configuration

| Variable                    | Purpose                                                          |
| --------------------------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`       | Canonical site URL (defaults to https://tututordeingles.online)  |
| `NEXT_PUBLIC_WHATSAPP`      | Optional override; defaults to `522225118581` (+52 222 511 8581) |
| `NEXT_PUBLIC_GA_ID`         | Optional Google Analytics, loaded only after cookie consent      |
| `NEXT_PUBLIC_META_PIXEL_ID` | Optional Meta Pixel, loaded only after cookie consent            |

WhatsApp links are built in `src/shared/seo/business.ts` via `whatsappHref()`.

## Verification

- `bun run lint` — clean
- `bun run build` — passes; all pages prerendered
- `bun run test:e2e` — 8/8 passing
- `bun run format:check` — clean
- Internal link audit — all links resolve
- Built HTML contains `https://wa.me/522225118581`

## Notes

- Vercel deployment is triggered automatically via GitHub integration on push to `main`.
- The tutoring tools (student/teacher dashboards, booking, payments) should
  live in a separate project.
