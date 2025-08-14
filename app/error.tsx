'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function Error({
	error,
	reset
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		// Minimal observability for failures.
		// eslint-disable-next-line no-console
		console.error('Route error:', error);
	}, [error]);

	return (
		<div className="mx-auto max-w-2xl p-6">
			<h1 className="mb-3 text-2xl font-semibold">Something went wrong.</h1>
			<p className="mb-4 text-gray-700">
				We couldn&apos;t load this page. You can retry or return to the home page.
			</p>
			<div className="flex gap-3">
				<button
					onClick={() => reset()}
					className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
				>
					Retry
				</button>
				<Link
					href="/"
					className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-50"
					prefetch={false}
				>
					Back to Home
				</Link>
			</div>
			{process.env.NODE_ENV !== 'production' && (
				<pre className="mt-6 overflow-x-auto rounded bg-gray-100 p-4 text-sm text-gray-800">
					{error.message}
					{error.digest ? `\ndigest: ${error.digest}` : ''}
				</pre>
			)}
		</div>
	);
}


