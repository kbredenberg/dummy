<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicText } from '@prismicio/svelte';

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
		post: BlogPostDocument;
		variant?: 'default' | 'compact';
	};

	const { post, variant = 'default' }: Props = $props();

	// Format the publication date
	const formattedDate = $derived(() => {
		if (!post.data.publication_date) return '';
		const date = new Date(post.data.publication_date);
		return date.toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	});
</script>

<article
	class="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
>
	<a href={`/blog/${post.uid}`} class="block">
		{#if isFilled.image(post.data.featured_image)}
			<div class="aspect-video overflow-hidden bg-slate-100">
				<PrismicImage
					field={post.data.featured_image}
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					class="h-full w-full object-cover transition-transform group-hover:scale-105"
				/>
			</div>
		{:else}
			<div class="aspect-video bg-slate-100"></div>
		{/if}

		<div class="flex flex-col gap-3 p-6">
			{#if variant === 'default'}
				<div class="flex items-center gap-2 text-sm text-slate-600">
					{#if post.data.author}
						<span>{post.data.author}</span>
					{/if}
					{#if post.data.author && post.data.publication_date}
						<span>•</span>
					{/if}
					{#if post.data.publication_date}
						<time datetime={post.data.publication_date}>{formattedDate()}</time>
					{/if}
				</div>
			{/if}

			<h3 class="text-xl font-semibold leading-tight text-slate-900 group-hover:text-blue-600">
				<PrismicText field={post.data.title} />
			</h3>

			{#if post.data.excerpt}
				<p class="line-clamp-3 text-slate-600">
					{post.data.excerpt}
				</p>
			{/if}

			{#if variant === 'compact' && post.data.publication_date}
				<time datetime={post.data.publication_date} class="text-sm text-slate-500">
					{formattedDate()}
				</time>
			{/if}
		</div>
	</a>
</article>
