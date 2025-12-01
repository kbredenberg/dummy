import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { mount } from 'svelte';
import CaseStudyCard from './CaseStudyCard.svelte';

/**
 * Feature: marketing-website-enhancement, Property 15: Case study card contains required fields
 * Validates: Requirements 8.2
 */

/**
 * Feature: marketing-website-enhancement, Property 16: Case study navigation links correct
 * Validates: Requirements 8.3
 */

// Generator for alphanumeric strings (avoids HTML special characters)
const safeStringArbitrary = (minLength: number, maxLength: number) =>
	fc
		.stringMatching(/^[a-zA-Z0-9 .,!?'-]+$/)
		.filter((s) => s.trim().length >= minLength && s.length <= maxLength);

// Generator for case study document
const caseStudyDocumentArbitrary = fc
	.record({
		id: fc.uuid(),
		uid: fc.stringMatching(/^[a-z0-9-]+$/).filter((s) => s.length >= 1 && s.length <= 50),
		type: fc.constant('case_study' as const),
		title: safeStringArbitrary(5, 100).map((text) => [
			{ type: 'heading1' as const, text, spans: [] }
		]),
		client_name: safeStringArbitrary(3, 50),
		industry: fc.constantFrom(
			'Technology',
			'Healthcare',
			'Finance',
			'Retail',
			'Manufacturing',
			'Education',
			'Other'
		),
		featured_image: fc.record({
			url: fc.webUrl(),
			alt: fc.option(fc.string({ maxLength: 100 }), { nil: null }),
			dimensions: fc.record({
				width: fc.integer({ min: 100, max: 2000 }),
				height: fc.integer({ min: 100, max: 2000 })
			})
		}),
		summary: safeStringArbitrary(10, 200)
	})
	.map((data) => ({
		id: data.id,
		uid: data.uid,
		type: data.type,
		data: {
			title: data.title,
			client_name: data.client_name,
			industry: data.industry,
			featured_image: data.featured_image,
			summary: data.summary,
			challenge: [],
			solution: [],
			results: [],
			content: []
		}
	}));

describe('CaseStudyCard - Property-Based Tests', () => {
	it('Property 15: Case study card contains required fields', () => {
		fc.assert(
			fc.property(caseStudyDocumentArbitrary, (caseStudy) => {
				// Create a container element
				const container = document.createElement('div');
				document.body.appendChild(container);

				try {
					// Mount the component
					mount(CaseStudyCard, {
						target: container,
						props: {
							caseStudy
						}
					});

					const html = container.innerHTML;

					// Verify title is present
					const titleText = caseStudy.data.title[0]?.text || '';
					expect(html).toContain(titleText);

					// Verify client name is present
					expect(html).toContain(caseStudy.data.client_name);

					// Verify summary is present
					expect(html).toContain(caseStudy.data.summary);

					// Verify featured image is present (check for img tag or background image)
					// The image should be rendered via PrismicImage component
					const imgElements = container.querySelectorAll('img');
					expect(imgElements.length).toBeGreaterThan(0);
				} finally {
					// Cleanup
					document.body.removeChild(container);
				}
			}),
			{ numRuns: 100 }
		);
	});

	it('Property 16: Case study navigation links correct', () => {
		fc.assert(
			fc.property(caseStudyDocumentArbitrary, (caseStudy) => {
				// Create a container element
				const container = document.createElement('div');
				document.body.appendChild(container);

				try {
					// Mount the component
					mount(CaseStudyCard, {
						target: container,
						props: {
							caseStudy
						}
					});

					// Find the link element
					const linkElement = container.querySelector('a');
					expect(linkElement).not.toBeNull();

					// Verify the href matches the pattern /case-studies/{uid}
					const expectedHref = `/case-studies/${caseStudy.uid}`;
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
