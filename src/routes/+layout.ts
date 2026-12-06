export const prerender = true;

import { redirect } from '@sveltejs/kit';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ url }) => {
	// Guard against an infinite loop if this is the root layout
	if (url.pathname !== '/') {
		redirect(307, '/');
	}
};

