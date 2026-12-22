export const site = {
	name: 'MSD Web Pros',
	owner: 'Mike Daugherty',
	url: 'https://msdweb.pro',
	email: 'mike@bigbearded.dev',
	tagline: 'Fast, custom-built websites for people who need one that actually works.',
	description:
		'Custom web design and development in Denver for small businesses, churches and nonprofits. Fast, accessible websites built from scratch.',
	location: 'Denver, Colorado',
	since: 2012,
	/**
	 * Longest unbroken client relationship (Westwoods Community Church),
	 * shown in the hero. Stated as a floor rather than an exact figure.
	 */
	longestClient: '10+ years',
	parent: { name: 'Big Bearded Dev, LLC', url: 'https://bigbearded.dev' }
} as const;

/** Years shipping front-end work, derived so it never goes stale. */
export const yearsExperience = new Date().getFullYear() - site.since;
