const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/25-add-stock] ফল: addStock({ চাল: 20 }, \"চাল\", 5)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { try { const v = addStock({ চাল: 20 }, \"চাল\", 5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 25", "`(() => { try { const v = addStock({ চাল: 20 }, \"চাল\", 5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 25\"");
});
test("[l18/25-add-stock] ফল: addStock({ চাল: 20 }, \"\", 5)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { try { const v = addStock({ চাল: 20 }, \"\", 5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: পণ্যের নাম লেখা হয়নি", "`(() => { try { const v = addStock({ চাল: 20 }, \"\", 5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: পণ্যের নাম লেখা হয়নি\"");
});
test("[l18/25-add-stock] ফল: addStock({ চাল: 20 }, \"তেল\", 5)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { try { const v = addStock({ চাল: 20 }, \"তেল\", 5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: তেল মজুদের তালিকায় নেই", "`(() => { try { const v = addStock({ চাল: 20 }, \"তেল\", 5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: তেল মজুদের তালিকায় নেই\"");
});
test("[l18/25-add-stock] ফল: addStock({ চাল: 20 }, \"চাল\", 2.5)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { try { const v = addStock({ চাল: 20 }, \"চাল\", 2.5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 2.5", "`(() => { try { const v = addStock({ চাল: 20 }, \"চাল\", 2.5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম 2.5\"");
});
test("[l18/25-add-stock] ফল: addStock({ চাল: 20 }, \"চাল\", -1)", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { try { const v = addStock({ চাল: 20 }, \"চাল\", -1); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম -1", "`(() => { try { const v = addStock({ চাল: 20 }, \"চাল\", -1); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: পরিমাণ হতে হবে 0-এর বেশি পূর্ণ সংখ্যা, পেলাম -1\"");
});
test("[l18/25-add-stock] ফল: ভুল qty (\"5\", লেখা): stock বদলায়নি, আর কোন error", () => {
  assert.strictEqual(evalIn(F("stock.js"), "(() => { const s = { চাল: 20 }; let name = \"error হয়নি\"; try { addStock(s, \"চাল\", \"5\"); } catch (e) { name = e.name; } return JSON.stringify(s) + \" \" + name; })()").value, "{\"চাল\":20} ValidationError", "`(() => { const s = { চাল: 20 }; let name = \"error হয়নি\"; try { addStock(s, \"চাল\", \"5\"); } catch (e) { name = e.name; } return JSON.stringify(s) + \" \" + name; })()` → আশা ছিল \"{\\\"চাল\\\":20} ValidationError\"");
});
