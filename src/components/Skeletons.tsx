export function GridSkeleton() {
	return (
		<div className="mx-auto max-w-7xl p-4 md:p-6">
			<div className="mb-4 h-6 w-48 animate-pulseSlow rounded bg-gray-200" />
			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{Array.from({ length: 6 }).map((_, i) => (
					<div
						// eslint-disable-next-line react/no-array-index-key
						key={i}
						className="h-40 animate-pulseSlow rounded-lg border bg-gray-50 p-4"
					>
						<div className="flex items-start gap-3">
							<div className="h-20 w-20 rounded bg-gray-200" />
							<div className="flex-1 space-y-2">
								<div className="h-5 w-2/3 rounded bg-gray-200" />
								<div className="h-3 w-5/6 rounded bg-gray-200" />
							</div>
						</div>
						<div className="mt-4 flex items-center justify-between">
							<div className="h-5 w-16 rounded bg-gray-200" />
							<div className="h-9 w-20 rounded bg-gray-300" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}


