const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/06-fix-throw] ফল: setPriority({}, \"urgent\")", () => {
  assert.strictEqual(evalIn(F("rules.js"), "(() => { try { const v = setPriority({}, \"urgent\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: priority হতে হবে low, medium বা high, পেলাম urgent", "`(() => { try { const v = setPriority({}, \"urgent\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: priority হতে হবে low, medium বা high, পেলাম urgent\"");
});
test("[l18/06-fix-throw] ফল: setPriority({}, \"high\")", () => {
  assert.strictEqual(evalIn(F("rules.js"), "(() => { try { const v = setPriority({}, \"high\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: {\"priority\":\"high\"}", "`(() => { try { const v = setPriority({}, \"high\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: {\\\"priority\\\":\\\"high\\\"}\"");
});
test("[l18/06-fix-throw] ফল: setTitle({}, \"   \")", () => {
  assert.strictEqual(evalIn(F("rules.js"), "(() => { try { const v = setTitle({}, \"   \"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: task-এর নাম খালি রাখা যাবে না", "`(() => { try { const v = setTitle({}, \"   \"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: task-এর নাম খালি রাখা যাবে না\"");
});
test("[l18/06-fix-throw] ফল: setTitle({}, \"রান্না\")", () => {
  assert.strictEqual(evalIn(F("rules.js"), "(() => { try { const v = setTitle({}, \"রান্না\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: {\"title\":\"রান্না\"}", "`(() => { try { const v = setTitle({}, \"রান্না\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: {\\\"title\\\":\\\"রান্না\\\"}\"");
});
test("[l18/06-fix-throw] ফল: ছোঁড়া জিনিসটা আসল Error?", () => {
  assert.strictEqual(evalIn(F("rules.js"), "(() => { try { setTitle({}, \"\"); } catch (e) { return e instanceof Error; } return \"error হয়নি\"; })()").value, true, "`(() => { try { setTitle({}, \"\"); } catch (e) { return e instanceof Error; } return \"error হয়নি\"; })()` → আশা ছিল true");
});
