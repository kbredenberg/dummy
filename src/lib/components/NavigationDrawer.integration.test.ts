import { describe, it, expect } from 'vitest';
import { mount } from 'svelte';
import NavigationDrawer from './NavigationDrawer.svelte';
import type { Content } from '@prismicio/client';

/**
 * Integration test to verify Blog and Case Studies links appear in navigation
 * Validates: Requirements 1.2 - Task 14
 */

describe('NavigationDrawer - Integration Tests', () => {
	it('should display Blog and Case Studies links', () => {
		// Create mock navigation data with Blog and Case Studies links
		const navigation: Content.NavigationDocument = {
			id: 'navigation-id',
			uid: null,
			url: null,
			type: 'navigation',
			href: '/',
			tags: [],
			first_publication_date: new Date().toISOString(),
			last_publication_date: new Date().toISOString(),
			slugs: [],
			linked_documents: [],
			lang: 'en-us',
			alternate_languages: [],
			data: {
				links: [
					{
						label: [{ type: 'heading3', text: 'Home', spans: [] }],
						link: { link_type: 'Web', url: '/' }
					},
					{
						label: [{ type: 'heading3', text: 'Blog', spans: [] }],
						link: { link_type: 'Web', url: '/blog' }
					},
					{
						label: [{ type: 'heading3', text: 'Case Studies', spans: [] }],
						link: { link_type: 'Web', url: '/case-studies' }
					}
				]
			}
		};

		const settings: Content.SettingsDocument = {
			id: 'settings-id',
			uid: null,
			url: null,
			type: 'settings',
			href: '/',
			tags: [],
			first_publication_date: new Date().toISOString(),
			last_publication_date: new Date().toISOString(),
			slugs: [],
			linked_documents: [],
			lang: 'en-us',
			alternate_languages: [],
			data: {
				siteTitle: [{ type: 'heading1', text: 'Test Site', spans: [] }]
			}
		};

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

			// Verify that Blog link appears
			const linkElements = container.querySelectorAll('nav a');
			const linkTexts = Array.from(linkElements).map((el) => el.textContent?.trim());

			expect(linkTexts).toContain('Blog');
			expect(linkTexts).toContain('Case Studies');
			expect(linkTexts).toContain('Home');

			// Verify we have exactly 3 links
			expect(linkElements.length).toBe(3);
		} finally {
			// Cleanup
			document.body.removeChild(container);
		}
	});
});
