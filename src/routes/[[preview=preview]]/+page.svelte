<script lang="ts">
	import { SliceZone } from '@prismicio/svelte';
	import { components } from '$lib/slices';
	import BlogPostList from '$lib/components/BlogPostList.svelte';
	import TestimonialsSection from '$lib/components/TestimonialsSection.svelte';
	import Bounded from '$lib/components/Bounded.svelte';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
</script>

<SliceZone slices={data.page.data.slices} {components} />

{#if data.blogPosts && data.blogPosts.length > 0}
	<Bounded>
		<BlogPostList posts={data.blogPosts} title="Latest Blog Posts" showAll={false} />
	</Bounded>
{/if}

{#if data.testimonials}
	<TestimonialsSection testimonials={data.testimonials} />
{/if}
