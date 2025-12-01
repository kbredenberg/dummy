<script lang="ts">
	import TestimonialCard from './TestimonialCard.svelte';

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
		testimonials: TestimonialDocument[];
	};

	const { testimonials }: Props = $props();
</script>

{#if testimonials.length > 0}
	<section class="py-12">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<h2 class="mb-8 text-center text-3xl font-bold text-slate-900">What Our Clients Say</h2>

			<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each testimonials as testimonial (testimonial.id)}
					<TestimonialCard {testimonial} />
				{/each}
			</div>
		</div>
	</section>
{/if}
