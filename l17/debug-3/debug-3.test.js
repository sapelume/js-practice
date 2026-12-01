const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/debug-3] চালালে: node todo.js add বাজার করা --urgent", () => {
  const r = runArgs(F("todo.js"), ["add", "বাজার", "করা", "--urgent"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["যোগ হলো: বাজার করা (জরুরি)"], "node todo.js add বাজার করা --urgent: output মেলেনি");
});
test("[l17/debug-3] চালালে: node todo.js add \"ঘর মোছা\"", () => {
  const r = runArgs(F("todo.js"), ["add", "ঘর মোছা"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["যোগ হলো: ঘর মোছা"], "node todo.js add \"ঘর মোছা\": output মেলেনি");
});
test("[l17/debug-3] চালালে: node todo.js done 2", () => {
  const r = runArgs(F("todo.js"), ["done", "2"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["শেষ: বিল দেওয়া"], "node todo.js done 2: output মেলেনি");
});
test("[l17/debug-3] চালালে: node todo.js done 9", () => {
  const r = runArgs(F("todo.js"), ["done", "9"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["খুঁজে পাইনি"], "node todo.js done 9: output মেলেনি");
});
