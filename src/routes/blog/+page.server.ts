import { createClient } from '$lib/prismicio';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
	const client = createClient({ cookies });

	// Fetch all published blog posts ordered by publication_date descending
	const blogPosts = await client.getAllByType('blog_post', {
		orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }]
	});

	return {
		blogPosts
	};
};
