import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("PR builds cancel only older runs of the same PR", () => {
	const workflow = readFileSync(".github/workflows/pull_request.yml", "utf8");
	assert.match(
		workflow,
		/^concurrency:\n {2}group: \${{ github\.workflow }}-pr-\${{ github\.event\.pull_request\.number }}\n {2}cancel-in-progress: true$/m,
	);
	assert.match(workflow, /^ {2}pull_request:\n {4}branches:\n {6}- master$/m);
	assert.match(workflow, /^ {2}build:\n {4}runs-on: ubuntu-latest$/m);
});
