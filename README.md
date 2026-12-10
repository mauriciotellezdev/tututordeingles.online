# tututordeingles.online

Public marketing site for Tu Tutor de Inglés: 1:1 English classes over
WhatsApp, for kids and adults, $50 MXN per hour.

The site is intentionally **frontend-only**. There is no signup, no checkout,
no database and no student/teacher portal here. Students contact us on
WhatsApp, and they pay by OXXO or bank transfer (1 class or a package of 10).
The tutoring tools live in a separate project.

## Development

```bash
bun install
bun run dev        # http://localhost:7777
bun run build
bun run lint
bun run test:e2e   # Playwright
```

## Environment

| Variable               | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`  | Canonical site URL (defaults to https://tututordeingles.online)     |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp number with country code, digits only (e.g. 5212381234567) |

Optional analytics: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` (only
loaded after cookie consent).

## Content

- `src/app/(main)/page.tsx` assembles the homepage sections.
- Kids and pricing sections: `kids-classes.tsx`, `pricing.tsx`.
- `/join` is the WhatsApp contact page.
- Blog and SEO landing content lives in `src/lib/blog-posts.ts` and the
  pages under `src/app/(main)/`.
