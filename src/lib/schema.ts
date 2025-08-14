import { z } from 'zod';

export const ContestantSchema = z.object({
	id: z.string().min(1),
	name: z.string().min(1),
	bio: z.string().min(1),
	photoUrl: z.string().url()
});

export const VotePayloadSchema = z.object({
	contestantId: z.string().min(1)
});

export const VotesResponseSchema = z.object({
	votes: z.record(z.string(), z.number().int().nonnegative()),
	trend: z
		.record(z.string(), z.enum(['up', 'steady', 'down']))
		.optional()
});

export type Contestant = z.infer<typeof ContestantSchema>;
export type VotePayload = z.infer<typeof VotePayloadSchema>;
export type VotesResponse = z.infer<typeof VotesResponseSchema>;


