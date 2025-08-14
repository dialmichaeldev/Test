'use client';

import { useEffect, useMemo, useState } from 'react';
import { getConfig } from '@/lib/config';
import { getTotalVotes } from '@/lib/storage';

export function useVoteLimits() {
	const { maxTotalVotes } = getConfig();
	const [totalUsed, setTotalUsed] = useState<number>(0);

	useEffect(() => {
		// Initialize from localStorage on mount
		setTotalUsed(getTotalVotes());

		// React to cross-tab updates
		function onStorage(e: StorageEvent) {
			if (e.key === 'agt:totalVotes') {
				setTotalUsed(Number(e.newValue ?? '0'));
			}
		}
		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	}, []);

	const totalLimitReached = totalUsed >= maxTotalVotes;
	const remaining = useMemo(() => Math.max(0, maxTotalVotes - totalUsed), [maxTotalVotes, totalUsed]);

	return {
		totalUsed,
		totalLimitReached,
		remaining
	};
}


