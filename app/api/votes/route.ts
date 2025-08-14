import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { VotesResponseSchema, VotePayloadSchema } from '@/lib/schema';
import { getStore } from '@/server/store';
import { getConfig } from '@/lib/config';

const FailParam = z
	.object({
		fail: z
			.string()
			.optional()
			.transform((v) => (v ? Number(v) : undefined))
			.refine((v) => v === undefined || (v >= 0 && v <= 1), 'fail must be between 0 and 1')
	})
	.strict();

function maybeChaosFail(req: NextRequest): void {
	try {
		const parsed = FailParam.parse(Object.fromEntries(req.nextUrl.searchParams.entries()));
		if (parsed.fail !== undefined) {
			if (Math.random() < parsed.fail) {
				throw new Error('Chaos mode simulated failure');
			}
		}
	} catch (e) {
		// Parse error or chaos throw becomes 500.
		throw e;
	}
}

export async function GET(req: NextRequest) {
	try {
		maybeChaosFail(req);
		const store = await getStore();
		const snapshot = store.getCountsWithTrend();
		const payload = VotesResponseSchema.parse(snapshot);
		return NextResponse.json(payload, { status: 200 });
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error('GET /api/votes error:', err);
		return NextResponse.json({ message: 'Failed to load votes.' }, { status: 500 });
	}
}

export async function POST(req: NextRequest) {
	try {
		const cfg = getConfig();
		if (!cfg.votingOpen) {
			return NextResponse.json({ message: 'Voting is currently closed.' }, { status: 403 });
		}

		const bodyJson = await req.json();
		const body = VotePayloadSchema.parse(bodyJson);

		const store = await getStore();

		// Cookie-based dedupe simulation
		const cookies = req.cookies;
		let clientId = cookies.get('agt_client')?.value;
		if (!clientId) {
			clientId = crypto.randomUUID();
		}

		// Attempt to record the vote
		const ok = store.tryVote(body.contestantId, clientId);
		if (!ok) {
			return NextResponse.json(
				{ message: 'Duplicate vote rejected for this contestant.' },
				{ status: 409 }
			);
		}

		// Set cookie if not present
		const res = NextResponse.json({ ok: true }, { status: 200 });
		if (!cookies.get('agt_client')) {
			res.cookies.set('agt_client', clientId, {
				httpOnly: false,
				secure: process.env.NODE_ENV === 'production',
				path: '/',
				maxAge: 60 * 60 * 24 * 365
			});
		}
		return res;
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error('POST /api/votes error:', err);
		if (err instanceof z.ZodError) {
			return NextResponse.json({ message: 'Invalid payload.' }, { status: 400 });
		}
		return NextResponse.json({ message: 'Vote failed.' }, { status: 500 });
	}
}


