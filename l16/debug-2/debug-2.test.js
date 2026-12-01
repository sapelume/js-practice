const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l16/debug-2] ফল: cheapest(a), যেখানে a = [{\"name\": \"বিরিয়ানি\", \"price\": 220}, {\"name\":", () => {
  assert.strictEqual(evalIn(F("cheapest.js"), "(() => { const a = [{\"name\": \"বিরিয়ানি\", \"price\": 220}, {\"name\": \"ভর্তা প্লেট\", \"price\": 1000}, {\"name\": \"খিচুড়ি\", \"price\": 90}]; const r = cheapest(a); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"খিচুড়ি\",[{\"name\":\"বিরিয়ানি\",\"price\":220},{\"name\":\"ভর্তা প্লেট\",\"price\":1000},{\"name\":\"খিচুড়ি\",\"price\":90}]]", "`(() => { const a = [{\"name\": \"বিরিয়ানি\", \"price\": 220}, {\"name\": \"ভর্তা প্লেট\", \"price\": 1000}, {\"name\": \"খিচুড়ি\", \"price\": 90}]; const r = cheapest(a); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"খিচুড়ি\\\",[{\\\"name\\\":\\\"বিরিয়ানি\\\",\\\"price\\\":220},{\\\"name\\\":\\\"ভর্তা প্লেট\\\",\\\"price\\\":1000},{\\\"name\\\":\\\"খিচুড়ি\\\",\\\"price\\\":90}]]\"");
});
