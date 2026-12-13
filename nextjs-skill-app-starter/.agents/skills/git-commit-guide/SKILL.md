---
name: git-commit-guide
description: >
  Use this skill when committing code, writing commit messages, or reviewing
  git history in this Next.js project. Triggers on: "commit this", "write a
  commit message", "what should my commit say", "git commit", or any request
  to stage and commit changes. Provides project-specific conventional commit
  format, Thai-language comment conventions, and scope rules matched to this
  codebase's structure.
---

# Git Commit Guidelines

## Commit Message Format

```
<type>(<scope>): <subject in Thai or English>

<body: why the change was made (optional)>
```

- Keep the first line within 72 characters, with no trailing period
- Use one language per subject. Keep technical names in English, e.g. `Prisma`, `Navbar`
- Start English subjects with a lowercase imperative verb: `fix`, `add`, `remove`
- Add a body only when the reason is not obvious from the diff

## Types

| Type | Use for |
|---|---|
| `feat` | New user-facing behavior |
| `fix` | Bug fix |
| `perf` | Performance improvement |
| `refactor` | Code change that keeps behavior the same |
| `style` | Formatting only, no logic change |
| `docs` | README, CLAUDE.md, AGENTS.md, skills |
| `chore` | Dependencies, config, tooling |

## Scopes

Pick the scope from the files that changed:

| Scope | Files |
|---|---|
| `product` | `src/app/(front)/product`, `features-product.tsx`, `public/product-image` |
| `course` | `src/app/(front)/course`, `features-course.tsx` |
| `cart` | `src/app/(front)/cart`, `Cart*.tsx`, `CountCartItem.tsx`, `src/lib/cart-store.ts` |
| `about` | `src/app/(front)/about` |
| `contact` | `src/app/(front)/contact` |
| `auth` | `src/app/(auth)`, `src/app/api/auth`, `src/lib/auth*.ts`, `logout-button.tsx` |
| `ui` | `src/components`, layouts, `globals.css` |
| `db` | `prisma/`, `prisma.config.ts`, `src/lib/prisma.ts` |
| `docker` | `Dockerfile`, `.dockerignore` |
| `config` | `next.config.ts`, `eslint.config.mjs`, `tsconfig.json`, `package.json` |
| `skills` | `.agents/skills` |

- Use the most specific scope that matches
- Omit the scope when a change genuinely spans several areas: `chore: update dependencies`
- Split unrelated changes into separate commits

## Thai-Language Comments

- Write new code comments in Thai, matching the existing code. Keep technical terms in English
- Explain why, not what
- Do not translate existing comments in an unrelated commit

```ts
// แปลง Decimal → number ก่อนส่งให้ Client Component
```

## Before Committing

1. Run `git status` and `git diff` to see what changed
2. Run `npm run lint` when code changed. There is no `test` script in this project
3. Stage files by name. Avoid `git add .`
4. Check `git diff --staged` for passwords, tokens, and unrelated changes
5. Commit, then confirm with `git status`

## Never

- Commit `.env`, `generated/prisma`, `.next`, or `node_modules`
- Put real passwords or secrets in `.env.example`
- Push, amend, or force-push unless the user asks

## Examples

```
feat(cart): เพิ่มปุ่มลดจำนวนสินค้าในตะกร้า
fix(auth): แก้ลิงก์สมัครสมาชิกในหน้า login
chore(db): add order model to Prisma schema
docs(skills): use .env instead of .env.development
```
