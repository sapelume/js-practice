const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/independent] ফল: electricBill(50, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(50, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 250", "`(() => { try { const v = electricBill(50, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 250\"");
});
test("[l18/independent] ফল: electricBill(75, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(75, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 375", "`(() => { try { const v = electricBill(75, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 375\"");
});
test("[l18/independent] ফল: electricBill(150, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(150, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 900", "`(() => { try { const v = electricBill(150, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 900\"");
});
test("[l18/independent] ফল: electricBill(260, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(260, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 1850", "`(() => { try { const v = electricBill(260, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 1850\"");
});
test("[l18/independent] ফল: electricBill(0, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(0, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 0", "`(() => { try { const v = electricBill(0, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 0\"");
});
test("[l18/independent] ফল: electricBill(100, \"দোকান\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(100, \"দোকান\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: 1200", "`(() => { try { const v = electricBill(100, \"দোকান\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: 1200\"");
});
test("[l18/independent] ফল: electricBill(-3, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(-3, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম -3", "`(() => { try { const v = electricBill(-3, \"বাসা\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম -3\"");
});
test("[l18/independent] ফল: electricBill(12.5, \"দোকান\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(12.5, \"দোকান\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম 12.5", "`(() => { try { const v = electricBill(12.5, \"দোকান\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: unit হতে হবে 0 বা তার বেশি পূর্ণ সংখ্যা, পেলাম 12.5\"");
});
test("[l18/independent] ফল: electricBill(10, \"অফিস\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { const v = electricBill(10, \"অফিস\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: ধরন হতে হবে বাসা বা দোকান, পেলাম অফিস", "`(() => { try { const v = electricBill(10, \"অফিস\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: ধরন হতে হবে বাসা বা দোকান, পেলাম অফিস\"");
});
test("[l18/independent] ফল: billMessage(150, \"বাসা\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "billMessage(150, \"বাসা\")").value, "বিল: 900 টাকা", "`billMessage(150, \"বাসা\")` → আশা ছিল \"বিল: 900 টাকা\"");
});
test("[l18/independent] ফল: billMessage(10, \"অফিস\")", () => {
  assert.strictEqual(evalIn(F("bill.js"), "billMessage(10, \"অফিস\")").value, "ভুল: ধরন হতে হবে বাসা বা দোকান, পেলাম অফিস", "`billMessage(10, \"অফিস\")` → আশা ছিল \"ভুল: ধরন হতে হবে বাসা বা দোকান, পেলাম অফিস\"");
});
test("[l18/independent] ফল: ValidationError নয় এমন error চুপ করানো যাবে না", () => {
  assert.strictEqual(evalIn(F("bill.js"), "(() => { try { billMessage(10, { toString() { throw new TypeError(\"ভেতরের ভুল\"); } }); return \"চুপ করানো হয়েছে\"; } catch (e) { return e.name + \": \" + e.message; } })()").value, "TypeError: ভেতরের ভুল", "`(() => { try { billMessage(10, { toString() { throw new TypeError(\"ভেতরের ভুল\"); } }); return \"চুপ করানো হয়েছে\"; } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"TypeError: ভেতরের ভুল\"");
});
test("[l18/independent] code-এর নিয়ম: billMessage-এ শুধু ValidationError ধরো (", () => {
  assert.match(source(F("bill.js")), /instanceof\s+ValidationError/, "billMessage-এ শুধু ValidationError ধরো (instanceof)।");
});
