# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev            # dev server at http://localhost:3000
npm run build          # production build
npm run lint           # ESLint (flat config, eslint-config-next)
npx prisma generate    # regenerate the Prisma client into generated/prisma (required after install and after schema changes)
npx prisma db push     # sync prisma/schema.prisma to the MySQL database (no prisma/migrations folder exists yet)
```

There is no test framework configured.

Setup: copy `.env.example` to `.env` (needs `DATABASE_URL` for MySQL/MariaDB, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`), then run `npx prisma generate` — `src/lib/prisma.ts` imports from `generated/prisma/client`, which is gitignored and won't exist until generated.

## Stack

Next.js 16 (App Router, `cacheComponents: true`), React 19, Tailwind CSS v4, shadcn/ui (`radix-luma` style, components in `src/components/ui`), Prisma 7 with the MariaDB driver adapter, Better Auth, Zustand, react-hook-form + zod. UI text is in Thai.

## Architecture

- **No root layout.** `src/app/(front)/layout.tsx` and `src/app/(auth)/layout.tsx` are each a root layout that renders its own `<html>`/`<body>` and imports `globals.css`. Navigating between the two groups triggers a full page load. Fonts (Prompt for Thai, Roboto, Lora) are defined in both — change both when altering fonts/metadata.
  - `(front)` — storefront pages (home, product, course, cart, about, contact) with the `Navbar`, wrapped in `<Suspense>`.
  - `(auth)` — `/login` and `/signup` client-component forms (react-hook-form + zod) calling `authClient`.
- **Cache Components is on.** Server components that read dynamic data must opt in: e.g. `product/page.tsx` calls `await connection()` before querying Prisma, and `Navbar` (which reads `headers()` for the session) is rendered inside `<Suspense>`. Follow the same pattern for new dynamic server code, and check `node_modules/next/dist/docs/` for the current caching APIs.
- **Data sources:**
  - Products come from MySQL via Prisma (`product` model). `price` is a `Decimal` and must be converted to `number` before passing to client components.
  - Courses are fetched from the external API `https://api.codingthailand.com/api/course`. Remote image hosts must be listed in `next.config.ts` `images.remotePatterns`.
- **Prisma:** `src/lib/prisma.ts` exports a `globalThis`-cached singleton built with `PrismaMariaDb(DATABASE_URL)`. Config lives in `prisma.config.ts` (loads `.env` via `dotenv/config`); the datasource URL is not in `schema.prisma`.
- **Auth:** `src/lib/auth.ts` (server, Better Auth + Prisma adapter, email/password, `autoSignIn: false`, min password 8) is mounted at `src/app/api/auth/[...all]/route.ts`. Client code uses `authClient` from `src/lib/auth-client.ts`. Server components get the session with `auth.api.getSession({ headers: await headers() })`. The `User`/`Session`/`Account`/`Verification` models in the schema are Better Auth's tables — keep them in sync with Better Auth's expectations.
- **Cart** is client-only state: `useCartStore` in `src/lib/cart-store.ts` (Zustand, persisted to localStorage under `skill-cart`). Cart-related client components live in `src/app/(front)/components/`.

## Deployment

`Dockerfile` is a multi-stage build that runs `prisma generate`, copies `.next/standalone` and `generated/`, and starts `node server.js`. Note: it requires `output: "standalone"` in `next.config.ts` (not currently set) and a `package-lock.json` (not currently committed).
