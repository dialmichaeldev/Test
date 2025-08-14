'use client';

import { Component, ReactNode } from 'react';

type State = {
	hasError: boolean;
	key: number;
	errorMessage: string | null;
};

export class ClientErrorBoundary extends Component<{ children: ReactNode }, State> {
	override state: State = { hasError: false, key: 0, errorMessage: null };

	static getDerivedStateFromError(error: Error): Partial<State> {
		return { hasError: true, errorMessage: error.message };
	}

	override componentDidCatch(error: Error, errorInfo: unknown) {
		// eslint-disable-next-line no-console
		console.error('Client error boundary caught:', error, errorInfo);
	}

	private handleRetry = () => {
		this.setState((s) => ({ hasError: false, key: s.key + 1, errorMessage: null }));
	};

	override render() {
		if (this.state.hasError) {
			return (
				<div role="alert" className="mx-auto mt-6 max-w-md rounded border border-red-200 bg-red-50 p-4">
					<p className="mb-3 font-medium text-red-800">Something went wrong.</p>
					{this.state.errorMessage && (
						<p className="mb-3 text-sm text-red-700">{this.state.errorMessage}</p>
					)}
					<button
						onClick={this.handleRetry}
						className="rounded bg-red-700 px-3 py-2 text-white hover:bg-red-800"
					>
						Retry
					</button>
				</div>
			);
		}

		return <div key={this.state.key}>{this.props.children}</div>;
	}
}


