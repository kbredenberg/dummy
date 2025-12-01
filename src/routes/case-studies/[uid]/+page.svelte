<script lang="ts">
	import { isFilled } from '@prismicio/client';
	import { PrismicImage, PrismicText } from '@prismicio/svelte';
	import PrismicRichText from '$lib/components/PrismicRichText.svelte';
	import Bounded from '$lib/components/Bounded.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const { caseStudy } = data;
</script>

<svelte:head>
	{#if caseStudy.data.title && caseStudy.data.title[0]?.text}
		<title>{caseStudy.data.title[0].text}</title>
	{/if}
	{#if caseStudy.data.meta_description}
		<meta name="description" content={caseStudy.data.meta_description} />
	{/if}
</svelte:head>

<Bounded>
	<article class="mx-auto max-w-4xl">
		<!-- Header Section -->
		<header class="mb-8">
			<h1 class="mb-4 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
				<PrismicText field={caseStudy.data.title} />
			</h1>

			<div class="mb-6 flex flex-wrap items-center gap-3 text-lg">
				{#if caseStudy.data.client_name}
					<span class="font-semibold text-slate-900">{caseStudy.data.client_name}</span>
				{/if}
				{#if caseStudy.data.client_name && caseStudy.data.industry}
					<span class="text-slate-400">•</span>
				{/if}
				{#if caseStudy.data.industry}
					<span class="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
						{caseStudy.data.industry}
					</span>
				{/if}
			</div>

			{#if caseStudy.data.summary}
				<p class="text-xl leading-relaxed text-slate-600">
					{caseStudy.data.summary}
				</p>
			{/if}
		</header>

		<!-- Featured Image -->
		{#if isFilled.image(caseStudy.data.featured_image)}
			<div class="mb-12 overflow-hidden rounded-lg">
				<PrismicImage
					field={caseStudy.data.featured_image}
					sizes="(max-width: 768px) 100vw, 896px"
					class="h-auto w-full"
				/>
			</div>
		{/if}

		<!-- Challenge Section -->
		{#if isFilled.richText(caseStudy.data.challenge)}
			<section class="mb-12">
				<h2 class="mb-4 text-2xl font-bold text-slate-900">The Challenge</h2>
				<div class="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600">
					<PrismicRichText field={caseStudy.data.challenge} />
				</div>
			</section>
		{/if}

		<!-- Solution Section -->
		{#if isFilled.richText(caseStudy.data.solution)}
			<section class="mb-12">
				<h2 class="mb-4 text-2xl font-bold text-slate-900">The Solution</h2>
				<div class="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600">
					<PrismicRichText field={caseStudy.data.solution} />
				</div>
			</section>
		{/if}

		<!-- Results Section -->
		{#if isFilled.richText(caseStudy.data.results)}
			<section class="mb-12">
				<h2 class="mb-4 text-2xl font-bold text-slate-900">The Results</h2>
				<div class="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600">
					<PrismicRichText field={caseStudy.data.results} />
				</div>
			</section>
		{/if}

		<!-- Additional Content Section -->
		{#if isFilled.richText(caseStudy.data.content)}
			<section class="mb-12">
				<div class="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600">
					<PrismicRichText field={caseStudy.data.content} />
				</div>
			</section>
		{/if}
	</article>
</Bounded>
