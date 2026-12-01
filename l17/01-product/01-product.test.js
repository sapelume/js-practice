const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/01-product] ফল: new Product(\"ডিম\", 12)", () => {
  assert.strictEqual(evalIn(F("product.js"), "JSON.stringify(new Product(\"ডিম\", 12))").value, "{\"name\":\"ডিম\",\"price\":12,\"inStock\":true}", "`JSON.stringify(new Product(\"ডিম\", 12))` → আশা ছিল \"{\\\"name\\\":\\\"ডিম\\\",\\\"price\\\":12,\\\"inStock\\\":true}\"");
});
test("[l17/01-product] ফল: new Product(\"চাল\", 80)", () => {
  assert.strictEqual(evalIn(F("product.js"), "JSON.stringify(new Product(\"চাল\", 80))").value, "{\"name\":\"চাল\",\"price\":80,\"inStock\":true}", "`JSON.stringify(new Product(\"চাল\", 80))` → আশা ছিল \"{\\\"name\\\":\\\"চাল\\\",\\\"price\\\":80,\\\"inStock\\\":true}\"");
});
test("[l17/01-product] ফল: typeof Product", () => {
  assert.strictEqual(evalIn(F("product.js"), "typeof Product").value, "function", "`typeof Product` → আশা ছিল \"function\"");
});
test("[l17/01-product] ফল: new Product(\"ডাল\", 95) instanceof Product", () => {
  assert.strictEqual(evalIn(F("product.js"), "new Product(\"ডাল\", 95) instanceof Product").value, true, "`new Product(\"ডাল\", 95) instanceof Product` → আশা ছিল true");
});
test("[l17/01-product] code-এর নিয়ম: Product একটা class হবে (object literal ন", () => {
  assert.match(source(F("product.js")), /class\s+Product/, "Product একটা class হবে (object literal নয়)।");
});
