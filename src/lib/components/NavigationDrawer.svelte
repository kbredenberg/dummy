<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicLink, PrismicText } from '@prismicio/svelte';

	type Props = {
		navigation: Content.NavigationDocument;
		settings: Content.SettingsDocument;
		isOpen: boolean;
		onClose: () => void;
	};

	const { navigation, settings, isOpen, onClose }: Props = $props();
</script>

<!-- Backdrop overlay -->
{#if isOpen}
	<button
		class="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300"
		onclick={onClose}
		aria-label="Close navigation drawer"
	></button>
{/if}

<!-- Navigation drawer -->
<aside
	class="fixed left-0 top-0 z-50 h-full w-80 max-w-full transform bg-white shadow-xl transition-transform duration-300 ease-in-out {isOpen
		? 'translate-x-0'
		: '-translate-x-full'}"
	aria-hidden={!isOpen}
>
	<div class="flex h-full flex-col">
		<!-- Header with site title and close button -->
		<div class="flex items-center justify-between border-b border-slate-200 p-6">
			<a href="/" class="text-xl font-semibold tracking-tight" onclick={onClose}>
				<PrismicText field={settings.data.siteTitle} />
			</a>
			<button
				onclick={onClose}
				class="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
				aria-label="Close navigation"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="2"
					stroke="currentColor"
					class="h-6 w-6"
				>
					<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>

		<!-- Navigation links -->
		<nav class="flex-1 overflow-y-auto p-6">
			<ul class="space-y-4">
				{#each navigation.data?.links || [] as item (item.label)}
					<li>
						<PrismicLink
							field={item.link}
							class="block rounded-lg px-4 py-3 font-semibold tracking-tight text-slate-800 transition-colors hover:bg-slate-100"
							onclick={onClose}
						>
							<PrismicText field={item.label} />
						</PrismicLink>
					</li>
				{/each}
			</ul>
		</nav>
	</div>
</aside>
