import fs from 'node:fs';
import path from 'node:path';
import type { Trend } from '@/lib/types';
import { getConfig } from '@/lib/config';

type Store = {
	initialized: boolean;
	counts: Map<string, number>;
	prevSample: Map<string, number>;
	votersByContestant: Map<string, Set<string>>;
	getCountsWithTrend: () => { votes: Record<string, number>; trend: Record<string, Trend> };
	tryVote: (contestantId: string, clientId: string) => boolean;
};

let singleton: Store | null = null;

function readContestantIds(): string[] {
	const filePath = path.join(process.cwd(), 'data', 'contestants.json');
	const raw = fs.readFileSync(filePath, 'utf8') as string;
	const list = JSON.parse(raw) as Array<{ id: string }>;
	return list.map((c) => c.id);
}

export async function getStore(): Promise<Store> {
	if (singleton) return singleton;

	const ids = readContestantIds();
	const counts = new Map<string, number>();
	const prev = new Map<string, number>();
	const voters = new Map<string, Set<string>>();
	for (const id of ids) {
		counts.set(id, 0);
		prev.set(id, 0);
		voters.set(id, new Set<string>());
	}

	singleton = {
		initialized: true,
		counts,
		prevSample: prev,
		votersByContestant: voters,
		getCountsWithTrend: () => {
			const votesObj: Record<string, number> = {};
			const trendObj: Record<string, Trend> = {};
			for (const [id, count] of counts.entries()) {
				const prevCount = prev.get(id) ?? 0;
				const delta = count - prevCount;
				votesObj[id] = count;
				trendObj[id] = delta > 0 ? 'up' : delta < 0 ? 'down' : 'steady';
				// Update prev sample to current after reading
				prev.set(id, count);
			}
			return { votes: votesObj, trend: trendObj };
		},
		tryVote: (contestantId: string, clientId: string) => {
			const { votingOpen, maxVotesPerContestant } = getConfig();
			if (!votingOpen) return false;
			if (!counts.has(contestantId)) return false;
			const voterSet = voters.get(contestantId)!;

			// Enforce per-contestant limit (simple dedupe: 1 per client by default)
			if (maxVotesPerContestant <= 1) {
				if (voterSet.has(clientId)) {
					return false;
				}
				voterSet.add(clientId);
				counts.set(contestantId, (counts.get(contestantId) ?? 0) + 1);
				return true;
			}

			// For limits > 1, track counts per client
			// Simulate via multiple entries clientId#n
			const currentForClient = Array.from(voterSet).filter((v) => v.startsWith(clientId + '#')).length;
			if (currentForClient >= maxVotesPerContestant) {
				return false;
			}
			voterSet.add(`${clientId}#${currentForClient + 1}`);
			counts.set(contestantId, (counts.get(contestantId) ?? 0) + 1);
			return true;
		}
	};

	return singleton;
}


