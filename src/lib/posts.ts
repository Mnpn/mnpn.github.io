export type PostMeta = { slug: string; title: string; created: string; updated?: string };

type Frontmatter = Omit<PostMeta, "slug">;

const metadata = import.meta.glob<Frontmatter>("./posts/*.svx", {
	eager: true,
	import: "metadata"
});

const slugOf = (path: string) =>
	path
		.split("/")
		.pop()!
		.replace(/^\d{4}-\d{2}-\d{2}-/, "")
		.replace(/\.svx$/, "");

/** All posts, newest first */
export const posts: PostMeta[] = Object.entries(metadata)
	.map(([path, meta]) => ({ ...meta, slug: slugOf(path) }))
	.sort((a, b) => b.created.localeCompare(a.created));
