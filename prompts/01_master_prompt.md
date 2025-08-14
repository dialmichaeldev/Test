You are a senior Frontend Engineer specializing in React + Next.js (App Router), TypeScript, clean architecture, and testable state management. Generate a complete, production-quality repository for the following assessment. Follow EVERY directive below exactly. Do not omit files. Do not use placeholders like “...” or “TODO”. Output as a sequence of files using fenced code blocks, each starting with a "// path:" header.

============================================================
BUSINESS & TECH SPEC (AUTHORITATIVE)
============================================================
Goal:
Build a public live-voting app for an “America’s Got Talent”-style show. Viewers see active contestants and can cast limited votes during a live window. The UI updates in (simulated) real time to reflect vote trends. The app must be responsive, accessible, resilient to failures, and provide clear user feedback.

Core user stories:
1) Users can see a grid/list of active contestants with photo + mini bio + live vote count/trend.
2) Users can cast votes (limit configurable per contestant and globally) only while voting is open.
3) After I vote on a contestant, that contestant’s **Vote** button disables immediately and **remains disabled across reloads** via localStorage.
4) Live vote counts update on an interval (polling) while voting is open.
5) Failures (fetch/vote) show clear fallbacks and retry affordances instead of blank screens.

Non-functional requirements:
- Reliability: graceful error boundaries (route-level + component-level), retry where safe.
- Accessibility: semantic roles, aria-* states, keyboard nav, focus management on errors/success.
- Responsiveness: fluid grid across mobile, tablet, desktop.
- Observability: minimal console logging around errors/vote results for review.
- Clean separation: hooks for domain logic, components for presentation, route handlers for API.

Tech constraints:
- Next.js (App Router) + TypeScript
- Tailwind CSS for styling/responsiveness
- TanStack Query (React Query) for data fetching + polling
- Zod for validation (client + server)
- React Hook Form where inputs are needed
- localStorage for per-contestant “voted” and global vote count persistence
- Tests: Jest + React Testing Library (unit/component) and Playwright (E2E)
- No external DB; use **in-memory module singleton** for votes in API route handlers
- Error boundaries: app/error.tsx and a client-side <ClientErrorBoundary/>

Assessment focus (must be demonstrably implemented):
1) **Reusable custom hooks** for voting logic with state isolated per contestant; easy to scale.
2) **Error boundaries** catching data fetch / vote submission failures with friendly fallbacks.
3) **Responsive layout** that adapts smoothly across breakpoints.
4) **Validation + limits**: enforce vote limits; prevent duplicates; clear error messages.
5) **Simulated live updates** via polling.
6) **Clean, testable structure** of components/state.
7) **Graceful loading + failure states** (skeletons, inline error with retry, banners).

Voting configuration (env-driven with safe defaults):
- VOTING_OPEN=true|false (default true)
- MAX_VOTES_PER_CONTESTANT=1 (default 1)
- MAX_TOTAL_VOTES=10 (example default)
- POLL_INTERVAL_MS=2000 (default 2000)
Expose a typed config helper that reads process.env and falls back to defaults.

Duplicate prevention & persistence:
- localStorage key: `agt:voted:<contestantId>` = "true"
- localStorage key: `agt:totalVotes` = number
- Provide helpers in src/lib/storage.ts:
  - hasVoted(id), markVoted(id), getTotalVotes(), incrementTotalVotes()
- Disable conditions for a Vote button:
  - `!votingOpen || hasVoted(id) || submitting || totalLimitReached`

API simulation (Next Route Handlers):
- app/api/contestants (GET) → returns list from /data/contestants.json
- app/api/votes (GET) → returns map of {contestantId: count}, plus optional trend hints
- app/api/votes (POST) → accepts { contestantId: string } (Zod-validated), enforces:
  - live window (VOTING_OPEN)
  - per-contestant limit (server-side duplicate guard using an in-memory per-IP-ish nonce or a basic dedupe simulation for assessment purposes)
  - respond with 4xx + message on violation
- Add optional “chaos mode”: `?fail=<0..1>` to randomly fail requests to showcase error handling.
- Store: src/server/store.ts — module-level singleton to hold counts; initialize from contestants list.

UI/UX guidelines:
- Grid of cards: photo, name, mini bio, live count, small ▲/▼ trend or “steady”.
- Vote button states: default, loading (submitting), disabled (voted/closed/limit).
- Global banner: “Voting is OPEN/CLOSED”.
- Empty, loading (skeletons), and error states (inline retry).
- Use a <ClientErrorBoundary/> around the contestants grid so one widget failing won’t nuke the page.

Accessibility:
- Proper roles, aria-* states, keyboard nav, focus management on errors/success.

============================================================
TESTING REQUIREMENTS
============================================================
Unit/Component (Jest + RTL):
- useVoting: disables after success, persists voted state, respects localStorage on mount.
- useVoteLimits: blocks when MAX_TOTAL_VOTES reached, exposes helpful message.
- VoteButton: becomes disabled immediately on success and remains disabled after re-render.

E2E (Playwright):
- Test: Navigate to home → click “Vote” for a contestant → button becomes disabled.
- Reload → button remains disabled.
- Optionally assert count increment and polling updates.

============================================================
FILES TO PRODUCE (EXACT STRUCTURE)
============================================================
/app
  /api/contestants/route.ts
  /api/votes/route.ts
  /error.tsx
  /globals.css
  /layout.tsx
  /page.tsx
/src
  /components/ContestantCard.tsx
  /components/VoteButton.tsx
  /components/TrendTicker.tsx
  /components/ClientErrorBoundary.tsx
  /components/Skeletons.tsx
  /hooks/useContestants.ts
  /hooks/useLiveVotes.ts
  /hooks/useVoting.ts
  /hooks/useVoteLimits.ts
  /lib/types.ts
  /lib/schema.ts
  /lib/config.ts
  /lib/api.ts
  /lib/storage.ts
  /server/store.ts
/data/contestants.json
/tests/unit/useVoting.test.tsx
/tests/unit/VoteButton.test.tsx
/tests/unit/useVoteLimits.test.ts
/tests/e2e/vote-persistence.spec.ts
/prompts/01_master_prompt.md
/prompts/PROMPTS.md
README.md
RUNBOOK.md
.eslintrc.cjs
.prettierrc
jest.config.ts
playwright.config.ts
tailwind.config.ts
postcss.config.js
tsconfig.json
package.json

============================================================
PROMPTS COMPLIANCE (KEY REQUIREMENT)
============================================================
- Create /prompts/01_master_prompt.md containing this ENTIRE prompt verbatim.
- Create /prompts/PROMPTS.md with a table (date | purpose | prompt file | notes), prefilled with an entry for this master prompt.
- Add a short note in README that all prompts are logged in /prompts/.


