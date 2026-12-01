const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/09-tdd-slug] ফল: slugify(\"Hello\")", () => {
  expectCall(F("slug.js"), "slugify", ["Hello"], "hello");
});
test("[l21/09-tdd-slug] ফল: slugify(\"Buy Milk Today\")", () => {
  expectCall(F("slug.js"), "slugify", ["Buy Milk Today"], "buy-milk-today");
});
test("[l21/09-tdd-slug] ফল: slugify(\"  Buy   Milk \")", () => {
  expectCall(F("slug.js"), "slugify", ["  Buy   Milk "], "buy-milk");
});
test("[l21/09-tdd-slug] ফল: slugify(\"Done, finally!\")", () => {
  expectCall(F("slug.js"), "slugify", ["Done, finally!"], "done-finally");
});
test("[l21/09-tdd-slug] ফল: slugify(\"Task Manager v2\")", () => {
  expectCall(F("slug.js"), "slugify", ["Task Manager v2"], "task-manager-v2");
});
test("[l21/09-tdd-slug] ফল: slugify(\"\")", () => {
  expectCall(F("slug.js"), "slugify", [""], "");
});
