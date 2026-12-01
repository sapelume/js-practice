const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l15/33-revive] ফল: প্রথম কাজের createdAt.getUTCFullYear()", () => {
  assert.strictEqual(evalIn(F("revive.js"), "loadTasks('[{\"title\":\"বাজার\",\"createdAt\":\"2026-12-01T10:00:00.000Z\"}]')[0].createdAt.getUTCFullYear()").value, 2026, "`loadTasks('[{\"title\":\"বাজার\",\"createdAt\":\"2026-12-01T10:00:00.000Z\"}]')[0].createdAt.getUTCFullYear()` → আশা ছিল 2026");
});
test("[l15/33-revive] ফল: typeof …createdAt.getTime (Date হলে function)", () => {
  assert.strictEqual(evalIn(F("revive.js"), "typeof loadTasks('[{\"title\":\"বাজার\",\"createdAt\":\"2026-12-01T10:00:00.000Z\"}]')[0].createdAt.getTime").value, "function", "`typeof loadTasks('[{\"title\":\"বাজার\",\"createdAt\":\"2026-12-01T10:00:00.000Z\"}]')[0].createdAt.getTime` → আশা ছিল \"function\"");
});
test("[l15/33-revive] ফল: createdAt ছাড়া কাজ", () => {
  assert.strictEqual(evalIn(F("revive.js"), "JSON.stringify(loadTasks('[{\"title\":\"রান্না\"}]'))").value, "[{\"title\":\"রান্না\"}]", "`JSON.stringify(loadTasks('[{\"title\":\"রান্না\"}]'))` → আশা ছিল \"[{\\\"title\\\":\\\"রান্না\\\"}]\"");
});
