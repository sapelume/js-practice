const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/mc2-notes] পরপর চালানো: notes file-এ থেকে যায়", () => {
  const file = path.join(tempDir(), "notes.json");
  const steps = [["list"], ["add", "দুধ", "আনা"], ["add", "বিল", "দেওয়া"], ["list"], ["clear"], ["list"]];
  const expected = [["কোনো নোট নেই"], ["যোগ হলো: দুধ আনা"], ["যোগ হলো: বিল দেওয়া"], ["1. দুধ আনা", "2. বিল দেওয়া"], ["2টা নোট মুছে ফেলা হলো"], ["কোনো নোট নেই"]];
  steps.forEach((args, i) => {
    const r = runArgs(F("notes.js"), args, { NOTES_FILE: file });
    assert.strictEqual(r.code, 0, "program error দিয়ে থেমেছে:\n" + r.err.split("\n").slice(0, 4).join("\n"));
    assert.deepStrictEqual(r.lines, expected[i], `node notes.js ${args.join(" ")} (ধাপ ${i + 1}): output মেলেনি`);
  });
});
