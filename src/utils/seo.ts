import { PERSON, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "../consts.ts";

export function canonicalPath(path: string): string {
	const normalized = path.replace(/\/+$/, "");
	if (normalized === "/blog") return "/writing/";
	return normalized ? `${normalized}/` : "/";
}

export function serializeJsonLd(value: unknown): string {
	return (JSON.stringify(value) ?? "null").replace(/</g, "\\u003c");
}

type Page = {
	path: string;
	title: string;
	description: string;
	image: string;
	article?: { publishedTime?: string; modifiedTime?: string; author?: string; tags?: string[] };
};

export function buildIdentityGraph({ path, title, description, image, article }: Page) {
	const home = `${SITE_URL}/`;
	const personId = PERSON.id;
	const websiteId = `${home}#website`;
	const url = new URL(canonicalPath(path), home).href;
	const person = {
		"@type": "Person",
		"@id": personId,
		name: PERSON.name,
		alternateName: PERSON.alternateName,
		url: PERSON.url,
		jobTitle: PERSON.jobTitle,
		description: SITE_DESCRIPTION,
		sameAs: [PERSON.profiles.github, PERSON.profiles.linkedin],
	};
	const website = {
		"@type": "WebSite",
		"@id": websiteId,
		url: home,
		name: SITE_TITLE,
		description: SITE_DESCRIPTION,
		inLanguage: "en",
		publisher: { "@id": personId },
	};
	const page = {
		"@type": article ? "BlogPosting" : path === "/about/" ? "ProfilePage" : path === "/writing/" || path === "/projects/" ? "CollectionPage" : path === "/contact/" ? "ContactPage" : "WebPage",
		"@id": `${url}#webpage`,
		url,
		name: title,
		description,
		inLanguage: "en",
		isPartOf: { "@id": websiteId },
		...(article ? {
			headline: title,
			image,
			datePublished: article.publishedTime,
			dateModified: article.modifiedTime,
			author: { "@id": personId },
			keywords: article.tags,
		} : path === "/about/" || path === "/" ? { mainEntity: { "@id": personId } } : { about: { "@id": personId } }),
	};
	return { "@context": "https://schema.org", "@graph": [person, website, page] };
}
