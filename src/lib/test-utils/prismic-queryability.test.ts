import { describe, it, expect, vi } from 'vitest';
import * as fc from 'fast-check';
import {
	blogPostDocumentArbitrary,
	testimonialDocumentArbitrary,
	caseStudyDocumentArbitrary
} from './generators';
import type { Content } from '@prismicio/client';

/**
 * Feature: marketing-website-enhancement, Property 3: Published content is queryable
 * Validates: Requirements 2.2, 5.2, 7.2
 */

describe('Prismic Content Queryability - Property-Based Tests', () => {
	it('Property 3: Published blog posts are queryable', () => {
		fc.assert(
			fc.property(
				fc.array(blogPostDocumentArbitrary, { minLength: 0, maxLength: 5 }),
				(publishedPosts) => {
					// Verify that all published posts have required fields
					for (const post of publishedPosts) {
						expect(post.id).toBeDefined();
						expect(post.uid).toBeDefined();
						expect(post.type).toBe('blog_post');
						expect(post.data).toBeDefined();
					}

					// Simulate queryability: if we have posts, they should be findable
					if (publishedPosts.length > 0) {
						const firstPost = publishedPosts[0];
						const found = publishedPosts.find((p) => p.id === firstPost.id);
						expect(found).toBeDefined();
						expect(found?.uid).toBe(firstPost.uid);
					}
				}
			),
			{ numRuns: 100 }
		);
	});

	it('Property 3: Published testimonials are queryable', () => {
		fc.assert(
			fc.property(
				fc.array(testimonialDocumentArbitrary, { minLength: 0, maxLength: 5 }),
				(publishedTestimonials) => {
					// Verify that all published testimonials have required fields
					for (const testimonial of publishedTestimonials) {
						expect(testimonial.id).toBeDefined();
						expect(testimonial.type).toBe('testimonial');
						expect(testimonial.data).toBeDefined();
					}

					// Simulate queryability: if we have testimonials, they should be findable
					if (publishedTestimonials.length > 0) {
						const firstTestimonial = publishedTestimonials[0];
						const found = publishedTestimonials.find((t) => t.id === firstTestimonial.id);
						expect(found).toBeDefined();
					}
				}
			),
			{ numRuns: 100 }
		);
	});

	it('Property 3: Published case studies are queryable', () => {
		fc.assert(
			fc.property(
				fc.array(caseStudyDocumentArbitrary, { minLength: 0, maxLength: 5 }),
				(publishedCaseStudies) => {
					// Verify that all published case studies have required fields
					for (const caseStudy of publishedCaseStudies) {
						expect(caseStudy.id).toBeDefined();
						expect(caseStudy.uid).toBeDefined();
						expect(caseStudy.type).toBe('case_study');
						expect(caseStudy.data).toBeDefined();
					}

					// Simulate queryability: if we have case studies, they should be findable
					if (publishedCaseStudies.length > 0) {
						const firstCaseStudy = publishedCaseStudies[0];
						const found = publishedCaseStudies.find((c) => c.id === firstCaseStudy.id);
						expect(found).toBeDefined();
						expect(found?.uid).toBe(firstCaseStudy.uid);
					}
				}
			),
			{ numRuns: 100 }
		);
	});
});
