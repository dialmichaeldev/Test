import './globals.css';
import { ReactNode } from 'react';
import { Providers } from '@/components/Providers';

export const metadata = {
	title: 'AGT Live Voting',
	description: 'Simulated live voting app with real-time trends and resilient UX.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<body className="min-h-screen antialiased">
				<Providers>
					<div aria-live="polite" aria-atomic="true" className="sr-only" id="live-region" />
					{children}
				</Providers>
			</body>
		</html>
	);
}


