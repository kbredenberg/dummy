import { describe, it, expect } from 'vitest';
import { mount } from 'svelte';
import Header from './Header.svelte';
import type { Content } from '@prismicio/client';

// Mock navigation document
const mockNavigation: Content.NavigationDocument = {
	id: 'navigation-id',
	uid: null,
	url: null,
	type: 'navigation',
	href: '/',
	tags: [],
	first_publication_date: '2024-01-01T00:00:00+0000',
	last_publication_date: '2024-01-01T00:00:00+0000',
	slugs: [],
	linked_documents: [],
	lang: 'en-us',
	alternate_languages: [],
	data: {
		links: [
			{
				label: [
					{
						type: 'heading3',
						text: 'Home',
						spans: []
					}
				],
				link: {
					link_type: 'Web',
					url: '/'
				}
			},
			{
				label: [
					{
						type: 'heading3',
						text: 'About',
						spans: []
					}
				],
				link: {
					link_type: 'Web',
					url: '/about'
				}
			}
		]
	}
};

// Mock settings document
const mockSettings: Content.SettingsDocument = {
	id: 'settings-id',
	uid: null,
	url: null,
	type: 'settings',
	href: '/',
	tags: [],
	first_publication_date: '2024-01-01T00:00:00+0000',
	last_publication_date: '2024-01-01T00:00:00+0000',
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
};

describe('Header - Unit Tests', () => {
	it('should render menu button on mobile', () => {
		const container = document.createElement('div');
		document.body.appendChild(container);

		try {
			mount(Header, {
				target: container,
				props: {
					navigation: mockNavigation,
					settings: mockSettings
				}
			});

			// Find the menu button
			const menuButton = container.querySelector('button[aria-label="Open navigation menu"]');
			expect(menuButton).toBeTruthy();
		} finally {
			document.body.removeChild(container);
		}
	});

	it('should open drawer when menu button is clicked', async () => {
		const container = document.createElement('div');
		document.body.appendChild(container);

		try {
			mount(Header, {
				target: container,
				props: {
					navigation: mockNavigation,
					settings: mockSettings
				}
			});

			// Find the menu button
			const menuButton = container.querySelector(
				'button[aria-label="Open navigation menu"]'
			) as HTMLButtonElement;
			expect(menuButton).toBeTruthy();

			// Initially, drawer should not be visible (translate-x-full)
			let drawer = document.querySelector('aside');
			expect(drawer?.classList.contains('-translate-x-full')).toBe(true);

			// Click the menu button
			menuButton.click();

			// Wait for state update
			await new Promise((resolve) => setTimeout(resolve, 0));

			// After clicking, drawer should be visible (translate-x-0)
			drawer = document.querySelector('aside');
			expect(drawer?.classList.contains('translate-x-0')).toBe(true);
			expect(drawer?.classList.contains('-translate-x-full')).toBe(false);

			// Check aria-expanded attribute
			expect(menuButton.getAttribute('aria-expanded')).toBe('true');
		} finally {
			document.body.removeChild(container);
		}
	});

	it('should close drawer when close button is clicked', async () => {
		const container = document.createElement('div');
		document.body.appendChild(container);

		try {
			mount(Header, {
				target: container,
				props: {
					navigation: mockNavigation,
					settings: mockSettings
				}
			});

			// Open the drawer first
			const menuButton = container.querySelector(
				'button[aria-label="Open navigation menu"]'
			) as HTMLButtonElement;
			menuButton.click();
			await new Promise((resolve) => setTimeout(resolve, 0));

			// Verify drawer is open
			let drawer = document.querySelector('aside');
			expect(drawer?.classList.contains('translate-x-0')).toBe(true);

			// Find and click the close button in the drawer
			const closeButton = document.querySelector(
				'button[aria-label="Close navigation"]'
			) as HTMLButtonElement;
			expect(closeButton).toBeTruthy();
			closeButton.click();

			// Wait for state update
			await new Promise((resolve) => setTimeout(resolve, 0));

			// Drawer should be closed
			drawer = document.querySelector('aside');
			expect(drawer?.classList.contains('-translate-x-full')).toBe(true);
			expect(drawer?.classList.contains('translate-x-0')).toBe(false);
		} finally {
			document.body.removeChild(container);
		}
	});

	it('should close drawer when backdrop is clicked', async () => {
		const container = document.createElement('div');
		document.body.appendChild(container);

		try {
			mount(Header, {
				target: container,
				props: {
					navigation: mockNavigation,
					settings: mockSettings
				}
			});

			// Open the drawer first
			const menuButton = container.querySelector(
				'button[aria-label="Open navigation menu"]'
			) as HTMLButtonElement;
			menuButton.click();
			await new Promise((resolve) => setTimeout(resolve, 0));

			// Verify drawer is open
			let drawer = document.querySelector('aside');
			expect(drawer?.classList.contains('translate-x-0')).toBe(true);

			// Find and click the backdrop
			const backdrop = document.querySelector(
				'button[aria-label="Close navigation drawer"]'
			) as HTMLButtonElement;
			expect(backdrop).toBeTruthy();
			backdrop.click();

			// Wait for state update
			await new Promise((resolve) => setTimeout(resolve, 0));

			// Drawer should be closed
			drawer = document.querySelector('aside');
			expect(drawer?.classList.contains('-translate-x-full')).toBe(true);
		} finally {
			document.body.removeChild(container);
		}
	});

	it('should hide horizontal navigation on mobile', () => {
		const container = document.createElement('div');
		document.body.appendChild(container);

		try {
			mount(Header, {
				target: container,
				props: {
					navigation: mockNavigation,
					settings: mockSettings
				}
			});

			// Find the desktop navigation
			const desktopNav = container.querySelector('nav.hidden.md\\:block');
			expect(desktopNav).toBeTruthy();
		} finally {
			document.body.removeChild(container);
		}
	});
});
