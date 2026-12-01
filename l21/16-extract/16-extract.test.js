const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, testsAgainst } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l21/16-extract] ফল: handle([\"done\", \"2\"])", () => {
  expectCall(F("handle.js"), "handle", [["done", "2"]], "শেষ: রান্না");
});
test("[l21/16-extract] ফল: handle([\"done\", \"abc\"])", () => {
  expectCall(F("handle.js"), "handle", [["done", "abc"]], "ভুল: id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা");
});
test("[l21/16-extract] ফল: handle([\"done\", \"9\"])", () => {
  expectCall(F("handle.js"), "handle", [["done", "9"]], "ভুল: 9 নম্বর task নেই");
});
test("[l21/16-extract] ফল: handle([\"delete\", \"1\"])", () => {
  expectCall(F("handle.js"), "handle", [["delete", "1"]], "মুছলাম: বাজার");
});
test("[l21/16-extract] ফল: handle([\"delete\", \"0\"])", () => {
  expectCall(F("handle.js"), "handle", [["delete", "0"]], "ভুল: id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা");
});
test("[l21/16-extract] ফল: handle([\"add\", \"বাজার\", \"করা\"])", () => {
  expectCall(F("handle.js"), "handle", [["add", "বাজার", "করা"]], "যোগ হলো: বাজার করা");
});
test("[l21/16-extract] ফল: handle([\"add\", \"ক\"])", () => {
  expectCall(F("handle.js"), "handle", [["add", "ক"]], "ভুল: title অন্তত 3 অক্ষর");
});
test("[l21/16-extract] ফল: handle([\"list\"])", () => {
  expectCall(F("handle.js"), "handle", [["list"]], "চেনা command: add, done, delete");
});
test("[l21/16-extract] ফল: parseId(\"3\")", () => {
  assert.strictEqual(evalIn(F("handle.js"), "parseId(\"3\")").value, 3, "`parseId(\"3\")` → আশা ছিল 3");
});
test("[l21/16-extract] ফল: parseId(\"x\")-এর message", () => {
  assert.strictEqual(evalIn(F("handle.js"), "(() => { try { parseId(\"x\"); return \"error হয়নি\"; } catch (e) { return e.message; } })()").value, "id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা", "`(() => { try { parseId(\"x\"); return \"error হয়নি\"; } catch (e) { return e.message; } })()` → আশা ছিল \"id হতে হবে 1 বা তার বেশি পূর্ণ সংখ্যা\"");
});
test("[l21/16-extract] ফল: validateTitle([\"  চা \", \"খাওয়া\"])", () => {
  assert.strictEqual(evalIn(F("handle.js"), "validateTitle([\"  চা \", \"খাওয়া\"])").value, "চা  খাওয়া", "`validateTitle([\"  চা \", \"খাওয়া\"])` → আশা ছিল \"চা  খাওয়া\"");
});
test("[l21/16-extract] ফল: validateTitle([\"ক\"])-এর message", () => {
  assert.strictEqual(evalIn(F("handle.js"), "(() => { try { validateTitle([\"ক\"]); return \"error হয়নি\"; } catch (e) { return e.message; } })()").value, "title অন্তত 3 অক্ষর", "`(() => { try { validateTitle([\"ক\"]); return \"error হয়নি\"; } catch (e) { return e.message; } })()` → আশা ছিল \"title অন্তত 3 অক্ষর\"");
});
test("[l21/16-extract] code-এর নিয়ম: id-যাচাইয়ের লেখা একবারই", () => {
  assert.ok((source(F("handle.js")).match(/id হতে হবে/g) || []).length <= 1, "id-যাচাইয়ের message একবারই (parseId-এ)।");
});
