const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/16-retry] ফল: তৃতীয়বারে সফল: [ফল, কতবার ডাকা]", async () => {
  const m = fresh(F("retry.js"));
  let v;
  try {
    v = await (async () => { let n = 0; const v = await m.retry(async () => { n++; if (n < 3) throw new Error("নেট নেই"); return "পেলাম"; }, 5); return [v, n] })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["পেলাম", 3], "তৃতীয়বারে সফল: [ফল, কতবার ডাকা] → আশা ছিল [\"পেলাম\", 3]");
});
test("[l19/16-retry] ফল: তিনবারই ব্যর্থ: [message, কতবার]", async () => {
  const m = fresh(F("retry.js"));
  let v;
  try {
    v = await (async () => { let n = 0; try { await m.retry(async () => { n++; throw new Error(`চেষ্টা ${n} ব্যর্থ`); }, 3); } catch (e) { return [e.message, n]; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["3 বার চেষ্টা করেও হলো না: চেষ্টা 3 ব্যর্থ", 3], "তিনবারই ব্যর্থ: [message, কতবার] → আশা ছিল [\"3 বার চেষ্টা করেও হলো না: চেষ্টা 3 ব্যর্থ\", 3]");
});
test("[l19/16-retry] ফল: প্রথমবারেই সফল", async () => {
  const m = fresh(F("retry.js"));
  let v;
  try {
    v = await (async () => { let n = 0; const v = await m.retry(async () => { n++; return 42; }, 4); return [v, n] })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), [42, 1], "প্রথমবারেই সফল → আশা ছিল [42, 1]");
});
