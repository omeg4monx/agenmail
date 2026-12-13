# AGENTS.md

AgentMail is a receive-only email service on Cloudflare Workers: Email Routing
hands inbound mail to one Worker, which parses MIME, extracts OTP/links/intent,
and stores metadata in D1 and blobs in R2. A React dashboard and per-mailbox
`/m/<slug>` links read it back as JSON. There is no outbound mail.

## Layout

- `src/index.ts` — Worker entry: `fetch` (route table), `email` (ingest), `scheduled` (cron purge)
- `src/api/` — HTTP handlers (`admin.ts`, `mailboxes.ts`, `messages.ts`, `public.ts`)
- `src/lib/` — pure helpers (`mime`, `extract`, `envelope`, `crypto`, `http`, `ids`, `names`)
- `src/ingest.ts` / `src/retention.ts` — inbound pipeline, expiry purge
- `web/` — React 19 + Vite + Tailwind dashboard (`web/src/pages`, `components`, `lib`)
- `test/` — vitest suites (`api.test.ts` = integration, `extract.test.ts` = parser)
- `migrations/` — D1 SQL migrations

## Dev environment

Node >= 20.3 (`.nvmrc` pins 20), pnpm 10.

```bash
pnpm install
cp .dev.vars.example .dev.vars   # TOKEN_PEPPER + ADMIN_TOKEN, any long random strings
pnpm db:migrate                 # local D1 in .wrangler/state
pnpm build                      # UI into dist/web
pnpm dev:api                    # Worker + assets on http://127.0.0.1:8787
pnpm dev:web                    # Vite HMR on :5173, proxies /api to :8787
```

## Build & test

Always pass the full gate before considering work done:

```bash
pnpm typecheck   # tsc for worker and web configs
pnpm test        # vitest run, workerd via @cloudflare/vitest-plugin
pnpm docs:check  # fails if web/src/data/routes.json drifts from src/index.ts
pnpm build
```

`pnpm smoke` is an end-to-end check against an already running `wrangler dev`
(`node scripts/smoke.mjs [baseUrl] [adminToken]`). `pnpm deploy` builds then
`wrangler deploy`.

## Conventions

- TypeScript strict, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`; no `any`.
- API responses go through the envelope helpers (`json`, `ApiError`,
  `errorResponse` in `src/lib/http.ts`); errors are
  `{ error: { code, message, requestId } }`.
- Routes are declared only in the `ROUTES` table in `src/index.ts` via `route()`.
  A new route needs a matching entry in `web/src/data/routes.json`
  (and the README endpoint table) or `pnpm docs:check` fails.
- Mailbox-scoped handlers resolve the mailbox from the credential
  (`authenticate`, `resolveMailboxId` in `src/auth.ts`) and filter by its id;
  `:id` may be `me`.
- Secrets: API keys are stored as peppered SHA-256 (`hashSecret`), the plaintext
  is returned once. Share slugs are stored in clear on purpose.
- IDs: messages use ULIDs so `ORDER BY id` is chronological; mailboxes use `mb_<ulid>`.
- Parser changes need a test in `test/extract.test.ts`; ingest changes need an
  integration test in `test/api.test.ts`.
- Commit messages: short imperative subject (`add reparse endpoint for stored messages`).

## Pitfalls

- `.dev.vars` is gitignored and required; without it `wrangler dev` has no
  ADMIN_TOKEN/TOKEN_PEPPER and admin calls return 401.
- `TOKEN_PEPPER` hashes API keys and signs sessions: changing it invalidates
  every existing key and dashboard session.
- Port 8787 is commonly already taken on shared machines; use `--port 8788` when
  it is.
- The smoke job needs `pnpm build` first: `wrangler.jsonc` serves assets from
  `./dist/web`.
- `wrangler d1 migrations apply` accepts `--local`/`--remote` but not `--yes`
  (wrangler 4.x); without `--remote` it silently targets the local DB.
- Mail for an unregistered domain, unknown, paused or expired mailbox is dropped
  silently, never bounced; that is intended behavior, not a bug.
- CI runs on GitHub Actions: `.github/workflows/ci.yml` (checks, build, smoke)
  and `deploy.yml` (push to main → remote migrations then `wrangler deploy`).
- `dist/`, `.wrangler/`, `.specify/`, `.archify/` are build/tooling output; do not
  hand-edit generated files in `dist/`.
