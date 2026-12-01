const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/mc2-notes] চালালে: node notes.js add \"ডাক্তারের সময় নেওয়া\"", () => {
  const r = runArgs(F("notes.js"), ["add", "ডাক্তারের সময় নেওয়া"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["নোট যোগ হলো: ডাক্তারের সময় নেওয়া"], "node notes.js add \"ডাক্তারের সময় নেওয়া\": output মেলেনি");
});
test("[l17/mc2-notes] চালালে: node notes.js list", () => {
  const r = runArgs(F("notes.js"), ["list"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["1. দুধ আনা", "2. বিল দেওয়া"], "node notes.js list: output মেলেনি");
});
test("[l17/mc2-notes] চালালে: node notes.js count", () => {
  const r = runArgs(F("notes.js"), ["count"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["2"], "node notes.js count: output মেলেনি");
});
test("[l17/mc2-notes] চালালে: node notes.js remove 1", () => {
  const r = runArgs(F("notes.js"), ["remove", "1"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["চেনা command: add, list, count"], "node notes.js remove 1: output মেলেনি");
});
test("[l17/mc2-notes] চালালে: node notes.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("notes.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["চেনা command: add, list, count"], "node notes.js (কিছু না দিয়ে): output মেলেনি");
});
