<script lang="ts">
	import type { Content } from '@prismicio/client';
	import BlogCard from './BlogCard.svelte';

	type BlogPostDocument = {
		id: string;
		uid: string;
		type: 'blog_post';
		data: {
			title: any;
			excerpt: string | null;
			author: string | null;
			publication_date: string | null;
			featured_image: any;
			category: string | null;
			content: any;
		};
	};

	type Props = {
		posts: BlogPostDocument[];
		title?: string;
		showAll?: boolean;
	};

	const { posts, title, showAll = true }: Props = $props();

	const displayedPosts = $derived(showAll ? posts : posts.slice(0, 4));
</script>

{#if title}
	<div class="mb-8">
		<h2 class="text-3xl font-bold text-slate-900">{title}</h2>
	</div>
{/if}

{#if displayedPosts.length > 0}
	<div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each displayedPosts as post (post.id)}
			<BlogCard {post} />
		{/each}
	</div>
{:else}
	<div class="py-12 text-center">
		<p class="text-lg text-slate-600">No blog posts available yet.</p>
	</div>
{/if}
