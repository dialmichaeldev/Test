'use client';

import { useVoting } from '@/hooks/useVoting';

export function VoteButton({ contestantId }: { contestantId: string }) {
    const { vote, disabled, reason, submitting, error, clearError } = useVoting(contestantId);

	return (
		<div className="flex flex-col gap-2">
			<button
				type="button"
				onClick={() => {
					clearError();
					void vote();
				}}
				disabled={disabled}
				aria-disabled={disabled}
				aria-busy={submitting}
                className={`rounded-md px-3 py-2 text-white shadow-sm transition ${
					disabled
                        ? 'cursor-not-allowed bg-gray-400'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2'
				}`}
			>
                {submitting ? 'Submitting…' : disabled && reason ? 'Vote limit' : 'Vote'}
			</button>
			{(reason || error) && (
				<p
					role="alert"
					tabIndex={-1}
					className={`text-sm ${
						error ? 'text-red-700' : 'text-gray-600'
					}`}
				>
					{error ?? reason}
				</p>
			)}
		</div>
	);
}


