# Feature Brief: Per‑Contestant Vote Cooldown

## Objective
Introduce a short cooldown delay between consecutive votes for the same contestant to prevent rapid double‑clicking or accidental repeat submissions, while preserving existing per‑contestant and global vote limits.

## Functional Requirements
- Add a configurable cooldown window: `VOTE_COOLDOWN_MS` (default `3000` ms).
- After a successful vote on a contestant, their **Vote** button is disabled for the cooldown duration.
- Cooldown is tracked per contestant and persists across reloads via `localStorage`.
- Cooldown countdown updates in the UI and re‑enables the button when the timer elapses.
- Behavior coexists with existing limits: closed voting, per‑contestant max, total max, and submitting state.

## Technical Design
- Config (`src/lib/config.ts`)
  - Extend `AppConfig` with `voteCooldownMs`.
  - Parse `VOTE_COOLDOWN_MS` from env with default `3000`.
- Client persistence (`src/lib/storage.ts`)
  - New keys and helpers:
    - `agt:lastVoteTs:<contestantId>` stores the last vote timestamp (ms).
    - `getLastVoteTimestamp(id): number`
    - `setLastVoteTimestamp(id, timestampMs?: number): void`
- Hook logic (`src/hooks/useVoting.ts`)
  - Compute `cooldownRemainingMs` from `getLastVoteTimestamp(id)` and `voteCooldownMs`.
  - Start an interval ticker (200ms) to update the remaining time until zero.
  - On success: update counts, set the last vote timestamp, and initialize local cooldown state.
  - Display reason: “Please wait Xs before voting again” while on cooldown.
  - Listen to `storage` events to sync cooldown across tabs.
- UI (`src/components/VoteButton.tsx`)
  - Uses `disabled` and `reason` from the hook; no component changes required.

## Acceptance Criteria
- Users cannot vote the same contestant twice in rapid succession; a delay is enforced.
- Cooldown countdown appears in the reason text and unblocks when elapsed.
- Works across reloads and tabs.
- Existing vote limits continue to function correctly.

## Notes
- Default cooldown is intentionally short (3s) to remain user‑friendly while preventing accidental double‑clicks.


