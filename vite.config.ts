import { page_data } from "@mdsvex/plugin-page-data";
import { citations } from "@mdsvex/plugin-citations";
import { external_links } from "@mdsvex/plugin-external-links";
import { toc } from "@mdsvex/plugin-toc";
import { anchors } from "@mdsvex/plugin-anchors";
import { figures } from "@mdsvex/plugin-figures";
import { code_blocks } from "@mdsvex/plugin-code-blocks";
import { callouts } from "@mdsvex/plugin-callouts";
import { mdsvex } from "mdsvex";
import tailwindcss from "@tailwindcss/vite";
import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

const now = new Date();
const day = now.getDate();
const suffix = ((day < 11 || day > 13) && ["th", "st", "nd", "rd"][day % 10]) || "th";
const buildDate = `${now.toLocaleString("en-US", { month: "long" })} ${day}${suffix}, ${now.getFullYear()}`;

export default defineConfig({
	define: { __BUILD_DATE__: JSON.stringify(buildDate) },
	plugins: [
		mdsvex({
			heading_ids: true,
			unwrap_images: true,
			plugins: [
				callouts(),
				code_blocks(),
				figures(),
				anchors(),
				toc(),
				external_links(),
				citations(),
				page_data()
			]
		}),
		tailwindcss(),
		sveltekit({
			extensions: [".svelte", ".svx"],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes("node_modules") ? undefined : true
			},
			adapter: adapter()
		})
	]
});
