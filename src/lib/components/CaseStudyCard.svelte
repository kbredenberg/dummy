<script lang="ts">
	import { isFilled } from '@prismicio/client';
	import { PrismicImage, PrismicText } from '@prismicio/svelte';

	type CaseStudyDocument = {
		id: string;
		uid: string;
		type: 'case_study';
		data: {
			title: any;
			client_name: string | null;
			industry: string | null;
			featured_image: any;
			summary: string | null;
			challenge: any;
			solution: any;
			results: any;
			content: any;
		};
	};

	type Props = {
		caseStudy: CaseStudyDocument;
	};

	const { caseStudy }: Props = $props();
</script>

<article
	class="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
>
	<a href={`/case-studies/${caseStudy.uid}`} class="block">
		{#if isFilled.image(caseStudy.data.featured_image)}
			<div class="aspect-video overflow-hidden bg-slate-100">
				<PrismicImage
					field={caseStudy.data.featured_image}
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					class="h-full w-full object-cover transition-transform group-hover:scale-105"
				/>
			</div>
		{:else}
			<div class="aspect-video bg-slate-100"></div>
		{/if}

		<div class="flex flex-col gap-3 p-6">
			{#if caseStudy.data.industry}
				<div
					class="inline-flex w-fit items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800"
				>
					{caseStudy.data.industry}
				</div>
			{/if}

			<h3 class="text-xl font-semibold leading-tight text-slate-900 group-hover:text-blue-600">
				<PrismicText field={caseStudy.data.title} />
			</h3>

			{#if caseStudy.data.client_name}
				<p class="text-sm font-medium text-slate-700">
					{caseStudy.data.client_name}
				</p>
			{/if}

			{#if caseStudy.data.summary}
				<p class="line-clamp-3 text-slate-600">
					{caseStudy.data.summary}
				</p>
			{/if}
		</div>
	</a>
</article>
