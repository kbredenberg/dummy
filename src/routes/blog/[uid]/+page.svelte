<script lang="ts">
	import { isFilled } from '@prismicio/client';
	import { PrismicImage, PrismicText } from '@prismicio/svelte';
	import PrismicRichText from '$lib/components/PrismicRichText.svelte';
	import Bounded from '$lib/components/Bounded.svelte';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const { blogPost } = data;

	// Format the publication date
	const formattedDate = $derived(() => {
		if (!blogPost.data.publication_date) return '';
		const date = new Date(blogPost.data.publication_date);
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	});
</script>

<svelte:head>
	{#if blogPost.data.title && blogPost.data.title[0]?.text}
		<title>{blogPost.data.title[0].text}</title>
	{/if}
	{#if blogPost.data.meta_description}
		<meta name="description" content={blogPost.data.meta_description} />
	{/if}
</svelte:head>

<Bounded>
	<article class="mx-auto max-w-3xl">
		<!-- Header Section -->
		<header class="mb-8">
			<h1 class="mb-4 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
				<PrismicText field={blogPost.data.title} />
			</h1>

			<div class="flex items-center gap-3 text-slate-600">
				{#if blogPost.data.author}
					<span class="font-medium">{blogPost.data.author}</span>
				{/if}
				{#if blogPost.data.author && blogPost.data.publication_date}
					<span>•</span>
				{/if}
				{#if blogPost.data.publication_date}
					<time datetime={blogPost.data.publication_date} class="text-slate-500">
						{formattedDate()}
					</time>
				{/if}
			</div>
		</header>

		<!-- Featured Image -->
		{#if isFilled.image(blogPost.data.featured_image)}
			<div class="mb-8 overflow-hidden rounded-lg">
				<PrismicImage
					field={blogPost.data.featured_image}
					sizes="(max-width: 768px) 100vw, 768px"
					class="h-auto w-full"
				/>
			</div>
		{/if}

		<!-- Blog Content -->
		<div class="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-blue-600">
			<PrismicRichText field={blogPost.data.content} />
		</div>
	</article>
</Bounded>
