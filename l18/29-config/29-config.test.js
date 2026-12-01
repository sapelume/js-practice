const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/29-config] ফল: checkConfig({ PORT: \"3000\", DB_URL: \"postgres://localhost/tasks\" })", () => {
  assert.strictEqual(evalIn(F("config.js"), "(() => { try { const v = checkConfig({ PORT: \"3000\", DB_URL: \"postgres://localhost/tasks\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: {\"port\":3000,\"dbUrl\":\"postgres://localhost/tasks\",\"mode\":\"dev\"}", "`(() => { try { const v = checkConfig({ PORT: \"3000\", DB_URL: \"postgres://localhost/tasks\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: {\\\"port\\\":3000,\\\"dbUrl\\\":\\\"postgres://localhost/tasks\\\",\\\"mode\\\":\\\"dev\\\"}\"");
});
test("[l18/29-config] ফল: checkConfig({ PORT: \"8080\", DB_URL: \"x\", MODE: \"prod\" })", () => {
  assert.strictEqual(evalIn(F("config.js"), "(() => { try { const v = checkConfig({ PORT: \"8080\", DB_URL: \"x\", MODE: \"prod\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "error হয়নি: {\"port\":8080,\"dbUrl\":\"x\",\"mode\":\"prod\"}", "`(() => { try { const v = checkConfig({ PORT: \"8080\", DB_URL: \"x\", MODE: \"prod\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"error হয়নি: {\\\"port\\\":8080,\\\"dbUrl\\\":\\\"x\\\",\\\"mode\\\":\\\"prod\\\"}\"");
});
test("[l18/29-config] ফল: checkConfig({ PORT: \"abc\", DB_URL: \"x\" })", () => {
  assert.strictEqual(evalIn(F("config.js"), "(() => { try { const v = checkConfig({ PORT: \"abc\", DB_URL: \"x\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: config-এ 1টা সমস্যা: PORT হতে হবে 1 থেকে 65535", "`(() => { try { const v = checkConfig({ PORT: \"abc\", DB_URL: \"x\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: config-এ 1টা সমস্যা: PORT হতে হবে 1 থেকে 65535\"");
});
test("[l18/29-config] ফল: checkConfig({ PORT: \"70000\", DB_URL: \"\", MODE: \"test\" })", () => {
  assert.strictEqual(evalIn(F("config.js"), "(() => { try { const v = checkConfig({ PORT: \"70000\", DB_URL: \"\", MODE: \"test\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: config-এ 3টা সমস্যা: PORT হতে হবে 1 থেকে 65535; DB_URL নেই; MODE হতে হবে dev বা prod", "`(() => { try { const v = checkConfig({ PORT: \"70000\", DB_URL: \"\", MODE: \"test\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: config-এ 3টা সমস্যা: PORT হতে হবে 1 থেকে 65535; DB_URL নেই; MODE হতে হবে dev বা prod\"");
});
test("[l18/29-config] ফল: checkConfig({})", () => {
  assert.strictEqual(evalIn(F("config.js"), "(() => { try { const v = checkConfig({}); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()").value, "ValidationError: config-এ 2টা সমস্যা: PORT হতে হবে 1 থেকে 65535; DB_URL নেই", "`(() => { try { const v = checkConfig({}); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return e.name + \": \" + e.message; } })()` → আশা ছিল \"ValidationError: config-এ 2টা সমস্যা: PORT হতে হবে 1 থেকে 65535; DB_URL নেই\"");
});
test("[l18/29-config] ফল: problems ঘর", () => {
  assert.strictEqual(evalIn(F("config.js"), "JSON.stringify((() => { try { checkConfig({ PORT: \"0\" }); } catch (e) { return e.problems; } })())").value, "[\"PORT হতে হবে 1 থেকে 65535\",\"DB_URL নেই\"]", "`JSON.stringify((() => { try { checkConfig({ PORT: \"0\" }); } catch (e) { return e.problems; } })())` → আশা ছিল \"[\\\"PORT হতে হবে 1 থেকে 65535\\\",\\\"DB_URL নেই\\\"]\"");
});
