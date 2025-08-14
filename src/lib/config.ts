export type AppConfig = {
	votingOpen: boolean;
	maxVotesPerContestant: number;
	maxTotalVotes: number;
	pollIntervalMs: number;
	voteCooldownMs: number;
};

function parseBoolean(value: string | undefined, defaultValue: boolean): boolean {
	if (value === undefined) return defaultValue;
	return value.toLowerCase() === 'true';
}

function parseNumber(value: string | undefined, defaultValue: number): number {
	if (value === undefined) return defaultValue;
	const n = Number(value);
	return Number.isFinite(n) ? n : defaultValue;
}

let cached: AppConfig | null = null;

export function getConfig(): AppConfig {
	if (cached) return cached;
	const cfg: AppConfig = {
		votingOpen: parseBoolean(process.env.VOTING_OPEN, true),
        // Updated default to 3 to allow multiple votes per contestant by default
        maxVotesPerContestant: parseNumber(process.env.MAX_VOTES_PER_CONTESTANT, 3),
		maxTotalVotes: parseNumber(process.env.MAX_TOTAL_VOTES, 10),
		pollIntervalMs: parseNumber(process.env.POLL_INTERVAL_MS, 2000),
		// Delay required between votes on the same contestant (in milliseconds)
		voteCooldownMs: parseNumber(process.env.VOTE_COOLDOWN_MS, 3000)
	};
	cached = cfg;
	return cfg;
}


