const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/08-tickets] ফল: capacity 10: sell(4), sell(7), sell(6), তারপর remaining()", () => {
  assert.strictEqual(evalIn(F("tickets.js"), "(() => { const t = new Tickets(10); return [t.sell(4), t.sell(7), t.sell(6), t.remaining()].join(\",\"); })()").value, "true,false,true,0", "`(() => { const t = new Tickets(10); return [t.sell(4), t.sell(7), t.sell(6), t.remaining()].join(\",\"); })()` → আশা ছিল \"true,false,true,0\"");
});
test("[l17/08-tickets] ফল: ভুল সংখ্যা: sell(0), sell(2.5), sell(-1), remaining()", () => {
  assert.strictEqual(evalIn(F("tickets.js"), "(() => { const t = new Tickets(5); return [t.sell(0), t.sell(2.5), t.sell(-1), t.remaining()].join(\",\"); })()").value, "false,false,false,5", "`(() => { const t = new Tickets(5); return [t.sell(0), t.sell(2.5), t.sell(-1), t.remaining()].join(\",\"); })()` → আশা ছিল \"false,false,false,5\"");
});
test("[l17/08-tickets] ফল: বাইরে থেকে দেখা ঘর", () => {
  assert.strictEqual(evalIn(F("tickets.js"), "Object.keys(new Tickets(3)).join(\",\")").value, "capacity", "`Object.keys(new Tickets(3)).join(\",\")` → আশা ছিল \"capacity\"");
});
test("[l17/08-tickets] code-এর নিয়ম: বিক্রির সংখ্যা private #sold-এ রাখো।", () => {
  assert.match(source(F("tickets.js")), /#sold/, "বিক্রির সংখ্যা private #sold-এ রাখো।");
});
