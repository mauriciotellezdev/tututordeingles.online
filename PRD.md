# Product Requirements Document

## What this is

The public marketing website (`www`) for Tu Tutor de Inglés. It is separate
from the tutoring tools we build with AI. This site has **no backend**.

## Functional Requirements

- [x] Mobile/Desktop responsive layout
- [x] Landing page in Spanish
  - [x] Explain how classes work
  - [x] Kids section: all ages, age- and level-appropriate, reading
        comprehension, vocabulary, syntax, games, funny stories
  - [x] Show pricing: $50 MXN per hour, flat rate, 1 class or 10
  - [x] About your tutor
- [x] Contact only via WhatsApp (no signup, no accounts, no forms)
- [x] Payment outside the site: OXXO or bank transfer
- [x] 1:1 classes only (no group lessons)
- [x] Legal pages (privacy, terms, refunds)
- [x] SEO: sitemap, robots, structured data, OG images, blog

## Out of scope (lives in the tutoring tools project)

- Student or teacher login/dashboards
- Placement tests, booking calendar, credits
- Stripe or any online payment
- Campaign/QR tracking
- Databases, email automation, session reminders

## Technology Stack

- TypeScript
- React
- Next.js (App Router)
- Tailwind CSS
- Playwright (e2e)
