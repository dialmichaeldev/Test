import { z } from 'zod';

export class ApiError extends Error {
	status: number;
	constructor(message: string, status: number) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
	}
}

export async function apiGet<T>(url: string, schema: z.ZodType<T>): Promise<T> {
	const res = await fetch(url, { cache: 'no-store' });
	if (!res.ok) {
		throw new ApiError(`GET ${url} failed: ${res.status}`, res.status);
	}
	const data = await res.json();
	return schema.parse(data);
}

export async function apiPost<TBody extends object, TResp = unknown>(
	url: string,
	body: TBody,
	respSchema?: z.ZodType<TResp>
): Promise<TResp extends unknown ? unknown : TResp> {
	const res = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});
	if (!res.ok) {
		const message = await safeMessage(res);
		throw new ApiError(message ?? `POST ${url} failed: ${res.status}`, res.status);
	}
	if (!respSchema) {
		return (await res.json()) as TResp extends unknown ? unknown : TResp;
	}
	const data = await res.json();
	return respSchema.parse(data) as TResp extends unknown ? unknown : TResp;
}

async function safeMessage(res: Response): Promise<string | null> {
	try {
		const data = (await res.json()) as { message?: string };
		return data.message ?? null;
	} catch {
		return null;
	}
}


