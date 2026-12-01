<script lang="ts">
	import { resolve } from "$app/paths";
	import { ArrowRight } from "@lucide/svelte";
	import HairTie from "#lib/HairTie.svelte";
	import { posts } from "#lib/posts.js";
	import { contact, projects, sites } from "#lib/site.js";

	const recentPosts = posts.slice(0, 5);
</script>

<HairTie />

<div class="flex min-h-dvh flex-col md:h-dvh md:flex-row">
	<aside
		class="flex shrink-0 flex-col gap-6 border-b border-miku-pink p-8 shadow-lg md:w-85 md:overflow-y-auto md:border-r md:border-b-0"
	>
		<header>
			<h1 class="mb-4">
				<span class="text-miku-pink">Hi</span>, I'm <span class="text-miku-teal">Martin</span>
			</h1>
			<p>
				A Swedish full-stack developer, Computer Science graduate, and <span
					title="can't you tell?"
					class="cursor-help"
				>
					certified
				</span> Miku enjoyer.
			</p>
		</header>

		<nav aria-labelledby="sites-heading" class="bg-black/50">
			<h2 id="sites-heading" class="text-sm tracking-widest text-subtle uppercase">Services</h2>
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
									<span class="block text-sm text-subtle">{site.description}</span>
								{/if}
							</span>
							<ArrowRight
								class="size-5 shrink-0 text-subtle transition group-hover:translate-x-1 group-hover:text-miku-pink"
								aria-hidden="true"
							/>
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<section aria-labelledby="contact-heading" class="bg-black/50">
			<h2 id="contact-heading" class="mb-2 text-sm tracking-widest text-subtle uppercase">
				Reach out
			</h2>
			<ul class="flex flex-col gap-1">
				{#each contact as item (item.url)}
					<li class="flex justify-between gap-4">
						<span class="text-subtle">{item.title}</span>
						<a href={item.url} rel="external">{item.description ?? item.title}</a>
					</li>
				{/each}
			</ul>
		</section>
	</aside>

	<main class="dot-grid flex flex-1 flex-col md:min-h-0">
		<div class="flex flex-1 flex-col p-8 md:min-h-0 md:overflow-y-auto">
			<section aria-labelledby="projects-heading">
				<h2 id="projects-heading" class="mb-4">Projects</h2>
				<ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
					{#each projects as project (project.name)}
						<li
							class="group relative flex flex-col gap-2 rounded border border-white/15 bg-black/60 p-4 transition hover:border-miku-teal"
						>
							<div class="flex items-baseline justify-between gap-4">
								<h3 class="text-xl">
									<a
										href={project.url}
										rel="external"
										class="no-underline after:absolute after:-inset-px after:z-10 after:rounded"
									>
										{project.name}
									</a>
								</h3>
								{#if project.language}
									<span class="shrink-0 text-sm text-subtle">{project.language}</span>
								{/if}
							</div>
							<p class="text-subtle">{project.description}</p>
							<ArrowRight
								class="mt-auto size-5 shrink-0 self-end text-subtle transition group-hover:translate-x-1 group-hover:text-miku-pink"
								aria-hidden="true"
							/>
						</li>
					{/each}
				</ul>
			</section>

			{#if recentPosts.length}
				<section aria-labelledby="posts-heading" class="mt-8">
					<h2 id="posts-heading" class="mb-4">Posts</h2>
					<ul class="flex flex-col gap-2">
						{#each recentPosts as post (post.slug)}
							<li class="flex gap-4">
								<time datetime={post.created} class="shrink-0 text-subtle tabular-nums">
									{post.created}
								</time>
								<a href={resolve("/blog/[slug]", { slug: post.slug })}>{post.title}</a>
							</li>
						{/each}
					</ul>
				</section>
			{/if}

			<section aria-labelledby="music-heading" class="mt-8">
				<h2 id="posts-heading" class="mb-6">Vocaloid</h2>
				<iframe
					title="Apple Music Embed: Vocaloid"
					allow="autoplay *; encrypted-media *;"
					frameborder="0"
					height="450"
					style="width:100%;overflow:hidden;background:transparent;"
					sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
					src="https://embed.music.apple.com/se/playlist/vocaloid/pl.u-76oNkmpuW9dKXe2?l=en&theme=dark"
				></iframe>
			</section>
		</div>
		<footer
			class="flex shrink-0 flex-col items-center justify-between bg-linear-to-t from-miku-teal/10 to-transparent px-8 py-4 text-sm text-subtle sm:flex-row"
		>
			<p>
				Last updated {__BUILD_DATE__}
			</p>
			<p class="group">
				Made with <span class="transition-colors group-hover:text-red-400">&lt;3</span> in Sweden
			</p>
		</footer>
	</main>
</div>
