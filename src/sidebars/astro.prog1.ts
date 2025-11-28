export const prog1 = {
	label: "Programmering 1",
	link: "/prog1/",
	icon: "open-book",
	items: [
		{ label: "Programmering 1", link: "prog1/" },
		{
			label: "Om kursen",
			autogenerate: {
				directory: "prog1/om-kursen",
			},
		},
		{
			label: "Referenser",
			collapsed: true,
			autogenerate: {
				directory: "prog1/referenser",
				collapsed: true,
			},
		},
		{
			label: "Kontrollsatser",
			collapsed: true,
			autogenerate: {
				directory: "prog1/kontrollsatser",
				collapsed: true,
			},
		},
		{
			label: "Iterationssatser",
			collapsed: true,
			autogenerate: {
				directory: "prog1/iterationssatser",
				collapsed: true,
			},
		},
		{
			label: "Arrayer",
			collapsed: true,
			autogenerate: {
				directory: "prog1/arrayer",
				collapsed: true,
			},
		},
	],
};

// export const sidebar = [
// 	{
// 		label: "Programmering 1",
// 		items: [
// 			{ label: "Introduktion", link: "prog1/" },
// 			{
// 				label: "Om kursen",
// 				autogenerate: {
// 					directory: "prog1/om-kursen",
// 				},
// 			},
// 			{
// 				label: "Referenser",
// 				collapsed: true,
// 				autogenerate: {
// 					directory: "prog1/referenser",
// 					collapsed: true,
// 				},
// 			},
// 			{
// 				label: "Kontrollsatser",
// 				collapsed: true,
// 				autogenerate: {
// 					directory: "prog1/kontrollsatser",
// 					collapsed: true,
// 				},
// 			},
// 			{
// 				label: "Iterationssatser",
// 				collapsed: true,
// 				autogenerate: {
// 					directory: "prog1/iterationssatser",
// 					collapsed: true,
// 				},
// 			},
// 			{
// 				label: "Arrayer",
// 				collapsed: true,
// 				autogenerate: {
// 					directory: "prog1/arrayer",
// 					collapsed: true,
// 				},
// 			},
// 		],
// 	},
// 	{
// 		label: "Programmering 2",
// 		autogenerate: {
// 			directory: "prog2",
// 		},
// 		collapsed: true,
// 	},
// 	{
// 		label: "Webbutveckling 1",
// 		autogenerate: {
// 			directory: "webb1",
// 		},
// 		collapsed: true,
// 	},
// 	{
// 		label: "Webbutveckling 2",
// 		autogenerate: {
// 			directory: "webb2",
// 		},
// 		collapsed: true,
// 	},
// 	{
// 		label: "Digitalt Skapande",
// 		autogenerate: {
// 			directory: "webb2",
// 		},
// 		collapsed: true,
// 	},
// 	{
// 		label: "Dator- och Nätverksteknik",
// 		autogenerate: {
// 			directory: "daona",
// 		},
// 		collapsed: true,
// 	},
// ] satisfies StarlightUserConfig["sidebar"];
