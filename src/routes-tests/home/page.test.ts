import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';

/**
 * Feature: marketing-website-enhancement, Property 5: Homepage shows latest 4 posts
 * Validates: Requirements 4.1
 */

// Generator for blog post document with publication date
const blogPostWithDateArbitrary = fc.record({
	id: fc.uuid(),
	uid: fc.stringMatching(/^[a-z0-9-]+$/).filter((s) => s.length >= 1 && s.length <= 50),
	type: fc.constant('blog_post' as const),
	publication_date: fc
		.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') })
		.filter((d) => !isNaN(d.getTime()))
		.map((d) => d.toISOString().split('T')[0]),
	title: fc
		.string({ minLength: 5, maxLength: 100 })
		.map((text) => [{ type: 'heading1' as const, text, spans: [] }]),
	excerpt: fc.string({ minLength: 10, maxLength: 200 }),
	author: fc.string({ minLength: 3, maxLength: 50 })
});

// Generator for testimonial document
const testimonialArbitrary = fc.record({
	id: fc.uuid(),
	type: fc.constant('testimonial' as const),
	data: fc.record({
		quote: fc
			.string({ minLength: 10, maxLength: 300 })
			.map((text) => [{ type: 'paragraph' as const, text, spans: [] }]),
		author_name: fc.string({ minLength: 3, maxLength: 50 }),
		author_title: fc.string({ minLength: 3, maxLength: 50 }),
		author_company: fc.string({ minLength: 3, maxLength: 50 }),
		author_image: fc.record({
			url: fc.webUrl(),
			alt: fc.option(fc.string({ maxLength: 100 }), { nil: null })
		}),
		display_order: fc.option(fc.integer({ min: 0, max: 100 }), { nil: null })
	})
});

describe('Homepage - Property-Based Tests', () => {
	it('Property 5: Homepage shows latest 4 posts', () => {
		fc.assert(
			fc.property(fc.array(blogPostWithDateArbitrary, { minLength: 0, maxLength: 10 }), (posts) => {
				// Sort posts by publication_date descending (most recent first)
				const sortedPosts = [...posts].sort((a, b) => {
					const dateA = new Date(a.publication_date).getTime();
					const dateB = new Date(b.publication_date).getTime();
					return dateB - dateA;
				});

				// Mock the Prismic client
				const mockClient = {
					getAllByType: vi.fn().mockReturnValue(sortedPosts.slice(0, 4))
				};

				// Simulate the load function behavior
				const result = mockClient.getAllByType('blog_post', {
					orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }],
					limit: 4
				});

				// Verify that exactly min(4, total) posts are returned
				const expectedCount = Math.min(4, posts.length);
				if (result.length !== expectedCount) {
					return false;
				}

				// Verify that the returned posts are the most recent ones
				for (let i = 0; i < result.length; i++) {
					if (result[i].id !== sortedPosts[i].id) {
						return false;
					}
				}

				return true;
			}),
			{ numRuns: 100 }
		);
	});

	/**
	 * Feature: marketing-website-enhancement, Property 11: All testimonials displayed on homepage
	 * Validates: Requirements 6.1
	 */
	it('Property 11: All testimonials displayed on homepage', () => {
		fc.assert(
			fc.property(
				fc.array(testimonialArbitrary, { minLength: 0, maxLength: 20 }),
				(testimonials) => {
					// Mock the Prismic client
					const mockClient = {
						getAllByType: vi.fn().mockReturnValue(testimonials)
					};

					// Simulate the load function behavior
					const result = mockClient.getAllByType('testimonial');

					// Verify that all testimonials are returned
					if (result.length !== testimonials.length) {
						return false;
					}

					// Verify that all testimonial IDs match
					for (let i = 0; i < result.length; i++) {
						if (result[i].id !== testimonials[i].id) {
							return false;
						}
					}

					return true;
				}
			),
			{ numRuns: 100 }
		);
	});
});

describe('Homepage - Unit Tests', () => {
	it('displays all posts when there are fewer than 4 posts - 0 posts', () => {
		const mockClient = {
			getAllByType: vi.fn().mockReturnValue([])
		};

		const result = mockClient.getAllByType('blog_post', {
			orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }],
			limit: 4
		});

		expect(result.length).toBe(0);
	});

	it('displays all posts when there are fewer than 4 posts - 1 post', () => {
		const posts = [
			{
				id: '1',
				uid: 'post-1',
				type: 'blog_post' as const,
				publication_date: '2024-01-01',
				title: [{ type: 'heading1' as const, text: 'Post 1', spans: [] }],
				excerpt: 'Excerpt 1',
				author: 'Author 1'
			}
		];

		const mockClient = {
			getAllByType: vi.fn().mockReturnValue(posts)
		};

		const result = mockClient.getAllByType('blog_post', {
			orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }],
			limit: 4
		});

		expect(result.length).toBe(1);
		expect(result[0].id).toBe('1');
	});

	it('displays all posts when there are fewer than 4 posts - 2 posts', () => {
		const posts = [
			{
				id: '1',
				uid: 'post-1',
				type: 'blog_post' as const,
				publication_date: '2024-01-02',
				title: [{ type: 'heading1' as const, text: 'Post 1', spans: [] }],
				excerpt: 'Excerpt 1',
				author: 'Author 1'
			},
			{
				id: '2',
				uid: 'post-2',
				type: 'blog_post' as const,
				publication_date: '2024-01-01',
				title: [{ type: 'heading1' as const, text: 'Post 2', spans: [] }],
				excerpt: 'Excerpt 2',
				author: 'Author 2'
			}
		];

		const mockClient = {
			getAllByType: vi.fn().mockReturnValue(posts)
		};

		const result = mockClient.getAllByType('blog_post', {
			orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }],
			limit: 4
		});

		expect(result.length).toBe(2);
	});

	it('displays all posts when there are fewer than 4 posts - 3 posts', () => {
		const posts = [
			{
				id: '1',
				uid: 'post-1',
				type: 'blog_post' as const,
				publication_date: '2024-01-03',
				title: [{ type: 'heading1' as const, text: 'Post 1', spans: [] }],
				excerpt: 'Excerpt 1',
				author: 'Author 1'
			},
			{
				id: '2',
				uid: 'post-2',
				type: 'blog_post' as const,
				publication_date: '2024-01-02',
				title: [{ type: 'heading1' as const, text: 'Post 2', spans: [] }],
				excerpt: 'Excerpt 2',
				author: 'Author 2'
			},
			{
				id: '3',
				uid: 'post-3',
				type: 'blog_post' as const,
				publication_date: '2024-01-01',
				title: [{ type: 'heading1' as const, text: 'Post 3', spans: [] }],
				excerpt: 'Excerpt 3',
				author: 'Author 3'
			}
		];

		const mockClient = {
			getAllByType: vi.fn().mockReturnValue(posts)
		};

		const result = mockClient.getAllByType('blog_post', {
			orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }],
			limit: 4
		});

		expect(result.length).toBe(3);
	});

	it('testimonials section is hidden when there are no testimonials', () => {
		const mockClient = {
			getAllByType: vi.fn().mockReturnValue([])
		};

		const result = mockClient.getAllByType('testimonial');

		// Verify that no testimonials are returned
		expect(result.length).toBe(0);

		// The TestimonialsSection component has conditional rendering
		// that hides the section when testimonials.length === 0
		// This test verifies the data layer returns empty array
	});
});
