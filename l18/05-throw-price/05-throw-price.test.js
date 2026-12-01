const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/05-throw-price] ফল: setPrice({ name: \"ডিম\" }, 12)", () => {
  assert.strictEqual(evalIn(F("price.js"), "(() => { try { const v = setPrice({ name: \"ডিম\" }, 12); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: {\"name\":\"ডিম\",\"price\":12}", "`(() => { try { const v = setPrice({ name: \"ডিম\" }, 12); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: {\\\"name\\\":\\\"ডিম\\\",\\\"price\\\":12}\"");
});
test("[l18/05-throw-price] ফল: setPrice({ name: \"ডিম\" }, -5)", () => {
  assert.strictEqual(evalIn(F("price.js"), "(() => { try { const v = setPrice({ name: \"ডিম\" }, -5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম -5", "`(() => { try { const v = setPrice({ name: \"ডিম\" }, -5); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম -5\"");
});
test("[l18/05-throw-price] ফল: setPrice({ name: \"ডিম\" }, 0)", () => {
  assert.strictEqual(evalIn(F("price.js"), "(() => { try { const v = setPrice({ name: \"ডিম\" }, 0); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম 0", "`(() => { try { const v = setPrice({ name: \"ডিম\" }, 0); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম 0\"");
});
test("[l18/05-throw-price] ফল: setPrice({ name: \"ডিম\" }, \"100\")", () => {
  assert.strictEqual(evalIn(F("price.js"), "(() => { try { const v = setPrice({ name: \"ডিম\" }, \"100\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম 100", "`(() => { try { const v = setPrice({ name: \"ডিম\" }, \"100\"); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম 100\"");
});
test("[l18/05-throw-price] ফল: setPrice({ name: \"ডিম\" }, NaN)", () => {
  assert.strictEqual(evalIn(F("price.js"), "(() => { try { const v = setPrice({ name: \"ডিম\" }, NaN); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম NaN", "`(() => { try { const v = setPrice({ name: \"ডিম\" }, NaN); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"Error: দাম হতে হবে ধনাত্মক সংখ্যা, পেলাম NaN\"");
});
test("[l18/05-throw-price] code-এর নিয়ম: throw new Error দিয়ে।", () => {
  assert.match(source(F("price.js")), /throw\s+new\s+Error/, "throw new Error দিয়ে।");
});
