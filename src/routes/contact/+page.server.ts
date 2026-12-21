import { fail } from '@sveltejs/kit';
import nodemailer from 'nodemailer';
import { GOOGLE_EMAIL, GOOGLE_EMAIL_PASSWORD } from '$app/env/private';
import type { Actions } from './$types';

const recipient = 'mike@bigbearded.dev';

/** FormData values can be `File`; only strings are accepted here. */
function text(data: FormData, key: string) {
	const value = data.get(key);
	return typeof value === 'string' ? value.trim() : '';
}

function escapeHtml(value: string) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();

		const values = {
			name: text(data, 'name'),
			email: text(data, 'email'),
			phone: text(data, 'phone'),
			message: text(data, 'message')
		};
		const { name, email, phone, message } = values;

		// Honeypot: real people leave this hidden field empty.
		if (text(data, 'website')) return { success: true };

		const errors: Record<string, string> = {};
		if (!name) errors.name = 'Please tell us your name.';
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'That email address looks off.';
		if (!message) errors.message = 'Please add a message.';
		if (Object.keys(errors).length > 0) return fail(400, { errors, values });

		try {
			const transporter = nodemailer.createTransport({
				service: 'gmail',
				auth: { user: GOOGLE_EMAIL, pass: GOOGLE_EMAIL_PASSWORD }
			});

			await transporter.sendMail({
				from: GOOGLE_EMAIL,
				to: recipient,
				subject: `New Contact Form Submission from ${name}`,
				text: [
					`Name: ${name}`,
					`Email: ${email}`,
					`Phone: ${phone || 'Not provided'}`,
					'',
					'Message:',
					message
				].join('\n'),
				html: `
					<h2>New Contact Form Submission</h2>
					<p><strong>Name:</strong> ${escapeHtml(name)}</p>
					<p><strong>Email:</strong> ${escapeHtml(email)}</p>
					<p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
					<h3>Message:</h3>
					<p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
				`
			});

			return { success: true };
		} catch (error) {
			console.error('Email error:', error);
			return fail(500, {
				values,
				formError: 'Sorry, there was an error sending your message. Please try again later.'
			});
		}
	}
} satisfies Actions;
