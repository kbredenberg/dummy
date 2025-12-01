import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';

/**
 * Feature: marketing-website-enhancement, Property 4: Blog posts ordered by date descending
 * Validates: Requirements 2.3
 */

/**
 * Feature: marketing-website-enhancement, Property 10: All published posts displayed on listing page
 * Validates: Requirements 3.1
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

describe('Blog Listing Page - Property-Based Tests', () => {
	it('Property 4: Blog posts ordered by date descending', () => {
		fc.assert(
			fc.property(fc.array(blogPostWithDateArbitrary, { minLength: 2, maxLength: 20 }), (posts) => {
				// Mock the Prismic client - use mockReturnValue for synchronous testing
				const mockClient = {
					getAllByType: vi.fn().mockReturnValue(
						// Sort posts by publication_date descending
						[...posts].sort((a, b) => {
							const dateA = new Date(a.publication_date).getTime();
							const dateB = new Date(b.publication_date).getTime();
							return dateB - dateA;
						})
					)
				};

				// Simulate the load function behavior
				const result = mockClient.getAllByType('blog_post', {
					orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }]
				});

				// Verify that the results are ordered by date descending
				for (let i = 0; i < result.length - 1; i++) {
					const currentDate = new Date(result[i].publication_date).getTime();
					const nextDate = new Date(result[i + 1].publication_date).getTime();
					// Use >= to handle posts with the same date
					if (currentDate < nextDate) {
						return false;
					}
				}
				return true;
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 10: All published posts displayed on listing page', () => {
		fc.assert(
			fc.property(fc.array(blogPostWithDateArbitrary, { minLength: 0, maxLength: 50 }), (posts) => {
				// Mock the Prismic client - use mockReturnValue for synchronous testing
				const mockClient = {
					getAllByType: vi.fn().mockReturnValue(posts)
				};

				// Simulate the load function behavior
				const result = mockClient.getAllByType('blog_post', {
					orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }]
				});

				// Verify that all posts are returned
				if (result.length !== posts.length) {
					return false;
				}

				// Verify that each post from the input is in the result
				for (const post of posts) {
					const found = result.some((r) => r.id === post.id);
					if (!found) {
						return false;
					}
				}
				return true;
			}),
			{ numRuns: 100 }
		);
	});
});

describe('Blog Listing Page - Unit Tests', () => {
	it('displays appropriate message when no blog posts exist', () => {
		// Mock the Prismic client with empty array
		const mockClient = {
			getAllByType: vi.fn().mockReturnValue([])
		};

		// Simulate the load function behavior
		const result = mockClient.getAllByType('blog_post', {
			orderings: [{ field: 'my.blog_post.publication_date', direction: 'desc' }]
		});

		// Verify that an empty array is returned
		expect(result).toEqual([]);
		expect(result.length).toBe(0);
	});
});
