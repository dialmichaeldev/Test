'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { getConfig } from '@/lib/config';
import { getLastVoteTimestamp, getVotesForContestant, incrementTotalVotes, incrementVotesForContestant, setLastVoteTimestamp } from '@/lib/storage';
import { useVoteLimits } from './useVoteLimits';

type UseVotingReturn = {
	vote: () => Promise<void>;
	disabled: boolean;
	reason: string | null;
	submitting: boolean;
	error: string | null;
	clearError: () => void;
};

export function useVoting(contestantId: string): UseVotingReturn {
    const cfg = getConfig();
	const { totalLimitReached } = useVoteLimits();
	const [error, setError] = useState<string | null>(null);

    const votesForThisContestant = getVotesForContestant(contestantId);
    const [cooldownRemainingMs, setCooldownRemainingMs] = useState<number>(0);

    // Initialize and continuously tick down cooldown
    useEffect(() => {
        function computeRemaining(): number {
            const lastTs = getLastVoteTimestamp(contestantId);
            const remaining = Math.max(0, lastTs + cfg.voteCooldownMs - Date.now());
            return remaining;
        }

        setCooldownRemainingMs(computeRemaining());

        const intervalId = window.setInterval(() => {
            setCooldownRemainingMs(computeRemaining());
        }, 200);

        // Listen for cross-tab updates (will also be picked up by the interval)
        function onStorage(e: StorageEvent) {
            if (e.key === 'agt:lastVoteTs:' + contestantId) {
                setCooldownRemainingMs(computeRemaining());
            }
        }
        window.addEventListener('storage', onStorage);

        return () => {
            window.removeEventListener('storage', onStorage);
            window.clearInterval(intervalId);
        };
    }, [contestantId, cfg.voteCooldownMs]);

    const disabledReason = useMemo(() => {
		if (!cfg.votingOpen) return 'Voting is closed';
        if (votesForThisContestant >= cfg.maxVotesPerContestant)
            return `You reached the per-contestant limit (${cfg.maxVotesPerContestant})`;
		if (totalLimitReached) return 'You reached the total vote limit';
        if (cooldownRemainingMs > 0) return `Please wait ${Math.ceil(cooldownRemainingMs / 1000)}s before voting again`;
		return null;
    }, [cfg.votingOpen, votesForThisContestant, cfg.maxVotesPerContestant, totalLimitReached, cooldownRemainingMs]);

	const mutation = useMutation({
        mutationFn: async () => {
            // Local-only mutation: simulate a short async delay for UX consistency
            await new Promise((resolve) => setTimeout(resolve, 150));
        },
        onSuccess: () => {
            incrementVotesForContestant(contestantId);
			incrementTotalVotes();
			setLastVoteTimestamp(contestantId, Date.now());
			// Start cooldown locally
			// set to full configured cooldown; ticking effect will count it down
			// and storage listener will sync across tabs
			// Use setTimeout tick by reusing effect state
			// eslint-disable-next-line @typescript-eslint/no-unused-expressions
			setCooldownRemainingMs(cfg.voteCooldownMs);
			announce('Vote submitted. Thanks!');
		},
        onError: (e: unknown) => {
            const message = e instanceof Error ? e.message : 'Something went wrong.';
            setError(message);
            announce('Vote failed. ' + message);
            // eslint-disable-next-line no-console
            console.error('Vote error:', e);
        }
	});

	const vote = useCallback(async () => {
		setError(null);
		return mutation.mutateAsync();
	}, [mutation]);

    const disabled = !!disabledReason || mutation.isPending;

	return {
		vote,
		disabled,
        reason: disabledReason,
		submitting: mutation.isPending,
		error,
		clearError: () => setError(null)
	};
}

function announce(message: string) {
	if (typeof document === 'undefined') return;
	const region = document.getElementById('live-region');
	if (!region) return;
	region.textContent = message;
}


