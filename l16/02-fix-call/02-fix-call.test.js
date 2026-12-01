const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/02-fix-call] ফল: shout([\"বাজার\", \"রান্না\"])", () => {
  assert.strictEqual(evalIn(F("callnow.js"), "JSON.stringify(shout([\"বাজার\", \"রান্না\"]))").value, "[\"বাজার!\",\"রান্না!\"]", "`JSON.stringify(shout([\"বাজার\", \"রান্না\"]))` → আশা ছিল \"[\\\"বাজার!\\\",\\\"রান্না!\\\"]\"");
});
test("[l16/02-fix-call] ফল: shout([])", () => {
  assert.strictEqual(evalIn(F("callnow.js"), "JSON.stringify(shout([]))").value, "[]", "`JSON.stringify(shout([]))` → আশা ছিল \"[]\"");
});
