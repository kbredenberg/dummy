import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { mount } from 'svelte';
import BlogCard from './BlogCard.svelte';

/**
 * Feature: marketing-website-enhancement, Property 8: Blog card contains required fields
 * Validates: Requirements 3.2, 4.2
 */

/**
 * Feature: marketing-website-enhancement, Property 9: Blog post navigation links correct
 * Validates: Requirements 3.3, 4.3
 */

// Generator for alphanumeric strings (avoids HTML special characters)
const safeStringArbitrary = (minLength: number, maxLength: number) =>
	fc
		.stringMatching(/^[a-zA-Z0-9 .,!?'-]+$/)
		.filter((s) => s.trim().length >= minLength && s.length <= maxLength);

// Generator for blog post document
const blogPostDocumentArbitrary = fc
	.record({
		id: fc.uuid(),
		uid: fc.stringMatching(/^[a-z0-9-]+$/).filter((s) => s.length >= 1 && s.length <= 50),
		type: fc.constant('blog_post' as const),
		title: safeStringArbitrary(5, 100).map((text) => [
			{ type: 'heading1' as const, text, spans: [] }
		]),
		excerpt: safeStringArbitrary(10, 200),
		author: safeStringArbitrary(3, 50),
		publication_date: fc
			.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') })
			.filter((d) => !isNaN(d.getTime()))
			.map((d) => d.toISOString().split('T')[0]),
		featured_image: fc.record({
			url: fc.webUrl(),
			alt: fc.option(fc.string({ maxLength: 100 }), { nil: null }),
			dimensions: fc.record({
				width: fc.integer({ min: 100, max: 2000 }),
				height: fc.integer({ min: 100, max: 2000 })
			})
		}),
		category: fc.constantFrom('Technology', 'Business', 'Design', 'Marketing', 'Development')
	})
	.map((data) => ({
		id: data.id,
		uid: data.uid,
		type: data.type,
		data: {
			title: data.title,
			excerpt: data.excerpt,
			author: data.author,
			publication_date: data.publication_date,
			featured_image: data.featured_image,
			category: data.category,
			content: []
		}
	}));

describe('BlogCard - Property-Based Tests', () => {
	it('Property 8: Blog card contains required fields', () => {
		fc.assert(
			fc.property(blogPostDocumentArbitrary, (post) => {
				// Create a container element
				const container = document.createElement('div');
				document.body.appendChild(container);

				try {
					// Mount the component
					mount(BlogCard, {
						target: container,
						props: {
							post
						}
					});

					const html = container.innerHTML;

					// Verify title is present
					const titleText = post.data.title[0]?.text || '';
					expect(html).toContain(titleText);

					// Verify excerpt is present
					expect(html).toContain(post.data.excerpt);

					// Verify author is present
					expect(html).toContain(post.data.author);

					// Verify publication date is present (in some format)
					// The date will be formatted, so we check for the year at minimum
					const year = new Date(post.data.publication_date).getFullYear().toString();
					expect(html).toContain(year);
				} finally {
					// Cleanup
					document.body.removeChild(container);
				}
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 9: Blog post navigation links correct', () => {
		fc.assert(
			fc.property(blogPostDocumentArbitrary, (post) => {
				// Create a container element
				const container = document.createElement('div');
				document.body.appendChild(container);

				try {
					// Mount the component
					mount(BlogCard, {
						target: container,
						props: {
							post
						}
					});

					// Find the link element
					const linkElement = container.querySelector('a');
					expect(linkElement).not.toBeNull();

					// Verify the href matches the pattern /blog/{uid}
					const expectedHref = `/blog/${post.uid}`;
					expect(linkElement?.getAttribute('href')).toBe(expectedHref);
				} finally {
					// Cleanup
					document.body.removeChild(container);
				}
			}),
			{ numRuns: 100 }
		);
	});
});
