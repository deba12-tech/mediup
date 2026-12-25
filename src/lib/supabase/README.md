# Supabase Data Access Boundaries

This directory will hold separate Supabase client factories so public reads and privileged administrative operations never mix:

- `client.ts` — Browser client using only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Used strictly for client interactions respecting Row Level Security (RLS).
- `server.ts` — Server Component / Server Action / Route Handler client via `@supabase/ssr` with cookie-based session verification. Used for authenticated admin reads and mutations.
- `admin.ts` — Server-only (`server-only` guard) service-role client using `SUPABASE_SERVICE_ROLE_KEY`. Never imported by client components or exposed to the browser.

Corresponding query modules live under:

- `src/lib/queries/public/` — Anon-safe public pharmacy content queries.
- `src/lib/queries/admin/` — Session-verified administrative queries.

