const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/24-mini-cli] চালালে: node calc.js add 2 3", () => {
  const r = runArgs(F("calc.js"), ["add", "2", "3"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["5"], "node calc.js add 2 3: output মেলেনি");
});
test("[l17/24-mini-cli] চালালে: node calc.js sub 10 4", () => {
  const r = runArgs(F("calc.js"), ["sub", "10", "4"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["6"], "node calc.js sub 10 4: output মেলেনি");
});
test("[l17/24-mini-cli] চালালে: node calc.js mul 3 4", () => {
  const r = runArgs(F("calc.js"), ["mul", "3", "4"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["12"], "node calc.js mul 3 4: output মেলেনি");
});
test("[l17/24-mini-cli] চালালে: node calc.js div 8 2", () => {
  const r = runArgs(F("calc.js"), ["div", "8", "2"]);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["ব্যবহার: node calc.js <add|sub|mul> <a> <b>", "যেমন: node calc.js add 2 3"], "node calc.js div 8 2: output মেলেনি");
});
test("[l17/24-mini-cli] চালালে: node calc.js (কিছু না দিয়ে)", () => {
  const r = runArgs(F("calc.js"), []);
  assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
  assert.deepStrictEqual(r.lines, ["ব্যবহার: node calc.js <add|sub|mul> <a> <b>", "যেমন: node calc.js add 2 3"], "node calc.js (কিছু না দিয়ে): output মেলেনি");
});
