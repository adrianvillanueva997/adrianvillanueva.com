import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "dist";
const origin = "https://adrianvillanueva.com";
const identity = JSON.parse(readFileSync("src/data/identity.v1.json", "utf8"));
assert.deepEqual(JSON.parse(readFileSync(join(root, "identity/v1.json"), "utf8")), identity);
const routes = ["", "about", "contact", "now", "projects", "resume", "writing", "music", "uses"];
function htmlAt(route) {
	const path = join(root, route, "index.html");
	const fallback = join(root, `${route}.html`);
	return readFileSync(existsSync(path) ? path : fallback, "utf8");
}
function attr(tag, name) {
	return tag?.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
}
function meta(html, name) {
	return attr([...html.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]).find(tag => attr(tag, "name") === name || attr(tag, "property") === name), "content");
}
function sitemapLocs(xml) {
	return [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(m => m[1].trim());
}
const sitemap = readdirSync(root).filter(name => /^sitemap-\d+\.xml$/.test(name)).map(name => readFileSync(join(root, name), "utf8")).join("\n");
assert.ok(
	sitemapLocs(sitemap).some(loc => {
		try {
			return new URL(loc).origin === origin;
		} catch {
			return false;
		}
	}),
	"Missing production sitemap entries",
);
for (const route of routes) {
	const html = htmlAt(route);
	const canonical = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]).find(tag => attr(tag, "rel") === "canonical");
	const expected = `${origin}/${route ? route + "/" : ""}`;
	assert.equal(attr(canonical, "href"), expected, `Canonical: ${route}`);
	assert.ok(meta(html, "description"), `Description: ${route}`);
	assert.equal(meta(html, "og:site_name"), identity.person.name);
	const image = new URL(meta(html, "og:image"));
	assert.equal(image.origin, origin);
	const png = readFileSync(join(root, decodeURIComponent(image.pathname)));
	assert.equal(png.readUInt32BE(16), 1200, `OG width: ${route}`);
	assert.equal(png.readUInt32BE(20), 630, `OG height: ${route}`);
	const graph = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m => JSON.parse(m[1])).find(data => data["@graph"]);
	assert.ok(graph, `Identity graph: ${route}`);
	assert.equal(graph["@graph"].filter(node => node["@type"] === "WebSite").length, 1);
	const person = graph["@graph"].find(node => node["@id"] === identity.person.id);
	assert.equal(person?.name, identity.person.name);
	assert.deepEqual(person?.sameAs, [identity.person.profiles.github, identity.person.profiles.linkedin]);
}
for (const route of ["blog", "404", "404.html", "photography"]) {
	assert.ok(!sitemap.includes(`<loc>${origin}/${route}/</loc>`) && !sitemap.includes(`<loc>${origin}/${route}</loc>`), `Unexpected sitemap URL: ${route}`);
}
assert.ok(meta(readFileSync(join(root, "404.html"), "utf8"), "robots")?.includes("noindex"));
console.log("Verified canonical URLs, identity graphs, social card dimensions and sitemap exclusions.");
