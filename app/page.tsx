"use client";
import { ClientErrorBoundary } from '@/components/ClientErrorBoundary';
import { ContestantCard } from '@/components/ContestantCard';
import { GridSkeleton } from '@/components/Skeletons';
import { useContestants } from '@/hooks/useContestants';
import { useLiveVotes } from '@/hooks/useLiveVotes';
import { getConfig } from '@/lib/config';

const Banner = () => {
	const { votingOpen } = getConfig();
	return (
		<div
			role="status"
			aria-live="polite"
			className={`w-full border-b p-3 text-center text-sm ${
				votingOpen ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'
			}`}
		>
			Voting is {votingOpen ? 'OPEN' : 'CLOSED'}
		</div>
	);
};

function ContestantsGrid() {
	const { data: contestants, isLoading, isError, refetch } = useContestants();
	const { data: votes, trend, isFetching } = useLiveVotes();

	if (isLoading) {
		return <GridSkeleton />;
	}

	if (isError || !contestants) {
		return (
			<div role="alert" className="mx-auto mt-6 max-w-md rounded border border-red-200 bg-red-50 p-4">
				<p className="mb-3 font-medium text-red-800">Failed to load contestants.</p>
				<button
					onClick={() => refetch()}
					className="rounded bg-red-700 px-3 py-2 text-white hover:bg-red-800"
				>
					Retry
				</button>
			</div>
		);
	}

	return (
		<div className="mx-auto max-w-7xl p-4 md:p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-xl font-semibold md:text-2xl tracking-tight">Live Contestants</h1>
				{isFetching && (
					<span className="text-xs text-gray-500">Updating…</span>
				)}
			</div>
			<ul
				role="list"
				aria-label="Contestants"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
			>
				{contestants.map((c) => (
					<li key={c.id} className="h-full">
						<ContestantCard
							contestant={c}
							count={(votes && votes[c.id]) ?? 0}
							trend={trend?.[c.id] ?? 'steady'}
						/>
					</li>
				))}
			</ul>
		</div>
	);
}

export default function Page() {
	return (
		<main>
			<Banner />
			<ClientErrorBoundary>
				<ContestantsGrid />
			</ClientErrorBoundary>
		</main>
	);
}


