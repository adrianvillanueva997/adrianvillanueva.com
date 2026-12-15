export const SITE_TITLE = "Adrian Villanueva Martinez";
export const SITE_DESCRIPTION =
	"Software engineer in Tokyo working on data infrastructure, distributed systems, developer tooling and reliable platforms.";
export const SITE_URL = "https://adrianvillanueva.com";
export const SITE_HOME_TITLE = "Adrian Villanueva Martinez | Software Engineer";
export const SITE_AUTHOR = "Adrian Villanueva Martinez";
export const SITE_KEYWORDS = [
	"Software Engineer",
	"Cloud Native",
	"Data Engineering",
	"MLOps",
	"Data Platforms",
	"Tokyo",
	"Full Stack Developer",
	"DevOps",
];

// Hero section content
export const HERO_TITLE = "SOFTWARE ENGINEER";
export const HERO_TAGLINE =
	"I’m a software engineer specializing in data infrastructure and systems. Always interested in a good problem to solve.";

// Navigation — flat links or dropdown groups with children
export type NavItem =
	| { label: string; href: string }
	| { label: string; children: { label: string; href: string }[] };

export const NAV_ITEMS: NavItem[] = [
	{ label: "Writing", href: "/writing/" },
	{ label: "Projects", href: "/projects" },
	{
		label: "Personal",
		children: [
			{ label: "Now", href: "/now" },
			{ label: "Uses", href: "/uses" },
			{ label: "Music", href: "/music" },
		],
	},
	{ label: "Contact", href: "/contact" },
	{ label: "Resume", href: "/resume" },
	{ label: "Photography", href: "https://avm.photography" },
	{ label: "Digital Garden", href: "https://brain.adrianvillanueva.com" },
];

export const SOCIAL_LINKS = {
	github: "https://github.com/adrianvillanueva997",
	linkedin: "https://www.linkedin.com/in/adrian-villanueva-martinez/",
	email: "adrian.villanueva.martinez@outlook.com",
};
