import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { mount } from 'svelte';
import NavigationDrawer from './NavigationDrawer.svelte';
import type { Content } from '@prismicio/client';

/**
 * Feature: marketing-website-enhancement, Property 2: All navigation links are rendered
 * Validates: Requirements 1.2
 */

// Generator for navigation link items
const navigationLinkArbitrary = fc.record({
	label: fc.array(
		fc.record({
			type: fc.constant('heading3'),
			text: fc.string({ minLength: 1, maxLength: 50 }),
			spans: fc.constant([])
		}),
		{ minLength: 1, maxLength: 1 }
	),
	link: fc.record({
		link_type: fc.constantFrom('Web', 'Document'),
		url: fc.webUrl()
	})
});

// Generator for navigation document
const navigationDocumentArbitrary = fc
	.array(navigationLinkArbitrary, { minLength: 0, maxLength: 10 })
	.map((links) => ({
		id: 'navigation-id',
		uid: null,
		url: null,
		type: 'navigation' as const,
		href: '/',
		tags: [],
		first_publication_date: new Date().toISOString(),
		last_publication_date: new Date().toISOString(),
		slugs: [],
		linked_documents: [],
		lang: 'en-us',
		alternate_languages: [],
		data: {
			links: links
		}
	}));

// Generator for settings document
const settingsDocumentArbitrary = fc.constant({
	id: 'settings-id',
	uid: null,
	url: null,
	type: 'settings' as const,
	href: '/',
	tags: [],
	first_publication_date: new Date().toISOString(),
	last_publication_date: new Date().toISOString(),
	slugs: [],
	linked_documents: [],
	lang: 'en-us',
	alternate_languages: [],
	data: {
		siteTitle: [
			{
				type: 'heading1',
				text: 'Test Site',
				spans: []
			}
		]
	}
} as Content.SettingsDocument);

describe('NavigationDrawer - Property-Based Tests', () => {
	it('Property 2: All navigation links are rendered', () => {
		fc.assert(
			fc.property(
				navigationDocumentArbitrary,
				settingsDocumentArbitrary,
				(navigation, settings) => {
					// Create a container element
					const container = document.createElement('div');
					document.body.appendChild(container);

					try {
						// Mount the component with isOpen=true
						mount(NavigationDrawer, {
							target: container,
							props: {
								navigation,
								settings,
								isOpen: true,
								onClose: () => {}
							}
						});

						// Get all navigation links from the data
						const expectedLinks = navigation.data?.links || [];

						// For each link in the navigation data, verify it appears in the rendered output
						for (const link of expectedLinks) {
							const labelText = link.label[0]?.text || '';
							if (labelText) {
								// Check that the label text appears in the rendered component
								const linkElements = container.querySelectorAll('nav a');
								const found = Array.from(linkElements).some((el) =>
									el.textContent?.includes(labelText)
								);
								expect(found).toBe(true);
							}
						}

						// Verify the count matches
						const renderedLinks = container.querySelectorAll('nav a');
						expect(renderedLinks.length).toBe(expectedLinks.length);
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
