const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l17/independent] ফল: চারটা জিনিস: value(), lowStock(), lowStock(25), expiringBefore(\"2026-1", () => {
  assert.strictEqual(evalIn(F("inventory.js"), "(() => { const inv = new Inventory().add(new Item(\"চাল\", 80, 20)).add(new Perishable(\"দুধ\", 90, 3, \"2026-12-03\")).add(new Item(\"লবণ\", 40, 2)).add(new Perishable(\"ডিম\", 12, 30, \"2026-12-15\")); return [inv.value(), inv.lowStock().join(\"|\"), inv.lowStock(25).join(\"|\"), inv.expiringBefore(\"2026-12-10\").join(\"|\")].join(\" ; \"); })()").value, "2310 ; দুধ|লবণ ; চাল|দুধ|লবণ ; দুধ", "`(() => { const inv = new Inventory().add(new Item(\"চাল\", 80, 20)).add(new Perishable(\"দুধ\", 90, 3, \"2026-12-03\")).add(new Item(\"লবণ\", 40, 2)).add(new Perishable(\"ডিম\", 12, 30, \"2026-12-15\")); return [inv.value(), inv.lowStock().join(\"|\"), inv.lowStock(25).join(\"|\"), inv.expiringBefore(\"2026-12-10\").join(\"|\")].join(\" ; \"); })()` → আশা ছিল \"2310 ; দুধ|লবণ ; চাল|দুধ|লবণ ; দুধ\"");
});
test("[l17/independent] ফল: খালি মজুদের value()", () => {
  assert.strictEqual(evalIn(F("inventory.js"), "new Inventory().value()").value, 0, "`new Inventory().value()` → আশা ছিল 0");
});
test("[l17/independent] ফল: new Perishable(\"দই\", 60, 1, \"2026-12-02\") instanceof Item", () => {
  assert.strictEqual(evalIn(F("inventory.js"), "new Perishable(\"দই\", 60, 1, \"2026-12-02\") instanceof Item").value, true, "`new Perishable(\"দই\", 60, 1, \"2026-12-02\") instanceof Item` → আশা ছিল true");
});
test("[l17/independent] ফল: private", () => {
  assert.strictEqual(evalIn(F("inventory.js"), "Object.keys(new Inventory()).length").value, 0, "`Object.keys(new Inventory()).length` → আশা ছিল 0");
});
