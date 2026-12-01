const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/12-first-working] ফল: firstWorking([() => 5])", () => {
  assert.strictEqual(evalIn(F("fallback.js"), "(() => { try { const v = firstWorking([() => 5]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 5", "`(() => { try { const v = firstWorking([() => 5]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 5\"");
});
test("[l18/12-first-working] ফল: firstWorking([() => { throw new Error(\"নেট নেই\"); }, () => \"cache থেকে", () => {
  assert.strictEqual(evalIn(F("fallback.js"), "(() => { try { const v = firstWorking([() => { throw new Error(\"নেট নেই\"); }, () => \"cache থেকে\"]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: \"cache থেকে\"", "`(() => { try { const v = firstWorking([() => { throw new Error(\"নেট নেই\"); }, () => \"cache থেকে\"]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: \\\"cache থেকে\\\"\"");
});
test("[l18/12-first-working] ফল: firstWorking([() => { throw new Error(\"ক\"); }, () => { throw new Error", () => {
  assert.strictEqual(evalIn(F("fallback.js"), "(() => { try { const v = firstWorking([() => { throw new Error(\"ক\"); }, () => { throw new Error(\"খ\"); }]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: সব চেষ্টা ব্যর্থ: ক, খ", "`(() => { try { const v = firstWorking([() => { throw new Error(\"ক\"); }, () => { throw new Error(\"খ\"); }]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: সব চেষ্টা ব্যর্থ: ক, খ\"");
});
test("[l18/12-first-working] ফল: firstWorking([])", () => {
  assert.strictEqual(evalIn(F("fallback.js"), "(() => { try { const v = firstWorking([]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: চেষ্টা করার কিছু নেই", "`(() => { try { const v = firstWorking([]); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: চেষ্টা করার কিছু নেই\"");
});
test("[l18/12-first-working] ফল: প্রথমটা সফল হলে দ্বিতীয়টা ডাকা হয়?", () => {
  assert.strictEqual(evalIn(F("fallback.js"), "(() => { let n = 0; firstWorking([() => { n++; return 1; }, () => { n++; return 2; }]); return n; })()").value, 1, "`(() => { let n = 0; firstWorking([() => { n++; return 1; }, () => { n++; return 2; }]); return n; })()` → আশা ছিল 1");
});
