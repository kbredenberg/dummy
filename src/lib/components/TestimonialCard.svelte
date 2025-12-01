<script lang="ts">
	import { isFilled } from '@prismicio/client';
	import { PrismicImage, PrismicRichText } from '@prismicio/svelte';

	type TestimonialDocument = {
		id: string;
		type: 'testimonial';
		data: {
			quote: any;
			author_name: string | null;
			author_title: string | null;
			author_company: string | null;
			author_image: any;
			display_order: number | null;
		};
	};

	type Props = {
		testimonial: TestimonialDocument;
	};

	const { testimonial }: Props = $props();
</script>

<article class="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
	<div class="text-lg italic text-slate-700">
		<PrismicRichText field={testimonial.data.quote} />
	</div>

	<div class="flex items-center gap-4">
		{#if isFilled.image(testimonial.data.author_image)}
			<div class="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full">
				<PrismicImage
					field={testimonial.data.author_image}
					sizes="48px"
					class="h-full w-full object-cover"
				/>
			</div>
		{/if}

		<div class="flex flex-col">
			{#if testimonial.data.author_name}
				<div class="font-semibold text-slate-900">
					{testimonial.data.author_name}
				</div>
			{/if}

			<div class="text-sm text-slate-600">
				{#if testimonial.data.author_title}
					<span>{testimonial.data.author_title}</span>
				{/if}
				{#if testimonial.data.author_title && testimonial.data.author_company}
					<span> at </span>
				{/if}
				{#if testimonial.data.author_company}
					<span>{testimonial.data.author_company}</span>
				{/if}
			</div>
		</div>
	</div>
</article>
