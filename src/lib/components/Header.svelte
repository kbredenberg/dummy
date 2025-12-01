<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicLink, PrismicText } from '@prismicio/svelte';
	import Bounded from './Bounded.svelte';
	import NavigationDrawer from './NavigationDrawer.svelte';

	type Props = {
		settings: Content.SettingsDocument;
		navigation: Content.NavigationDocument;
	};

	const { settings, navigation }: Props = $props();

	let isDrawerOpen = $state(false);

	function openDrawer() {
		isDrawerOpen = true;
	}

	function closeDrawer() {
		isDrawerOpen = false;
	}
</script>

<Bounded tag="header" yPadding="sm">
	<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 leading-none">
		<div class="flex items-center gap-4">
			<!-- Menu button for mobile -->
			<button
				onclick={openDrawer}
				class="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 md:hidden"
				aria-label="Open navigation menu"
				aria-expanded={isDrawerOpen}
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="2"
					stroke="currentColor"
					class="h-6 w-6"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
					/>
				</svg>
			</button>

			<a href="/" class="text-xl font-semibold tracking-tight">
				<PrismicText field={settings.data.siteTitle} />
			</a>
		</div>

		<!-- Desktop navigation - hidden on mobile -->
		<nav class="hidden md:block">
			<ul class="flex flex-wrap gap-6 md:gap-10">
				{#each navigation.data?.links as item (item.label)}
					<li class="font-semibold tracking-tight text-slate-800">
						<PrismicLink field={item.link}>
							<PrismicText field={item.label} />
						</PrismicLink>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</Bounded>

<!-- Navigation Drawer -->
<NavigationDrawer {navigation} {settings} isOpen={isDrawerOpen} onClose={closeDrawer} />
