import assert from "node:assert/strict";
import { test } from "node:test";
import identity from "../src/data/identity.v1.json" with { type: "json" };
import { buildIdentityGraph, canonicalPath, serializeJsonLd } from "../src/utils/seo.ts";

const site = "https://adrianvillanueva.com/";
const page = { title: "Adrian Villanueva Martinez", description: "Software engineer", image: `${site}og/index.png` };

test("canonical paths consolidate the old writing index", () => {
	assert.equal(canonicalPath("/"), "/");
	assert.equal(canonicalPath("/blog"), "/writing/");
	assert.equal(canonicalPath("/blog/"), "/writing/");
	assert.equal(canonicalPath("/resume"), "/resume/");
});

test("one person and website identity are reused on all pages", () => {
	const home = buildIdentityGraph({ ...page, path: "/" })["@graph"];
	const about = buildIdentityGraph({ ...page, path: "/about/" })["@graph"];
	assert.equal(home[0]["@id"], `${site}#person`);
	assert.equal(home[1]["@id"], `${site}#website`);
	assert.deepEqual(home.slice(0, 2), about.slice(0, 2));
	assert.equal(about[2]["@type"], "ProfilePage");
	assert.deepEqual(about[2].mainEntity, { "@id": `${site}#person` });
	assert.deepEqual(home[0].sameAs, [
		"https://github.com/adrianvillanueva997",
		"https://www.linkedin.com/in/adrian-villanueva-martinez/",
	]);
});

test("JSON-LD escapes script-like content", () => {
	const graph = { description: "</script><script>example</script>" };
	const serialized = serializeJsonLd(graph);
	assert.ok(!serialized.includes("<"));
	assert.deepEqual(JSON.parse(serialized), graph);
});


test("public identity document is the canonical person source", () => {
	const { person, schemaVersion, revision } = identity;
	assert.equal(schemaVersion, 1);
	assert.ok(Number.isSafeInteger(revision) && revision > 0);
	assert.equal(person.id, new URL("#person", person.url).href);
	const graph = buildIdentityGraph({ ...page, path: "/about/" })["@graph"];
	assert.equal(graph[0]["@id"], person.id);
	assert.equal(graph[0].name, person.name);
	assert.equal(graph[0].jobTitle, person.jobTitle);
	assert.equal(graph[0].alternateName, person.alternateName);
	assert.deepEqual(graph[0].sameAs, [person.profiles.github, person.profiles.linkedin]);
});
