import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { load } from "js-yaml";
test("case studies have unique anchors and evidence", () => {
	const { cases } = load(readFileSync("src/data/selected-work.yaml", "utf8")) as { cases: { id: string; title: string; problem: string; contribution: string; design: string; outcome: string; evidence: { href: string }[] }[] };
	assert.ok(cases.length > 0);
	assert.equal(new Set(cases.map(item => item.id)).size, cases.length);
	for (const item of cases) {
		assert.match(item.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		for (const field of [item.title, item.problem, item.contribution, item.design, item.outcome]) assert.ok(field.trim() && !field.includes("TODO"));
		assert.ok(item.evidence.length);
		for (const { href } of item.evidence) assert.ok(href.startsWith("https://") || (href.startsWith("/") && !href.startsWith("//")));
	}
});
test("graduation year matches the confirmed year in both sources", () => {
	const resume = load(readFileSync("src/data/resume.yaml", "utf8")) as { education: { institution: string; endDate: string }[] };
	assert.equal(resume.education.find(item => item.institution === "Universidad Europea de Madrid")?.endDate, "2021");
	assert.match(readFileSync("resume/modules_en/education.typ", "utf8"), /2015 – 2021/);
});
