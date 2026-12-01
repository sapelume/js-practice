const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/16-names] file চলে আর অন্তত তিনটা লাইন দেখায়", () => {
  const r = runsClean(F("names.js"));
  assert.ok(r.lines.length >= 3, "তিনটা জিনিসই দেখাও।");
  assert.doesNotMatch(source(F("names.js")), /\b(let|const)\s+[a-z]\s*=/, "এক অক্ষরের নাম নয়।");
});
