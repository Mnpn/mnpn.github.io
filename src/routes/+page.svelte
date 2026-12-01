<script lang="ts">
	import { resolve } from "$app/paths";
	import { ArrowRight } from "@lucide/svelte";
	import { posts } from "#lib/posts.js";
	import { contact, projects, sites } from "#lib/site.js";

	const recentPosts = posts.slice(0, 5);
</script>

<div class="flex min-h-dvh flex-col md:flex-row">
	<aside
		class="flex shrink-0 flex-col gap-10 border-b border-white/15 p-8 md:w-80 md:border-r md:border-b-0"
	>
		<header>
			<h1>
				<span class="text-miku-pink">Hi</span>, I'm <span class="text-miku-teal">Martin</span>
			</h1>
		</header>

		<nav aria-labelledby="sites-heading">
			<h2 id="sites-heading" class="mb-3 text-sm tracking-widest text-white/50 uppercase">Sites</h2>
			<ul class="-mx-3 flex flex-col gap-1">
				{#each sites as site (site.url)}
					<li>
						<a
							href={site.url}
							rel="external"
							class="group flex items-center gap-4 rounded px-3 py-2 no-underline hover:bg-white/10"
						>
							<span class="flex-1">
								<span class="block">{site.title}</span>
								{#if site.description}
									<span class="block text-sm text-white/60">{site.description}</span>
								{/if}
							</span>
							<ArrowRight
								class="size-5 shrink-0 text-white/40 transition group-hover:translate-x-1 group-hover:text-miku-pink"
								aria-hidden="true"
							/>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<section aria-labelledby="contact-heading">
			<h2 id="contact-heading" class="mb-3 text-sm tracking-widest text-white/50 uppercase">
				Contact
			</h2>
			<ul class="flex flex-col gap-1">
				{#each contact as item (item.url)}
					<li class="flex justify-between gap-4">
						<span class="text-white/60">{item.title}</span>
						<a href={item.url} rel="external">{item.description ?? item.title}</a>
					</li>
				{/each}
			</ul>
		</section>
	</aside>

	<main class="dot-grid flex-1 p-8">
		<section aria-labelledby="projects-heading">
			<h2 id="projects-heading" class="mb-6">Projects</h2>
			<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
				{#each projects as project (project.name)}
					<li
						class="relative flex flex-col gap-2 rounded border border-white/15 bg-black/60 p-4 transition hover:border-miku-teal"
					>
						<h3 class="text-xl">
							<a
								href={project.url}
								rel="external"
								class="no-underline after:absolute after:inset-0"
							>
								{project.name}
							</a>
						</h3>
						<p class="text-white/70">{project.description}</p>
						{#if project.language}
							<p class="mt-auto text-sm text-white/40">{project.language}</p>
						{/if}
					</li>
				{/each}
			</ul>
		</section>

		{#if recentPosts.length}
			<section aria-labelledby="posts-heading" class="mt-12">
				<h2 id="posts-heading" class="mb-6">Recent posts</h2>
				<ul class="flex flex-col gap-2">
					{#each recentPosts as post (post.slug)}
						<li class="flex gap-4">
							<time datetime={post.created} class="shrink-0 text-white/40 tabular-nums">
								{post.created}
							</time>
							<a href={resolve("/blog/[slug]", { slug: post.slug })}>{post.title}</a>
						</li>
					{/each}
				</ul>
			</section>
		{/if}
	</main>
</div>
