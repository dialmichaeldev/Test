const VOTED_KEY_PREFIX = 'agt:voted:'; // now stores numeric count per contestant
const LAST_VOTE_TS_PREFIX = 'agt:lastVoteTs:'; // stores ms timestamp of last vote per contestant
const TOTAL_VOTES_KEY = 'agt:totalVotes';

function isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function notifyVotesChanged(): void {
    if (!isBrowser()) return;
    try {
        window.dispatchEvent(new CustomEvent('agt:votesChanged'));
    } catch {
        // no-op
    }
}

export function getVotesForContestant(contestantId: string): number {
    if (!isBrowser()) return 0;
    const raw = window.localStorage.getItem(VOTED_KEY_PREFIX + contestantId);
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) ? n : 0;
}

export function incrementVotesForContestant(contestantId: string): number {
    if (!isBrowser()) return 0;
    const current = getVotesForContestant(contestantId);
    const next = current + 1;
    window.localStorage.setItem(VOTED_KEY_PREFIX + contestantId, String(next));
    notifyVotesChanged();
    return next;
}

export function setVotesForContestant(contestantId: string, count: number): void {
    if (!isBrowser()) return;
    const normalized = Number.isFinite(count) && count >= 0 ? Math.floor(count) : 0;
    window.localStorage.setItem(VOTED_KEY_PREFIX + contestantId, String(normalized));
    notifyVotesChanged();
}

export function getTotalVotes(): number {
	if (!isBrowser()) return 0;
	const raw = window.localStorage.getItem(TOTAL_VOTES_KEY);
	const n = raw ? Number(raw) : 0;
	return Number.isFinite(n) ? n : 0;
}

export function incrementTotalVotes(): number {
	if (!isBrowser()) return 0;
	const current = getTotalVotes();
	const next = current + 1;
	window.localStorage.setItem(TOTAL_VOTES_KEY, String(next));
    notifyVotesChanged();
	return next;
}

export function getLastVoteTimestamp(contestantId: string): number {
    if (!isBrowser()) return 0;
    const raw = window.localStorage.getItem(LAST_VOTE_TS_PREFIX + contestantId);
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) ? n : 0;
}

export function setLastVoteTimestamp(contestantId: string, timestampMs: number = Date.now()): void {
    if (!isBrowser()) return;
    window.localStorage.setItem(LAST_VOTE_TS_PREFIX + contestantId, String(timestampMs));
}

export function readAllContestantVotes(): Record<string, number> {
    const result: Record<string, number> = {};
    if (!isBrowser()) return result;
    for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (!key) continue;
        if (key.startsWith(VOTED_KEY_PREFIX)) {
            const contestantId = key.substring(VOTED_KEY_PREFIX.length);
            const value = window.localStorage.getItem(key);
            const n = value ? Number(value) : 0;
            result[contestantId] = Number.isFinite(n) ? n : 0;
        }
    }
    return result;
}


