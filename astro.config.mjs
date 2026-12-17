import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import d2 from "astro-d2";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import robotsTxt from "astro-robots-txt";
import { pluginLanguageBadge } from "expressive-code-language-badge";
import compression from "vite-plugin-compression";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
// https://astro.build/config
export default defineConfig({
	build: {
		assets: "static/assets",
	},
	site: "https://adrianvillanueva.com",
	redirects: {
		"/photography": "https://avm.photography",
	},

	integrations: [
		expressiveCode(),
		mdx(),
		sitemap({
			filter: (page) => {
				const path = new URL(page).pathname.replace(/\/$/, "");
				return !["/404", "/404.html", "/blog", "/photography"].includes(path) && !path.startsWith("/og/");
			},
		}),
		d2({ output: "static/diagrams" }),
		robotsTxt(),
		icon(),
	],
	vite: {
		plugins: [
			tailwindcss(),
			pluginLineNumbers(),
			pluginLanguageBadge(),
			compression({
				verbose: true,
				disable: false,
				threshold: 1024,
				algorithm: "gzip",
				ext: ".gz",
			}),
			ViteImageOptimizer(),
		],
	},
});
