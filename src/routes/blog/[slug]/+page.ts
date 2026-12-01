import { error } from "@sveltejs/kit";
import type { Component } from "svelte";
import type { EntryGenerator, PageLoad } from "./$types";

const files = import.meta.glob<Component>("/src/lib/posts/*.svx", { import: "default" });

const slugOf = (path: string) =>
	path
		.split("/")
		.pop()!
		.replace(/^\d{4}-\d{2}-\d{2}-/, "")
		.replace(/\.svx$/, "");

export const entries: EntryGenerator = () => Object.keys(files).map((p) => ({ slug: slugOf(p) }));

export const load: PageLoad = async ({ params }) => {
	const path = Object.keys(files).find((p) => slugOf(p) === params.slug);
	if (!path) error(404, "Post not found");
	return { content: await files[path]() };
};
