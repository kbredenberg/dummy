<script lang="ts">
	import type { PageData } from './$types';
	import CaseStudyCard from '$lib/components/CaseStudyCard.svelte';
	import Bounded from '$lib/components/Bounded.svelte';
	import Heading from '$lib/components/Heading.svelte';

	const { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Case Studies</title>
	<meta name="description" content="Explore our client success stories and case studies" />
</svelte:head>

<Bounded>
	<div class="mb-12">
		<Heading size="xl" class="mb-4">Case Studies</Heading>
		<p class="text-lg text-slate-600">Discover how we've helped our clients achieve their goals</p>
	</div>

	{#if data.caseStudies.length === 0}
		<div class="rounded-lg border border-slate-200 bg-slate-50 p-12 text-center">
			<p class="text-lg text-slate-600">No case studies available at this time.</p>
		</div>
	{:else}
		<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each data.caseStudies as caseStudy (caseStudy.id)}
				<CaseStudyCard {caseStudy} />
			{/each}
		</div>
	{/if}
</Bounded>
