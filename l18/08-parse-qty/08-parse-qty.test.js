const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/08-parse-qty] ফল: parseQty(\"12\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"12\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 12", "`(() => { try { const v = parseQty(\"12\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 12\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"  3 \")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"  3 \"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 3", "`(() => { try { const v = parseQty(\"  3 \"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 3\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: পরিমাণ লেখা হয়নি", "`(() => { try { const v = parseQty(\"\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: পরিমাণ লেখা হয়নি\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"   \")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"   \"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: পরিমাণ লেখা হয়নি", "`(() => { try { const v = parseQty(\"   \"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: পরিমাণ লেখা হয়নি\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"বারো\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"বারো\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: \"বারো\" সংখ্যা নয়", "`(() => { try { const v = parseQty(\"বারো\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: \\\"বারো\\\" সংখ্যা নয়\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"12kg\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"12kg\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: \"12kg\" সংখ্যা নয়", "`(() => { try { const v = parseQty(\"12kg\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: \\\"12kg\\\" সংখ্যা নয়\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"2.5\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"2.5\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম 2.5", "`(() => { try { const v = parseQty(\"2.5\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: পরিমাণ পূর্ণ সংখ্যা হতে হবে, পেলাম 2.5\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"0\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"0\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: পরিমাণ 0-এর বেশি হতে হবে, পেলাম 0", "`(() => { try { const v = parseQty(\"0\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: পরিমাণ 0-এর বেশি হতে হবে, পেলাম 0\"");
});
test("[l18/08-parse-qty] ফল: parseQty(\"-4\")", () => {
  assert.strictEqual(evalIn(F("qty.js"), "(() => { try { const v = parseQty(\"-4\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: পরিমাণ 0-এর বেশি হতে হবে, পেলাম -4", "`(() => { try { const v = parseQty(\"-4\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: পরিমাণ 0-এর বেশি হতে হবে, পেলাম -4\"");
});
