import type { Contestant } from '@/lib/schema';
import type { Trend } from '@/lib/types';
import { TrendTicker } from './TrendTicker';
import { VoteButton } from './VoteButton';

export function ContestantCard({
	contestant,
	count,
	trend
}: {
	contestant: Contestant;
	count: number;
	trend: Trend;
}) {
	return (
		<article className="flex h-full flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
			<div className="flex items-start gap-3">
				<img
					src={contestant.photoUrl}
					alt={`Photo of ${contestant.name}`}
					className="h-20 w-20 rounded-lg object-cover ring-1 ring-gray-200"
				/>
				<div>
					<h2 className="text-lg font-semibold tracking-tight">{contestant.name}</h2>
					<p className="text-sm text-gray-600">{contestant.bio}</p>
				</div>
			</div>
			<div className="mt-4 flex items-center justify-between">
				<TrendTicker count={count} trend={trend} />
				<VoteButton contestantId={contestant.id} />
			</div>
		</article>
	);
}


