const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/mc3-steps] ফল: তিন ধাপ, দ্বিতীয়টা ভাঙা: ফল | log", () => {
  assert.strictEqual(evalIn(F("steps.js"), "(() => { const log = []; const r = runSteps([{ name: \"ক\", run: () => 1 }, { name: \"খ\", run: () => { throw new Error(\"খ ভাঙা\"); } }, { name: \"গ\", run: () => 3 }], log); return JSON.stringify(r) + \" | \" + log.join(\", \"); })()").value, "{\"done\":[\"ক\"],\"failed\":{\"name\":\"খ\",\"message\":\"খ ভাঙা\"}} | শুরু ক, শেষ ক, শুরু খ, শেষ খ", "`(() => { const log = []; const r = runSteps([{ name: \"ক\", run: () => 1 }, { name: \"খ\", run: () => { throw new Error(\"খ ভাঙা\"); } }, { name: \"গ\", run: () => 3 }], log); return JSON.stringify(r) + \" | \" + log.join(\", \"); })()` → আশা ছিল \"{\\\"done\\\":[\\\"ক\\\"],\\\"failed\\\":{\\\"name\\\":\\\"খ\\\",\\\"message\\\":\\\"খ ভাঙা\\\"}} | শুরু ক, শেষ ক, শুরু খ, শেষ খ\"");
});
test("[l18/mc3-steps] ফল: সব ধাপ সফল", () => {
  assert.strictEqual(evalIn(F("steps.js"), "(() => { const log = []; const r = runSteps([{ name: \"ক\", run: () => 1 }, { name: \"খ\", run: () => 2 }], log); return JSON.stringify(r) + \" | \" + log.join(\", \"); })()").value, "{\"done\":[\"ক\",\"খ\"],\"failed\":null} | শুরু ক, শেষ ক, শুরু খ, শেষ খ", "`(() => { const log = []; const r = runSteps([{ name: \"ক\", run: () => 1 }, { name: \"খ\", run: () => 2 }], log); return JSON.stringify(r) + \" | \" + log.join(\", \"); })()` → আশা ছিল \"{\\\"done\\\":[\\\"ক\\\",\\\"খ\\\"],\\\"failed\\\":null} | শুরু ক, শেষ ক, শুরু খ, শেষ খ\"");
});
test("[l18/mc3-steps] ফল: খালি তালিকা", () => {
  assert.strictEqual(evalIn(F("steps.js"), "(() => { const log = []; return JSON.stringify(runSteps([], log)) + \" | \" + log.length; })()").value, "{\"done\":[],\"failed\":null} | 0", "`(() => { const log = []; return JSON.stringify(runSteps([], log)) + \" | \" + log.length; })()` → আশা ছিল \"{\\\"done\\\":[],\\\"failed\\\":null} | 0\"");
});
