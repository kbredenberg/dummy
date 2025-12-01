import { createClient } from '$lib/prismicio';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, cookies }) => {
	const client = createClient({ cookies });

	try {
		// Fetch the case study by UID
		const caseStudy = await client.getByUID('case_study', params.uid);

		return {
			caseStudy
		};
	} catch (err) {
		// If the case study doesn't exist or is unpublished, return 404
		throw error(404, 'Case study not found');
	}
};
