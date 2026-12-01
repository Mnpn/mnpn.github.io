export type Link = { title: string; url: string; description?: string };
export type Project = { name: string; url: string; description: string; language?: string };

export const sites: Link[] = [
	{
		title: "rfa.mnpn.dev",
		url: "https://rfa.mnpn.dev",
		description: "RSS feed generator for AniList"
	},
	{ title: "git.mnpn.dev", url: "https://git.mnpn.dev", description: "Personal source code" },
	{ title: "ig.mnpn.dev", url: "https://ig.mnpn.dev", description: "Discord Instagram embedder" },
	{ title: "share.mnpn.dev", url: "https://share.mnpn.dev", description: "Shared files" }
];

export const contact: Link[] = [
	{ title: "E-mail", url: "mailto:martin@mnpn.dev", description: "martin@mnpn.dev" },
	{ title: "GitHub", url: "https://github.com/Mnpn", description: "@Mnpn" },
	{ title: "Bluesky", url: "https://bsky.app/profile/mnpn.dev", description: "@mnpn.dev" },
	{ title: "Mastodon", url: "https://mstdn.jp/@mnpn", description: "@mnpn@mstdn.jp" },
	{ title: "AniList", url: "https://anilist.co/user/Mnpn", description: "Mnpn" }
];

export const projects: Project[] = [
	{
		name: "Azayaka",
		url: "https://github.com/Mnpn/Azayaka",
		language: "Swift",
		description: "Menu bar screen and audio recorder for macOS"
	},
	{
		name: "Urusai",
		url: "https://github.com/Mnpn/Urusai",
		language: "Swift",
		description: "Prevent Bluetooth devices from being set as inputs on macOS"
	},
	{
		name: "Taberu",
		url: "https://github.com/Mnpn/Taberu",
		language: "Swift",
		description: "RSS feed parser for macOS"
	},
	{
		name: "RSS for AniList",
		url: "https://rfa.mnpn.dev",
		language: "Swift",
		description: "Get RSS feeds from AniList profile activity"
	},
	{
		name: "ish.app",
		url: "https://github.com/ish-app/ish.app",
		language: "HTML",
		description: "The website for iSH, the Linux shell for iOS"
	},
	{
		name: "mnpn.dev",
		url: "https://github.com/Mnpn/Website",
		language: "HTML",
		description: "Does this website count?"
	},
	{
		name: "share.mnpn.dev",
		url: "https://github.com/Mnpn/Website",
		language: "JavaScript",
		description: "nginx auto/fancyindex theme for share.mnpn.dev"
	}
];
