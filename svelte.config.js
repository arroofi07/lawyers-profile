import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			// Disable ISR as it requires symlinks which Windows doesn't handle well in this Vite build stage
		})
	}
};

export default config;
