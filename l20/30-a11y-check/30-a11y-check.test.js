const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/30-a11y-check] উত্তরগুলো মেলে", () => {
  assert.deepStrictEqual(answers(F("answers.txt")), ["ভুল", "ঠিক", "ভুল", "ঠিক", "ঠিক", "ভুল", "ঠিক"], "click-এর জিনিস button; বদলানো লেখা aria-live; outline রাখো; রঙের সাথে লেখাও; ভুলের message জোড়া আর focus।");
});
