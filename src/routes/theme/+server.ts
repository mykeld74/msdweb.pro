import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/** Stores the visitor's light/dark choice as a long-lived cookie. */
export const POST: RequestHandler = async ({ request, cookies }) => {
	const theme = await request.text();
	if (theme !== 'light' && theme !== 'dark') error(400, 'Unknown theme');

	cookies.set('theme', theme, {
		path: '/',
		maxAge: 60 * 60 * 24 * 365,
		sameSite: 'lax',
		httpOnly: false // the inline script in app.html reads it
	});

	return new Response(null, { status: 204 });
};
