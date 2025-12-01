import { createClient } from '$lib/prismicio';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, cookies }) => {
	const client = createClient({ cookies });

	try {
		// Fetch the blog post by UID
		const blogPost = await client.getByUID('blog_post', params.uid);

		return {
			blogPost
		};
	} catch (err) {
		// If the post doesn't exist or is unpublished, return 404
		throw error(404, 'Blog post not found');
	}
};
