## AGT Live Voting

A production-quality, simulated live-voting app built with Next.js (App Router), TypeScript, Tailwind, TanStack Query, and Zod. Viewers can vote for contestants during an open window. Live counts update via polling. The app is responsive, accessible, and resilient with error boundaries and clear retry flows.

- Stack: Next.js 14, TypeScript (strict), Tailwind CSS, @tanstack/react-query, Zod, React Hook Form, Jest, Playwright
- Resilience: Route and client error boundaries, inline retries, graceful loading and empty states
- Accessibility: Proper roles, aria states, focus-visible rings, live region announcements
- Prompts: All prompts are logged under `/prompts/`

### Getting Started

1) Install deps:
```bash
npm install
```

2) Run dev server:
```bash
npm run dev
```

3) Run unit tests:
```bash
npm test
```

4) Run E2E:
```bash
npm run e2e
```

### Configuration

Environment variables (with safe defaults):

- `VOTING_OPEN` (default `true`)
- `MAX_VOTES_PER_CONTESTANT` (default `1`)
- `MAX_TOTAL_VOTES` (default `10`)
- `POLL_INTERVAL_MS` (default `2000`)

Configure via `.env.local` as needed.

### Chaos Mode

Demonstrate failure handling by forcing random API errors:
- Votes: `/api/votes?fail=0.5` randomly fails ~50% of requests. The UI shows error states and retry affordances.

### Notes

This repository includes all required prompts under `/prompts/`, with `01_master_prompt.md` containing the full assessment specification verbatim and `PROMPTS.md` tracking entries.

### Architecture Overview

- Domain hooks: `src/hooks/*` separate testable logic from UI components.
- API routes: `app/api/*` with Zod validation and an in-memory store singleton at `src/server/store.ts`.
- Persistence: `localStorage` helpers in `src/lib/storage.ts` for per-contestant and total vote counts.
- Polling: `useLiveVotes` uses React Query with interval from `src/lib/config.ts`.

### Testing

- Unit tests (Jest + RTL) for hooks and button behavior, including persistence across renders.
- E2E (Playwright) verifies that voting disables and persists state across reloads.

### Accessibility

- Live region announcements for success/error.
- Clear focus rings and ARIA states for buttons and alerts.


