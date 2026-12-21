import * as Sentry from '@sentry/sveltekit';

Sentry.init({
	dsn: 'https://36a2be2fdf3453636dd3f8a5c2a24f79@o4508926976589824.ingest.us.sentry.io/4508926979014656',
	tracesSampleRate: 1.0
});

export const handleError = Sentry.handleErrorWithSentry();
