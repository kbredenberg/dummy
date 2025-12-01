import { createClient } from '$lib/prismicio';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	const client = createClient({ cookies });

	// Fetch all published case studies
	const caseStudies = await client.getAllByType('case_study');

	return {
		caseStudies
	};
};
