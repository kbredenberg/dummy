<script lang="ts">
	import type { PageData } from './$types';
	import BlogPostList from '$lib/components/BlogPostList.svelte';
	import Bounded from '$lib/components/Bounded.svelte';
	import Heading from '$lib/components/Heading.svelte';

	const { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Blog</title>
	<meta name="description" content="Read our latest blog posts and articles" />
</svelte:head>

<Bounded>
	<div class="mb-12">
		<Heading size="xl" class="mb-4">Blog</Heading>
		<p class="text-lg text-slate-600">Explore our latest articles, insights, and updates</p>
	</div>

	<BlogPostList posts={data.blogPosts} showAll={true} />
</Bounded>
