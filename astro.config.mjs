// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://poojamangra.com',
	build: {
		// Build pages as about.html rather than about/index.html
		format: 'file',
	},
});
