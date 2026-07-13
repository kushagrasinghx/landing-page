// Central site metadata. Update SITE_URL once the production domain is confirmed —
// it feeds astro.config.mjs's `site`, canonical URLs, sitemap, and OG/Twitter tags.
export const SITE_URL = 'https://hiringforms.com';

export const SITE = {
	name: 'Hiring Forms',
	title: 'Hiring Forms — Build and Share Job Application Forms',
	description:
		'Hiring Forms lets teams create, publish, and share job application forms in minutes.',
	url: SITE_URL,
	defaultOgImage: '/og-default.png',
	locale: 'en_US',
	twitterHandle: '@hiringforms',
} as const;
