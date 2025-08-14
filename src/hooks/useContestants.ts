'use client';

import { useQuery } from '@tanstack/react-query';
import { apiGet } from '@/lib/api';
import { ContestantSchema } from '@/lib/schema';
import type { Contestant } from '@/lib/schema';

export function useContestants() {
	return useQuery<Contestant[]>({
		queryKey: ['contestants'],
		queryFn: () => apiGet('/api/contestants', ContestantSchema.array()),
		staleTime: 30_000,
		refetchOnWindowFocus: false
	});
}


