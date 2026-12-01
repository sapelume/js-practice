const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/10-boxes] output মেলে", () => {
  expectLines(F("boxes.js"), ["এক বক্সের দাম: 120 টাকা", "বিক্রি: 15 বক্স"]);
});
test("[l09/10-boxes] const/let ঠিক, আর 15 হিসাব থেকে", () => {
  const s = source(F("boxes.js"));
  assert.match(s, /const\s+pricePerBox\s*=\s*120/, "pricePerBox const দিয়ে।");
  assert.match(s, /let\s+soldBoxes\s*=\s*0/, "soldBoxes শুরু হবে let দিয়ে, 0 থেকে।");
  assert.ok((s.match(/soldBoxes\s*=\s*soldBoxes\s*\+/g) || []).length >= 3, "তিনবার soldBoxes = soldBoxes + … লাগবে।");
});
