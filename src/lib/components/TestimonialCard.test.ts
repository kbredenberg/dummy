import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { mount } from 'svelte';
import TestimonialCard from './TestimonialCard.svelte';

/**
 * Feature: marketing-website-enhancement, Property 12: Testimonial card contains required fields
 * Validates: Requirements 6.2
 */

/**
 * Feature: marketing-website-enhancement, Property 13: Testimonial images conditionally rendered
 * Validates: Requirements 6.3
 */

// Generator for alphanumeric strings (avoids HTML special characters)
const safeStringArbitrary = (minLength: number, maxLength: number) =>
	fc
		.stringMatching(/^[a-zA-Z0-9 .,!?'-]+$/)
		.filter((s) => s.trim().length >= minLength && s.length <= maxLength);

// Generator for testimonial document with image
const testimonialWithImageArbitrary = fc
	.record({
		id: fc.uuid(),
		type: fc.constant('testimonial' as const),
		quote: safeStringArbitrary(10, 300).map((text) => [
			{ type: 'paragraph' as const, text, spans: [] }
		]),
		author_name: safeStringArbitrary(3, 50),
		author_title: safeStringArbitrary(3, 50),
		author_company: safeStringArbitrary(3, 50),
		author_image: fc.record({
			url: fc.webUrl(),
			alt: fc.option(fc.string({ maxLength: 100 }), { nil: null }),
			dimensions: fc.record({
				width: fc.integer({ min: 100, max: 500 }),
				height: fc.integer({ min: 100, max: 500 })
			})
		}),
		display_order: fc.integer({ min: 1, max: 100 })
	})
	.map((data) => ({
		id: data.id,
		type: data.type,
		data: {
			quote: data.quote,
			author_name: data.author_name,
			author_title: data.author_title,
			author_company: data.author_company,
			author_image: data.author_image,
			display_order: data.display_order
		}
	}));

// Generator for testimonial document without image
const testimonialWithoutImageArbitrary = fc
	.record({
		id: fc.uuid(),
		type: fc.constant('testimonial' as const),
		quote: safeStringArbitrary(10, 300).map((text) => [
			{ type: 'paragraph' as const, text, spans: [] }
		]),
		author_name: safeStringArbitrary(3, 50),
		author_title: safeStringArbitrary(3, 50),
		author_company: safeStringArbitrary(3, 50),
		display_order: fc.integer({ min: 1, max: 100 })
	})
	.map((data) => ({
		id: data.id,
		type: data.type,
		data: {
			quote: data.quote,
			author_name: data.author_name,
			author_title: data.author_title,
			author_company: data.author_company,
			author_image: {},
			display_order: data.display_order
		}
	}));

describe('TestimonialCard - Property-Based Tests', () => {
	it('Property 12: Testimonial card contains required fields', () => {
		fc.assert(
			fc.property(testimonialWithImageArbitrary, (testimonial) => {
				// Create a container element
				const container = document.createElement('div');
				document.body.appendChild(container);

				try {
					// Mount the component
					mount(TestimonialCard, {
						target: container,
						props: {
							testimonial
						}
					});

					const html = container.innerHTML;

					// Verify quote is present
					const quoteText = testimonial.data.quote[0]?.text || '';
					expect(html).toContain(quoteText);

					// Verify author name is present
					expect(html).toContain(testimonial.data.author_name);

					// Verify author title is present
					expect(html).toContain(testimonial.data.author_title);

					// Verify author company is present
					expect(html).toContain(testimonial.data.author_company);
				} finally {
					// Cleanup
					document.body.removeChild(container);
				}
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 13: Testimonial images conditionally rendered', () => {
		fc.assert(
			fc.property(
				fc.oneof(testimonialWithImageArbitrary, testimonialWithoutImageArbitrary),
				(testimonial) => {
					// Create a container element
					const container = document.createElement('div');
					document.body.appendChild(container);

					try {
						// Mount the component
						mount(TestimonialCard, {
							target: container,
							props: {
								testimonial
							}
						});

						// Check if the testimonial has an image
						const hasImage =
							testimonial.data.author_image &&
							typeof testimonial.data.author_image === 'object' &&
							'url' in testimonial.data.author_image &&
							testimonial.data.author_image.url;

						// Find img elements
						const imgElements = container.querySelectorAll('img');

						if (hasImage) {
							// If testimonial has an image, there should be an img element
							expect(imgElements.length).toBeGreaterThan(0);
						} else {
							// If testimonial has no image, there should be no img element
							expect(imgElements.length).toBe(0);
						}
					} finally {
						// Cleanup
						document.body.removeChild(container);
					}
				}
			),
			{ numRuns: 100 }
		);
	});
});
