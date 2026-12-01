const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/32-id-generator] ফল: একটা generator তিনবার", () => {
  assert.strictEqual(evalIn(F("ids.js"), "(() => { const next = makeIdGenerator(); return [next(), next(), next()].join(\",\"); })()").value, "1,2,3", "`(() => { const next = makeIdGenerator(); return [next(), next(), next()].join(\",\"); })()` → আশা ছিল \"1,2,3\"");
});
test("[l13/32-id-generator] ফল: দুটো আলাদা generator", () => {
  assert.strictEqual(evalIn(F("ids.js"), "(() => { const a = makeIdGenerator(); const b = makeIdGenerator(); a(); a(); return [a(), b(), a(), b()].join(\",\"); })()").value, "3,1,4,2", "`(() => { const a = makeIdGenerator(); const b = makeIdGenerator(); a(); a(); return [a(), b(), a(), b()].join(\",\"); })()` → আশা ছিল \"3,1,4,2\"");
});
test("[l13/32-id-generator] ফল: কারখানা যা ফেরত দেয়", () => {
  assert.strictEqual(evalIn(F("ids.js"), "typeof makeIdGenerator()").value, "function", "`typeof makeIdGenerator()` → আশা ছিল \"function\"");
});
