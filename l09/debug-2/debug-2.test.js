const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, source, answers } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l09/debug-2] output মেলে", () => {
  expectLines(F("menu-board.js"), ["রিনার রান্নাঘর", "আজ: মুরগি ভাত", "দাম: 120 টাকা"]);
});
