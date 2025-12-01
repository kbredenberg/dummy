import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
	blogPostDocumentArbitrary,
	testimonialDocumentArbitrary,
	caseStudyDocumentArbitrary
} from './generators';

/**
 * Feature: marketing-website-enhancement, Property 7: Image metadata present
 * Validates: Requirements 2.5, 5.4, 7.5
 */

describe('Image Metadata - Property-Based Tests', () => {
	it('Property 7: Blog post featured images have metadata', () => {
		fc.assert(
			fc.property(blogPostDocumentArbitrary, (post) => {
				const featuredImage = post.data.featured_image;

				// Verify image has required metadata
				expect(featuredImage).toBeDefined();
				expect(featuredImage.url).toBeDefined();
				expect(typeof featuredImage.url).toBe('string');
				expect(featuredImage.url.length).toBeGreaterThan(0);

				// Verify alt text is present (can be null but field should exist)
				expect(featuredImage).toHaveProperty('alt');

				// Verify dimensions are present
				expect(featuredImage.dimensions).toBeDefined();
				expect(featuredImage.dimensions.width).toBeDefined();
				expect(typeof featuredImage.dimensions.width).toBe('number');
				expect(featuredImage.dimensions.width).toBeGreaterThan(0);
				expect(featuredImage.dimensions.height).toBeDefined();
				expect(typeof featuredImage.dimensions.height).toBe('number');
				expect(featuredImage.dimensions.height).toBeGreaterThan(0);
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 7: Testimonial author images have metadata when present', () => {
		fc.assert(
			fc.property(testimonialDocumentArbitrary, (testimonial) => {
				const authorImage = testimonial.data.author_image;

				// If author image is present, verify it has required metadata
				if (authorImage !== null && authorImage !== undefined) {
					expect(authorImage.url).toBeDefined();
					expect(typeof authorImage.url).toBe('string');
					expect(authorImage.url.length).toBeGreaterThan(0);

					// Verify alt text field exists
					expect(authorImage).toHaveProperty('alt');

					// Verify dimensions are present
					expect(authorImage.dimensions).toBeDefined();
					expect(authorImage.dimensions.width).toBeDefined();
					expect(typeof authorImage.dimensions.width).toBe('number');
					expect(authorImage.dimensions.width).toBeGreaterThan(0);
					expect(authorImage.dimensions.height).toBeDefined();
					expect(typeof authorImage.dimensions.height).toBe('number');
					expect(authorImage.dimensions.height).toBeGreaterThan(0);
				}
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 7: Case study featured images have metadata', () => {
		fc.assert(
			fc.property(caseStudyDocumentArbitrary, (caseStudy) => {
				const featuredImage = caseStudy.data.featured_image;

				// Verify image has required metadata
				expect(featuredImage).toBeDefined();
				expect(featuredImage.url).toBeDefined();
				expect(typeof featuredImage.url).toBe('string');
				expect(featuredImage.url.length).toBeGreaterThan(0);

				// Verify alt text is present (can be null but field should exist)
				expect(featuredImage).toHaveProperty('alt');

				// Verify dimensions are present
				expect(featuredImage.dimensions).toBeDefined();
				expect(featuredImage.dimensions.width).toBeDefined();
				expect(typeof featuredImage.dimensions.width).toBe('number');
				expect(featuredImage.dimensions.width).toBeGreaterThan(0);
				expect(featuredImage.dimensions.height).toBeDefined();
				expect(typeof featuredImage.dimensions.height).toBe('number');
				expect(featuredImage.dimensions.height).toBeGreaterThan(0);
			}),
			{ numRuns: 100 }
		);
	});
});
