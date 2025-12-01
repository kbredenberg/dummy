import { asText } from '@prismicio/client';

import { createClient } from '$lib/prismicio';
import type { EntryGenerator, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, cookies }) => {
	const client = createClient({ fetch, cookies });
	const page = await client.getByUID('page', 'home');

	// Fetch 4 most recent blog posts for homepage
	const blogPosts = await client.getAllByType('blog_post', {
		orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }],
		limit: 4
	});

	// Fetch all published testimonials
	const testimonials = await client.getAllByType('testimonial');

	return {
		page,
		blogPosts,
		testimonials,
		title: asText(page.data.title),
		meta_description: page.data.meta_description,
		meta_title: page.data.meta_title,
		meta_image: page.data.meta_image.url
	};
};

export const entries: EntryGenerator = () => {
	return [{}];
};
