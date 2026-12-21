import { defineEnvVars } from '@sveltejs/kit/env';

/**
 * Gmail account the contact form sends through.
 *
 * Both are optional so the site builds without them; sending then fails with
 * an error message on the form. See .env.example.
 */
export const variables = defineEnvVars({
	GOOGLE_EMAIL: {
		description: 'Gmail address the contact form sends from.',
		schema: (value) => value
	},
	GOOGLE_EMAIL_PASSWORD: {
		description: 'App password for that Gmail account.',
		schema: (value) => value
	}
});
