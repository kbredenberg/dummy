import * as fc from 'fast-check';
import type { Content } from '@prismicio/client';

/**
 * Test utilities for generating random Prismic content for property-based testing
 */

// Generator for safe strings (avoids HTML special characters)
export const safeStringArbitrary = (minLength: number, maxLength: number) =>
	fc
		.string({ minLength, maxLength })
		.map((s) => s.replace(/[<>]/g, ''))
		.filter((s) => s.trim().length >= minLength);

// Generator for UIDs (lowercase alphanumeric with hyphens)
export const uidArbitrary = fc
	.string({ minLength: 1, maxLength: 50 })
	.map((s) => s.toLowerCase().replace(/[^a-z0-9-]/g, '-'))
	.filter((s) => s.length >= 1);

// Generator for dates
export const dateArbitrary = fc
	.date({ min: new Date('2020-01-01'), max: new Date('2025-12-31') })
	.filter((d) => !isNaN(d.getTime()))
	.map((d) => d.toISOString().split('T')[0]);

// Generator for Prismic images
export const prismicImageArbitrary = fc.record({
	url: fc.webUrl(),
	alt: fc.option(fc.string({ maxLength: 100 }), { nil: null }),
	dimensions: fc.record({
		width: fc.integer({ min: 100, max: 2000 }),
		height: fc.integer({ min: 100, max: 2000 })
	})
});

// Generator for Prismic rich text heading
export const prismicHeadingArbitrary = safeStringArbitrary(5, 100).map((text) => [
	{ type: 'heading1' as const, text, spans: [] }
]);

// Generator for blog post document
export const blogPostDocumentArbitrary = fc
	.record({
		id: fc.uuid(),
		uid: uidArbitrary,
		type: fc.constant('blog_post' as const),
		title: prismicHeadingArbitrary,
		excerpt: safeStringArbitrary(10, 200),
		author: safeStringArbitrary(3, 50),
		publication_date: dateArbitrary,
		featured_image: prismicImageArbitrary,
		category: fc.constantFrom('Technology', 'Business', 'Design', 'Marketing', 'Development'),
		content: fc.constant([])
	})
	.map((data) => ({
		id: data.id,
		uid: data.uid,
		type: data.type,
		tags: [],
		lang: 'en-us',
		href: `/blog/${data.uid}`,
		url: `/blog/${data.uid}`,
		first_publication_date: new Date().toISOString(),
		last_publication_date: new Date().toISOString(),
		slugs: [],
		linked_documents: [],
		alternate_languages: [],
		data: {
			title: data.title,
			excerpt: data.excerpt,
			author: data.author,
			publication_date: data.publication_date,
			featured_image: data.featured_image,
			category: data.category,
			content: data.content
		}
	})) as fc.Arbitrary<Content.BlogPostDocument>;

// Generator for testimonial document
export const testimonialDocumentArbitrary = fc
	.record({
		id: fc.uuid(),
		quote: fc.array(
			fc.record({
				type: fc.constant('paragraph' as const),
				text: safeStringArbitrary(20, 300),
				spans: fc.constant([])
			}),
			{ minLength: 1, maxLength: 3 }
		),
		author_name: safeStringArbitrary(3, 50),
		author_title: safeStringArbitrary(3, 50),
		author_company: safeStringArbitrary(3, 50),
		author_image: fc.option(prismicImageArbitrary, { nil: null }),
		display_order: fc.integer({ min: 0, max: 100 })
	})
	.map((data) => ({
		id: data.id,
		uid: null,
		type: 'testimonial' as const,
		tags: [],
		lang: 'en-us',
		href: '/',
		url: null,
		first_publication_date: new Date().toISOString(),
		last_publication_date: new Date().toISOString(),
		slugs: [],
		linked_documents: [],
		alternate_languages: [],
		data: {
			quote: data.quote,
			author_name: data.author_name,
			author_title: data.author_title,
			author_company: data.author_company,
			author_image: data.author_image,
			display_order: data.display_order
		}
	})) as fc.Arbitrary<Content.TestimonialDocument>;

// Generator for case study document
export const caseStudyDocumentArbitrary = fc
	.record({
		id: fc.uuid(),
		uid: uidArbitrary,
		type: fc.constant('case_study' as const),
		title: prismicHeadingArbitrary,
		client_name: safeStringArbitrary(3, 50),
		industry: fc.constantFrom('Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing'),
		featured_image: prismicImageArbitrary,
		summary: safeStringArbitrary(20, 300),
		challenge: fc.array(
			fc.record({
				type: fc.constant('paragraph' as const),
				text: safeStringArbitrary(20, 300),
				spans: fc.constant([])
			}),
			{ minLength: 1, maxLength: 3 }
		),
		solution: fc.array(
			fc.record({
				type: fc.constant('paragraph' as const),
				text: safeStringArbitrary(20, 300),
				spans: fc.constant([])
			}),
			{ minLength: 1, maxLength: 3 }
		),
		results: fc.array(
			fc.record({
				type: fc.constant('paragraph' as const),
				text: safeStringArbitrary(20, 300),
				spans: fc.constant([])
			}),
			{ minLength: 1, maxLength: 3 }
		),
		content: fc.constant([])
	})
	.map((data) => ({
		id: data.id,
		uid: data.uid,
		type: data.type,
		tags: [],
		lang: 'en-us',
		href: `/case-studies/${data.uid}`,
		url: `/case-studies/${data.uid}`,
		first_publication_date: new Date().toISOString(),
		last_publication_date: new Date().toISOString(),
		slugs: [],
		linked_documents: [],
		alternate_languages: [],
		data: {
			title: data.title,
			client_name: data.client_name,
			industry: data.industry,
			featured_image: data.featured_image,
			summary: data.summary,
			challenge: data.challenge,
			solution: data.solution,
			results: data.results,
			content: data.content
		}
	})) as fc.Arbitrary<Content.CaseStudyDocument>;
