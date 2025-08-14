# Feature Brief: Multi‑Vote Per Contestant + Modern UI Upgrade

## Objective
Enable viewers to cast multiple votes per contestant during an open voting window (default 3 votes per contestant) while keeping global total vote limits intact. Refresh the UI to a more modern visual style without sacrificing accessibility or performance.

## Functional Requirements
- Per‑contestant limit: Users may vote up to `MAX_VOTES_PER_CONTESTANT` times for the same contestant. Default is 3 (env‑driven override supported).
- Global limit: Respect existing `MAX_TOTAL_VOTES` across all contestants.
- Voting window: Enforce `VOTING_OPEN` on both client and server.
- Persistence:
  - Per‑contestant localStorage now stores a numeric count: `agt:voted:<contestantId>` = number of votes cast for that contestant.
  - Global total continues as `agt:totalVotes`.
- Disabled state for the Vote button should reflect:
  - Voting closed
  - Per‑contestant limit reached
  - Global total reached
  - Submission in progress
- Polling remains enabled while voting is open.

## Non‑Functional Requirements
- Accessibility: Keep current aria roles, focus management, and live region announcements. Button state changes must be conveyed via text and ARIA.
- Resilience: Maintain existing error boundaries and retry patterns.
- Performance: No additional network chatter beyond existing polling and POSTs.

## Technical Design
- Config
  - Update default in `src/lib/config.ts`:
    - `MAX_VOTES_PER_CONTESTANT` default → 3
- Client persistence (`src/lib/storage.ts`)
  - Replace boolean per‑contestant key with numeric counter:
    - `getVotesForContestant(id): number`
    - `incrementVotesForContestant(id): number`
  - Keep `agt:totalVotes` helpers as‑is for the global count.
- Hook logic (`src/hooks/useVoting.ts`)
  - Read per‑contestant count and compare to `maxVotesPerContestant`.
  - On success: increment contestant count and global total; invalidate `['votes']` query.
  - Expose `disabled`, `reason`, `submitting`, `error`, and `clearError`.
- Server logic (`app/api/votes/route.ts`, `src/server/store.ts`)
  - Already supports per‑contestant limits using cookie‑scoped dedupe; ensure consistency with new default of 3.
- UI polish
  - Card: larger radius, subtle shadow, hover elevation.
  - Vote button: gradient, modern focus ring, accessible labels.
  - Counters: pill style with inner shadow.

## Testing
- Unit (Jest + RTL)
  - Update tests to expect numeric storage semantics for `agt:voted:<id>`.
  - Validate disabled state once per‑contestant cap reached; ensure persistence across renders.
- E2E (Playwright)
  - Persisted disabled state after one or multiple votes; optional: verify cap is enforced.

## Documentation
- README: Reflect new default `MAX_VOTES_PER_CONTESTANT=3` and numeric storage format.
- PROMPTS log: Add an entry describing this feature brief and its purpose.

## Acceptance Criteria
- Users can cast multiple votes for a single contestant up to the configured per‑contestant limit, with clear UI states.
- Global limit remains enforced.
- All updated unit tests pass; E2E confirms persistence of disabled state after voting.


