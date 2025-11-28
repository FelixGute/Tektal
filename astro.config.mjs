import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import react from "@astrojs/react";
import starlightImageZoom from "starlight-image-zoom";
import starlightSidebarTopics from "starlight-sidebar-topics";
import { prog1 } from "./src/sidebars/astro.prog1";
import { prog2 } from "./src/sidebars/astro.prog2";

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: "Tektal",
			defaultLocale: "sv",
			social: [
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/withastro/starlight",
				},
			],
			plugins: [
				starlightSidebarTopics([prog1, prog2]),
				starlightImageZoom(),
			],
			customCss: [
				// Relative path to your custom CSS file
				"./src/styles/custom.css",
			],
			components: {
				// Override the default `Sidebar` component with a custom one.
				Sidebar: "./src/components/Sidebar.astro",
			},
		}),
		react(),
	],
	markdown: {},
});
