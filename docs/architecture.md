# Architecture

## Stack

Next.js App Router, TypeScript (strict), Tailwind CSS, shadcn/ui, pnpm. Planned: Supabase,
Cloudflare R2, in-browser face detection, Vercel.

## Layout

| Path                     | Contents                                          |
| ------------------------ | ------------------------------------------------- |
| `src/app`                | Routes only; keep logic in features               |
| `src/features/<feature>` | `events`, `photos`, `faces`, `sharing`            |
| `src/components/ui`      | shadcn/ui components                              |
| `src/lib`                | Shared utilities                                  |
| `src/env.ts`             | Environment validation, run from `next.config.ts` |

## Conventions

- File names use kebab-case; React components use PascalCase exports.
- Storage, face detection and clustering each sit behind their own interface.
- Features do not import each other's internals.
- Add an environment variable to `src/env.ts`, `.env.example` and CI together.
- `cacheComponents` is on: wrap request-time data (including `params`) in `<Suspense>`.
