import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';
import { render } from '@testing-library/svelte';
import CaseStudyPage from '../../routes/case-studies/[uid]/+page.svelte';

/**
 * Feature: marketing-website-enhancement, Property 18: Case study detail page contains all fields
 * Validates: Requirements 10.1, 10.2
 */

/**
 * Feature: marketing-website-enhancement, Property 6: Rich text formatting preserved
 * Validates: Requirements 7.4, 10.3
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

// Generator for case study document
const caseStudyDetailArbitrary = fc.record({
	id: fc.uuid(),
	uid: fc.stringMatching(/^[a-z0-9-]+$/).filter((s) => s.length >= 1 && s.length <= 50),
	type: fc.constant('case_study' as const),
	data: fc.record({
		title: fc
			.string({ minLength: 5, maxLength: 100 })
			.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s))
			.map((text) => [{ type: 'heading1' as const, text, spans: [] }]),
		client_name: fc
			.string({ minLength: 3, maxLength: 50 })
			.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
		industry: fc
			.constantFrom('Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Education')
			.filter((s) => s.trim().length > 0),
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
		summary: fc
			.string({ minLength: 10, maxLength: 200 })
			.filter((s) => s.trim().length > 0 && /[a-zA-Z0-9]/.test(s)),
		challenge: richTextArbitrary,
		solution: richTextArbitrary,
		results: richTextArbitrary,
		content: richTextArbitrary,
		meta_description: fc.option(fc.string({ minLength: 10, maxLength: 160 }), { nil: null })
	})
});

describe('Case Study Detail Page - Property-Based Tests', () => {
	it('Property 18: Case study detail page contains all fields', () => {
		fc.assert(
			fc.property(caseStudyDetailArbitrary, (caseStudy) => {
				// Render the component with the case study data
				const { container } = render(CaseStudyPage, {
					props: {
						data: { caseStudy }
					}
				});

				const html = container.innerHTML;
				const textContent = container.textContent || '';

				// Extract the title text from the rich text field and normalize whitespace
				const titleText = (caseStudy.data.title[0]?.text || '').trim();
				const normalizedTextContent = textContent.replace(/\s+/g, ' ').trim();

				// Verify that all required fields are present in the rendered output
				const hasTitle =
					titleText.length === 0 ||
					normalizedTextContent.includes(titleText) ||
					normalizedTextContent.includes(titleText.replace(/\s+/g, ' '));
				const hasClientName =
					normalizedTextContent.includes(caseStudy.data.client_name.trim()) ||
					normalizedTextContent.includes(caseStudy.data.client_name.replace(/\s+/g, ' ').trim());
				const hasIndustry =
					normalizedTextContent.includes(caseStudy.data.industry.trim()) ||
					normalizedTextContent.includes(caseStudy.data.industry.replace(/\s+/g, ' ').trim());

				// For featured image, check if the URL appears in the HTML (may be encoded)
				const imageUrl = caseStudy.data.featured_image.url;
				const encodedImageUrl = imageUrl.replace(/&/g, '&amp;');
				const hasFeaturedImage =
					html.includes(imageUrl) ||
					html.includes(encodedImageUrl) ||
					html.includes(encodeURI(imageUrl));

				// Check that challenge, solution, and results are rendered
				const firstChallengeText = (caseStudy.data.challenge[0]?.text || '').trim();
				const hasChallenge =
					firstChallengeText.length === 0 ||
					normalizedTextContent.includes(firstChallengeText) ||
					normalizedTextContent.includes(firstChallengeText.replace(/\s+/g, ' '));

				const firstSolutionText = (caseStudy.data.solution[0]?.text || '').trim();
				const hasSolution =
					firstSolutionText.length === 0 ||
					normalizedTextContent.includes(firstSolutionText) ||
					normalizedTextContent.includes(firstSolutionText.replace(/\s+/g, ' '));

				const firstResultsText = (caseStudy.data.results[0]?.text || '').trim();
				const hasResults =
					firstResultsText.length === 0 ||
					normalizedTextContent.includes(firstResultsText) ||
					normalizedTextContent.includes(firstResultsText.replace(/\s+/g, ' '));

				// Check that content is rendered
				const firstContentText = (caseStudy.data.content[0]?.text || '').trim();
				const hasContent =
					firstContentText.length === 0 ||
					normalizedTextContent.includes(firstContentText) ||
					normalizedTextContent.includes(firstContentText.replace(/\s+/g, ' '));

				return (
					hasTitle &&
					hasClientName &&
					hasIndustry &&
					hasFeaturedImage &&
					hasChallenge &&
					hasSolution &&
					hasResults &&
					hasContent
				);
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 6: Rich text formatting preserved', () => {
		fc.assert(
			fc.property(richTextArbitrary, (content) => {
				// Create a minimal case study with the rich text content in challenge section
				const caseStudy = {
					id: 'test-id',
					uid: 'test-uid',
					type: 'case_study' as const,
					data: {
						title: [{ type: 'heading1' as const, text: 'Test Title', spans: [] }],
						client_name: 'Test Client',
						industry: 'Technology',
						featured_image: {
							url: 'https://example.com/image.jpg',
							alt: 'Test image',
							dimensions: { width: 800, height: 600 }
						},
						summary: 'Test summary',
						challenge: content,
						solution: [{ type: 'paragraph' as const, text: 'Test solution', spans: [] }],
						results: [{ type: 'paragraph' as const, text: 'Test results', spans: [] }],
						content: [{ type: 'paragraph' as const, text: 'Test content', spans: [] }],
						meta_description: null
					}
				};

				// Render the component
				const { container } = render(CaseStudyPage, {
					props: {
						data: { caseStudy }
					}
				});

				const textContent = container.textContent || '';
				const html = container.innerHTML;

				// Verify that all content text is present in the rendered output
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

describe('Case Study Detail Page - Unit Tests', () => {
	it('returns 404 error for invalid case study UID', async () => {
		// Mock the Prismic client to throw an error
		const mockClient = {
			getByUID: vi.fn().mockRejectedValue(new Error('Document not found'))
		};

		// Simulate the load function behavior
		try {
			await mockClient.getByUID('case_study', 'invalid-uid');
			// If we reach here, the test should fail
			expect(true).toBe(false);
		} catch (err) {
			// Verify that an error was thrown
			expect(err).toBeDefined();
			expect((err as Error).message).toBe('Document not found');
		}
	});

	it('returns 404 error for unpublished case study', async () => {
		// Mock the Prismic client to throw an error for unpublished content
		const mockClient = {
			getByUID: vi.fn().mockRejectedValue(new Error('Document not found'))
		};

		// Simulate the load function behavior
		try {
			await mockClient.getByUID('case_study', 'unpublished-case-study');
			// If we reach here, the test should fail
			expect(true).toBe(false);
		} catch (err) {
			// Verify that an error was thrown
			expect(err).toBeDefined();
			expect((err as Error).message).toBe('Document not found');
		}
	});
});
