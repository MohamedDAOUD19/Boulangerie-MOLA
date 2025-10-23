## Quick summary

This is a small Vite + React + TypeScript single-page app that uses Tailwind for styling and Supabase for authentication. The app has no routing: `src/App.tsx` chooses either `src/components/Auth.tsx` or `src/components/Dashboard.tsx` based on the auth state from `src/contexts/AuthContext.tsx`.

Keep changes minimal and idiomatic: prefer small, well-scoped edits (update a component, add a supabase query, or wire a new context) rather than broad refactors unless requested.

## Key files to inspect

- `package.json` — npm scripts: `dev` (vite), `build` (vite build), `lint` (eslint .), `typecheck` (tsc --noEmit -p tsconfig.app.json).
- `vite.config.ts` — React plugin in use; `optimizeDeps.exclude` explicitly excludes `lucide-react` (be careful when changing icons or dependencies).
- `src/lib/supabase.ts` — supabase client created from `import.meta.env.VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- `src/contexts/AuthContext.tsx` — central auth logic: uses `supabase.auth.getSession()` and `supabase.auth.onAuthStateChange(...)`. Exposes `useAuth()` hook with { user, session, loading, signUp, signIn, signOut }.
- `src/components/Auth.tsx` — sign-in / sign-up UI; calls `signUp` and `signIn` and reads `error.message` when present.
- `src/components/Dashboard.tsx` — post-login UI; reads `user` from context (example: `user?.email`, `user?.id`, `user?.last_sign_in_at`).
- `src/main.tsx` and `src/App.tsx` — app entry and rendering; `AuthProvider` wraps the app.
- `index.css`, `tailwind.config.js`, `postcss.config.js` — styling pipeline.

## Project-specific conventions & patterns

- Auth flow is context-based (no router). Components rely on `useAuth()` for current user and loading state. Example pattern: App shows a global loading UI while `loading` is true, then renders `user ? <Dashboard/> : <Auth/>`.
- Supabase API usage: methods return `{ error }` objects. Components expect callers to inspect `error` rather than catching thrown exceptions.
- Env vars must use the VITE_ prefix. Add secrets to `.env` (local dev) like `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` before running `npm run dev`.
- Icons: the repo uses `lucide-react`. Vite currently excludes it from dep optimization — be careful if adding or changing icon imports.
- Styling: Tailwind utility classes are used heavily in components instead of CSS modules or styled-components.

## Build / dev / debug commands

- Install: `npm install` (project uses npm/yarn/pnpm interchangeably — repository files show npm scripts).
- Dev server: `npm run dev` (hot reload via Vite).
- Build for production: `npm run build`.
- Preview built app: `npm run preview`.
- Lint: `npm run lint` (ESLint configured; run after edits).
- Typecheck: `npm run typecheck` (uses `tsconfig.app.json`).

When debugging auth issues locally, verify environment variables and the Supabase project settings. The client is instantiated in `src/lib/supabase.ts` using `import.meta.env`.

## Integration points & edges to watch

- Supabase real-time auth: `onAuthStateChange` subscription is created in `AuthContext` and unsubscribed on cleanup. If you add listeners elsewhere, ensure you unsubscribe correctly.
- User shape: components expect Supabase's `User` object (fields like `email`, `id`, `last_sign_in_at`). Guard optional fields (`user?.last_sign_in_at`).
- No backend code here — all server integration is via Supabase client. Database queries should go through `supabase` exported in `src/lib/supabase.ts`.

## Examples of common edits an AI may be asked to perform

- Add a new Supabase query: import `{ supabase }` from `src/lib/supabase` and call `supabase.from('my_table').select(...).limit(10)`; return results to a component and display them in `Dashboard`.
- Add a new component: keep it as a functional component in `src/components`, use Tailwind classes for styling, and import it where appropriate in `Dashboard` or `App`.
- Extend auth: to surface more user fields, read them from `session?.user` inside `AuthContext` and expose via `useAuth()`.

## Quality gates

- After non-trivial edits run `npm run typecheck` and `npm run lint`. There are no automated tests in the repo; adding tests is welcome but not required for small fixes.

## If you need more context

- Look at `src/contexts/AuthContext.tsx` for how auth state and Supabase events are managed.
- Read `src/components/Auth.tsx` to follow how the UI expects `signUp`/`signIn` to respond (it checks `error.message`).

If any section is unclear or you want me to expand examples (e.g., add a new Supabase query or a small integration test), tell me which area and I'll update this file. 
