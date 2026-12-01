const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/12-shapes] ফল: new Rectangle(4, 2.5).describe()", () => {
  assert.strictEqual(evalIn(F("shapes.js"), "new Rectangle(4, 2.5).describe()").value, "আয়তক্ষেত্র: 10", "`new Rectangle(4, 2.5).describe()` → আশা ছিল \"আয়তক্ষেত্র: 10\"");
});
test("[l17/12-shapes] ফল: new Circle(1).describe()", () => {
  assert.strictEqual(evalIn(F("shapes.js"), "new Circle(1).describe()").value, "বৃত্ত: 3.14", "`new Circle(1).describe()` → আশা ছিল \"বৃত্ত: 3.14\"");
});
test("[l17/12-shapes] ফল: new Shape(\"ফাঁকা\").describe()", () => {
  assert.strictEqual(evalIn(F("shapes.js"), "new Shape(\"ফাঁকা\").describe()").value, "ফাঁকা: 0", "`new Shape(\"ফাঁকা\").describe()` → আশা ছিল \"ফাঁকা: 0\"");
});
test("[l17/12-shapes] ফল: [new Rectangle(2, 3), new Circle(2)].map((s) => s.describe()).join(\" |", () => {
  assert.strictEqual(evalIn(F("shapes.js"), "[new Rectangle(2, 3), new Circle(2)].map((s) => s.describe()).join(\" | \")").value, "আয়তক্ষেত্র: 6 | বৃত্ত: 12.57", "`[new Rectangle(2, 3), new Circle(2)].map((s) => s.describe()).join(\" | \")` → আশা ছিল \"আয়তক্ষেত্র: 6 | বৃত্ত: 12.57\"");
});
test("[l17/12-shapes] ফল: new Circle(3) instanceof Shape", () => {
  assert.strictEqual(evalIn(F("shapes.js"), "new Circle(3) instanceof Shape").value, true, "`new Circle(3) instanceof Shape` → আশা ছিল true");
});
test("[l17/12-shapes] code-এর নিয়ম: Circle Shape থেকে extends করবে।", () => {
  assert.match(source(F("shapes.js")), /class\s+Circle\s+extends\s+Shape/, "Circle Shape থেকে extends করবে।");
});
