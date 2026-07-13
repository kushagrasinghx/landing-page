import type { APIRoute } from 'astro';
import { SITE_URL } from '../consts';

export const GET: APIRoute = ({ site }) => {
	const sitemapUrl = new URL('sitemap-index.xml', site ?? SITE_URL).toString();
	const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
	return new Response(body, {
		headers: { 'Content-Type': 'text/plain' },
	});
};
