import { NextResponse } from 'next/server';
import { z } from 'zod';
import { ContestantSchema } from '@/lib/schema';
import contestantsData from '../../../data/contestants.json';

const ContestantsArray = z.array(ContestantSchema);

export async function GET() {
	try {
		const contestants = ContestantsArray.parse(contestantsData);
		return NextResponse.json(contestants, { status: 200 });
	} catch (err) {
		// eslint-disable-next-line no-console
		console.error('GET /api/contestants error:', err);
		return NextResponse.json({ message: 'Failed to load contestants.' }, { status: 500 });
	}
}


