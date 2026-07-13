// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import { SITE_URL } from './src/consts.ts';

// https://astro.build/config
export default defineConfig({
	site: SITE_URL,
	trailingSlash: 'never',
	compressHTML: true,
	integrations: [
		sitemap({
			// Draft blog posts are excluded via the content collection filter,
			// so nothing extra needs to be filtered out here yet.
			changefreq: 'weekly',
			priority: 0.7,
		}),
		mdx(),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'viewport',
	},
});
