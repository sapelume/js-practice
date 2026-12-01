const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l13/mc3-limiter] ফল: makeLimiter(3) পাঁচবার", () => {
  assert.strictEqual(evalIn(F("limiter.js"), "(() => { const allow = makeLimiter(3); return [allow(), allow(), allow(), allow(), allow()].join(\",\"); })()").value, "true,true,true,false,false", "`(() => { const allow = makeLimiter(3); return [allow(), allow(), allow(), allow(), allow()].join(\",\"); })()` → আশা ছিল \"true,true,true,false,false\"");
});
test("[l13/mc3-limiter] ফল: দুটো আলাদা limiter", () => {
  assert.strictEqual(evalIn(F("limiter.js"), "(() => { const a = makeLimiter(1); const b = makeLimiter(1); a(); return [a(), b()].join(\",\"); })()").value, "false,true", "`(() => { const a = makeLimiter(1); const b = makeLimiter(1); a(); return [a(), b()].join(\",\"); })()` → আশা ছিল \"false,true\"");
});
test("[l13/mc3-limiter] ফল: makeLimiter(0)", () => {
  assert.strictEqual(evalIn(F("limiter.js"), "(() => { const z = makeLimiter(0); return String(z()); })()").value, "false", "`(() => { const z = makeLimiter(0); return String(z()); })()` → আশা ছিল \"false\"");
});
