# Photo-deploy

For uploading and storing photo graphs.

Photo Deploy is an event photo-sharing app with anonymous face grouping. The MVP backlog is in
[GitHub issues](https://github.com/Valsuh45/Photo-deploy/issues).

## Local setup

Requires Node.js 22+ and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command             | Purpose               |
| ------------------- | --------------------- |
| `pnpm dev`          | Development server    |
| `pnpm lint`         | ESLint                |
| `pnpm format`       | Format with Prettier  |
| `pnpm format:check` | Check formatting      |
| `pnpm typecheck`    | Route types and `tsc` |
| `pnpm build`        | Production build      |

See [docs/architecture.md](docs/architecture.md) for structure and conventions.
