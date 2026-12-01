const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/01-hello] app.js নিজের নাম আর তিনটা কাজ দেখায়", () => {
  const r = runsClean(F("app.js"));
  assert.ok(r.lines.length >= 4, `অন্তত 4টা লাইন লাগবে, এসেছে ${r.lines.length}টা। প্রতিটা কাজের জন্য আলাদা console.log লেখো।`);
});
