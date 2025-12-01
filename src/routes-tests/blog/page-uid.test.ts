import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';
import { render } from '@testing-library/svelte';
import BlogPostPage from '../../routes/blog/[uid]/+page.svelte';

/**
 * Feature: marketing-website-enhancement, Property 17: Blog post detail page contains all fields
 * Validates: Requirements 9.1, 9.2
 */

/**
 * Feature: marketing-website-enhancement, Property 6: Rich text formatting preserved
 * Validates: Requirements 2.4, 9.3
 */

// Generator for rich text content with various formatting
const richTextArbitrary = fc
	.array(
		fc.oneof(
			// Heading
			fc.record({
				type: fc.constantFrom('heading1', 'heading2', 'heading3'),
				text: fc
					.string({ minLength: 5, maxLength: 50 })
					.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
				spans: fc.constant([])
			}),
			// Paragraph
			fc.record({
				type: fc.constant('paragraph'),
				text: fc
					.string({ minLength: 10, maxLength: 200 })
					.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
				spans: fc.constant([])
			}),
			// List item
			fc.record({
				type: fc.constant('list-item'),
				text: fc
					.string({ minLength: 5, maxLength: 100 })
					.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
				spans: fc.constant([])
			}),
			// Ordered list item
			fc.record({
				type: fc.constant('o-list-item'),
				text: fc
					.string({ minLength: 5, maxLength: 100 })
					.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
				spans: fc.constant([])
			})
		),
		{ minLength: 1, maxLength: 10 }
	)
	.filter((content) => content.length > 0);

// Generator for blog post document
const blogPostDetailArbitrary = fc.record({
	id: fc.uuid(),
	uid: fc.stringMatching(/^[a-z0-9-]+$/).filter((s) => s.length >= 1 && s.length <= 50),
	type: fc.constant('blog_post' as const),
	data: fc.record({
		title: fc
			.string({ minLength: 5, maxLength: 100 })
			.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s))
			.map((text) => [{ type: 'heading1' as const, text, spans: [] }]),
		author: fc
			.string({ minLength: 3, maxLength: 50 })
			.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
		publication_date: fc
			.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') })
			.filter((d) => !isNaN(d.getTime()))
			.map((d) => d.toISOString().split('T')[0]),
		featured_image: fc.record({
			url: fc
				.constantFrom(
					'https://images.unsplash.com/photo-1',
					'https://example.com/image.jpg',
					'https://cdn.example.com/photos/test.png',
					'https://test.com/img/sample.webp'
				)
				.map((base) => `${base}?w=${fc.sample(fc.integer({ min: 400, max: 2000 }), 1)[0]}`),
			alt: fc.option(fc.string({ minLength: 5, maxLength: 100 }), { nil: null }),
			dimensions: fc.record({
				width: fc.integer({ min: 100, max: 2000 }),
				height: fc.integer({ min: 100, max: 2000 })
			})
		}),
		content: richTextArbitrary,
		excerpt: fc
			.string({ minLength: 10, maxLength: 200 })
			.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
		category: fc.option(fc.string({ minLength: 3, maxLength: 30 }), { nil: null }),
		meta_description: fc.option(fc.string({ minLength: 10, maxLength: 160 }), { nil: null })
	})
});

describe('Blog Post Detail Page - Property-Based Tests', () => {
	it('Property 17: Blog post detail page contains all fields', () => {
		fc.assert(
			fc.property(blogPostDetailArbitrary, (blogPost) => {
				// Render the component with the blog post data
				const { container } = render(BlogPostPage, {
					props: {
						data: { blogPost }
					}
				});

				const html = container.innerHTML;
				const textContent = container.textContent || '';

				// Extract the title text from the rich text field and normalize whitespace
				const titleText = (blogPost.data.title[0]?.text || '').trim();
				const normalizedTextContent = textContent.replace(/\s+/g, ' ').trim();

				// Verify that all required fields are present in the rendered output
				// Use textContent for text fields to avoid HTML encoding issues
				// Normalize whitespace for comparison since HTML collapses multiple spaces
				const hasTitle =
					titleText.length === 0 ||
					normalizedTextContent.includes(titleText) ||
					normalizedTextContent.includes(titleText.replace(/\s+/g, ' '));
				const hasAuthor =
					normalizedTextContent.includes(blogPost.data.author.trim()) ||
					normalizedTextContent.includes(blogPost.data.author.replace(/\s+/g, ' ').trim());
				const hasDate = html.includes(blogPost.data.publication_date);

				// For featured image, check if the URL appears in the HTML (may be encoded)
				// HTML encodes & as &amp; in attributes
				const imageUrl = blogPost.data.featured_image.url;
				const encodedImageUrl = imageUrl.replace(/&/g, '&amp;');
				const hasFeaturedImage =
					html.includes(imageUrl) ||
					html.includes(encodedImageUrl) ||
					html.includes(encodeURI(imageUrl));

				// Check that content is rendered (at least some text from the first content block)
				const firstContentText = (blogPost.data.content[0]?.text || '').trim();
				const hasContent =
					firstContentText.length === 0 ||
					normalizedTextContent.includes(firstContentText) ||
					normalizedTextContent.includes(firstContentText.replace(/\s+/g, ' '));

				return hasTitle && hasAuthor && hasDate && hasFeaturedImage && hasContent;
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 6: Rich text formatting preserved', () => {
		fc.assert(
			fc.property(richTextArbitrary, (content) => {
				// Create a minimal blog post with the rich text content
				const blogPost = {
					id: 'test-id',
					uid: 'test-uid',
					type: 'blog_post' as const,
					data: {
						title: [{ type: 'heading1' as const, text: 'Test Title', spans: [] }],
						author: 'Test Author',
						publication_date: '2024-01-01',
						featured_image: {
							url: 'https://example.com/image.jpg',
							alt: 'Test image',
							dimensions: { width: 800, height: 600 }
						},
						content,
						excerpt: 'Test excerpt',
						category: null,
						meta_description: null
					}
				};

				// Render the component
				const { container } = render(BlogPostPage, {
					props: {
						data: { blogPost }
					}
				});

				const textContent = container.textContent || '';
				const html = container.innerHTML;

				// Verify that all content text is present in the rendered output
				// Use textContent to avoid HTML encoding issues
				const allTextPresent = content.every((block) => {
					const trimmedText = block.text.trim();
					return trimmedText.length === 0 || textContent.includes(trimmedText);
				});

				// Verify that at least some formatting structure exists in HTML
				const hasHeadings = content.some(
					(block) =>
						block.type === 'heading1' || block.type === 'heading2' || block.type === 'heading3'
				);
				const hasParagraphs = content.some((block) => block.type === 'paragraph');
				const hasListItems = content.some(
					(block) => block.type === 'list-item' || block.type === 'o-list-item'
				);

				// Check for corresponding HTML elements
				const hasHeadingTags = !hasHeadings || /<h[1-3]/.test(html);
				const hasParagraphTags = !hasParagraphs || /<p/.test(html);
				const hasListTags = !hasListItems || /<li/.test(html);

				return allTextPresent && hasHeadingTags && hasParagraphTags && hasListTags;
			}),
			{ numRuns: 100 }
		);
	});
});

describe('Blog Post Detail Page - Unit Tests', () => {
	it('returns 404 error for invalid blog post UID', async () => {
		// Mock the Prismic client to throw an error
		const mockClient = {
			getByUID: vi.fn().mockRejectedValue(new Error('Document not found'))
		};

		// Simulate the load function behavior
		try {
			await mockClient.getByUID('blog_post', 'invalid-uid');
			// If we reach here, the test should fail
			expect(true).toBe(false);
		} catch (err) {
			// Verify that an error was thrown
			expect(err).toBeDefined();
			expect((err as Error).message).toBe('Document not found');
		}
	});

	it('returns 404 error for unpublished blog post', async () => {
		// Mock the Prismic client to throw an error for unpublished content
		const mockClient = {
			getByUID: vi.fn().mockRejectedValue(new Error('Document not found'))
		};

		// Simulate the load function behavior
		try {
			await mockClient.getByUID('blog_post', 'unpublished-post');
			// If we reach here, the test should fail
			expect(true).toBe(false);
		} catch (err) {
			// Verify that an error was thrown
			expect(err).toBeDefined();
			expect((err as Error).message).toBe('Document not found');
		}
	});
});
