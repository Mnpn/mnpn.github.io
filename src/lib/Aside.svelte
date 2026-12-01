<script lang="ts">
	import type { Snippet } from "svelte";

	let {
		type = "note",
		date,
		children
	}: { type?: string; date?: string; children: Snippet } = $props();

	const colours: Record<string, string> = {
		update: "border-l-green-500 [&>span]:text-green-500",
		warning: "border-l-orange-400 [&>span]:text-orange-400",
		disclaimer: "border-l-red-600 [&>span]:text-red-600",
		"fun-fact": "border-l-sky-500 [&>span]:text-sky-500"
	};
	const label = $derived(type.charAt(0).toUpperCase() + type.slice(1));
</script>

<aside
	class="mt-2 rounded border border-l-4 border-white/15 bg-white/5 p-4 {colours[type] ??
		'border-l-gray-500'}"
>
	{#if type !== "note"}<span class="font-bold">
			{label}{#if date}, {date}{/if}
		</span>:{/if}
	{@render children()}
</aside>
