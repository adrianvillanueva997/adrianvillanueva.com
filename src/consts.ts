import identity from "./data/identity.v1.json" with { type: "json" };

export const PERSON = identity.person;
export const SITE_TITLE = PERSON.name;
export const SITE_DESCRIPTION =
	"Software engineer in Tokyo sharing work on data infrastructure, systems and developer tools, alongside writing and personal interests.";
export const SITE_URL = PERSON.url.replace(/\/$/, "");
export const SITE_HOME_TITLE = `${PERSON.name} | ${PERSON.jobTitle}`;
export const SITE_AUTHOR = PERSON.name;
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
	github: PERSON.profiles.github,
	linkedin: PERSON.profiles.linkedin,
	email: "adrian.villanueva.martinez@outlook.com",
};
