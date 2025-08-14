## Runbook

### Local Development
- Start: `npm run dev` then open `http://localhost:3000`
- Unit Tests: `npm test` (watch: `npm run test:watch`)
- E2E: Ensure dev server is running; run `npm run e2e`

### Configuration Changes
- Update `.env.local` with:
  - `VOTING_OPEN=true|false`
  - `MAX_VOTES_PER_CONTESTANT=<number>`
  - `MAX_TOTAL_VOTES=<number>`
  - `POLL_INTERVAL_MS=<ms>`

Restart dev server to apply changes to server-side logic.

### Operational Notes
- Store is an in-memory singleton (`src/server/store.ts`) reset on server restart or redeploy.
- Server-side duplicate prevention uses a cookie (`agt_client`) to simulate per-client voting caps.
- Client-side persistence uses `localStorage`:
  - Per contestant: `agt:voted:<contestantId>` = `"true"`
  - Total votes: `agt:totalVotes` incremented on success

### Chaos Mode
- Append `?fail=0.5` to `/api/votes` GET to simulate failures.
- Useful for validating client-side error boundary and retry flows.

### Troubleshooting
- Votes not updating: Ensure polling is enabled (`VOTING_OPEN=true`) and check console for errors.
- Button not disabling: Verify `localStorage` access (e.g., in private mode it may be restricted) and check total vote limit.
- Tests failing:
  - Clear jest cache and reinstall: `rm -rf node_modules && npm ci`
  - Check environment/type errors: `npm run typecheck`


