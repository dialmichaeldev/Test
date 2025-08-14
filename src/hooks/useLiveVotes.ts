'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Trend } from '@/lib/types';
import { readAllContestantVotes } from '@/lib/storage';

type UseLiveVotes = {
	data: Record<string, number> | undefined;
	trend: Record<string, Trend> | undefined;
	isFetching: boolean;
};

export function useLiveVotes(): UseLiveVotes {
    const [data, setData] = useState<Record<string, number>>();
    const [prev, setPrev] = useState<Record<string, number>>({});
    const [isFetching, setIsFetching] = useState<boolean>(false);

    useEffect(() => {
        // Initial read
        const first = readAllContestantVotes();
        setData(first);
        setPrev(first);

        function syncFromLocal() {
            setIsFetching(true);
            const next = readAllContestantVotes();
            setData(next);
            setIsFetching(false);
        }
        function onStorage(e: StorageEvent) {
            if (!e.key) return;
            if (e.key.startsWith('agt:voted:')) syncFromLocal();
        }
        function onLocalEvent() {
            syncFromLocal();
        }
        window.addEventListener('storage', onStorage);
        window.addEventListener('agt:votesChanged', onLocalEvent as EventListener);
        return () => {
            window.removeEventListener('storage', onStorage);
            window.removeEventListener('agt:votesChanged', onLocalEvent as EventListener);
        };
    }, []);

    const trend: Record<string, Trend> | undefined = useMemo(() => {
        if (!data) return undefined;
        const t: Record<string, Trend> = {};
        for (const id of Object.keys(data)) {
            const delta = (data[id] ?? 0) - (prev[id] ?? 0);
            t[id] = delta > 0 ? 'up' : delta < 0 ? 'down' : 'steady';
        }
        setPrev(data);
        return t;
    }, [data]);

    return { data, trend, isFetching };
}


