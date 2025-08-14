import type { Trend } from '@/lib/types';

export function TrendTicker({ count, trend }: { count: number; trend: Trend }) {
	return (
		<div className="flex items-center gap-2 text-sm text-gray-700">
			<span className="rounded-md bg-gray-100 px-2 py-0.5 font-mono shadow-inner">{count}</span>
			<span
				aria-label={`trend ${trend}`}
				className={
					trend === 'up'
						? 'text-green-600'
						: trend === 'down'
						? 'text-red-600'
						: 'text-gray-500'
				}
			>
				{trend === 'up' ? '▲' : trend === 'down' ? '▼' : '∙'}
			</span>
		</div>
	);
}


