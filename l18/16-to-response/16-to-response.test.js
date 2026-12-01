const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/16-to-response] ফল: toResponse(() => [\"বাজার\", \"রান্না\"])", () => {
  assert.strictEqual(evalIn(F("respond.js"), "JSON.stringify(toResponse(() => [\"বাজার\", \"রান্না\"]))").value, "{\"status\":200,\"body\":[\"বাজার\",\"রান্না\"]}", "`JSON.stringify(toResponse(() => [\"বাজার\", \"রান্না\"]))` → আশা ছিল \"{\\\"status\\\":200,\\\"body\\\":[\\\"বাজার\\\",\\\"রান্না\\\"]}\"");
});
test("[l18/16-to-response] ফল: toResponse(() => { throw new ValidationError(\"নাম খালি\"); })", () => {
  assert.strictEqual(evalIn(F("respond.js"), "JSON.stringify(toResponse(() => { throw new ValidationError(\"নাম খালি\"); }))").value, "{\"status\":400,\"body\":\"নাম খালি\"}", "`JSON.stringify(toResponse(() => { throw new ValidationError(\"নাম খালি\"); }))` → আশা ছিল \"{\\\"status\\\":400,\\\"body\\\":\\\"নাম খালি\\\"}\"");
});
test("[l18/16-to-response] ফল: toResponse(() => { throw new NotFoundError(\"id 9 নেই\"); })", () => {
  assert.strictEqual(evalIn(F("respond.js"), "JSON.stringify(toResponse(() => { throw new NotFoundError(\"id 9 নেই\"); }))").value, "{\"status\":404,\"body\":\"id 9 নেই\"}", "`JSON.stringify(toResponse(() => { throw new NotFoundError(\"id 9 নেই\"); }))` → আশা ছিল \"{\\\"status\\\":404,\\\"body\\\":\\\"id 9 নেই\\\"}\"");
});
test("[l18/16-to-response] ফল: toResponse(() => { null.title; })", () => {
  assert.strictEqual(evalIn(F("respond.js"), "JSON.stringify(toResponse(() => { null.title; }))").value, "{\"status\":500,\"body\":\"ভেতরে সমস্যা হয়েছে\"}", "`JSON.stringify(toResponse(() => { null.title; }))` → আশা ছিল \"{\\\"status\\\":500,\\\"body\\\":\\\"ভেতরে সমস্যা হয়েছে\\\"}\"");
});
test("[l18/16-to-response] ফল: new NotFoundError(\"x\").name", () => {
  assert.strictEqual(evalIn(F("respond.js"), "new NotFoundError(\"x\").name").value, "NotFoundError", "`new NotFoundError(\"x\").name` → আশা ছিল \"NotFoundError\"");
});
test("[l18/16-to-response] ফল: new ValidationError(\"x\") instanceof Error", () => {
  assert.strictEqual(evalIn(F("respond.js"), "new ValidationError(\"x\") instanceof Error").value, true, "`new ValidationError(\"x\") instanceof Error` → আশা ছিল true");
});
