const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l18/13-validation-error] ফল: validateTask({ title: \"  বাজার করা \", priority: \"high\" }): name | fiel", () => {
  assert.strictEqual(evalIn(F("validate.js"), "(() => { try { const v = validateTask({ title: \"  বাজার করা \", priority: \"high\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()").value, "error হয়নি: {\"title\":\"বাজার করা\",\"priority\":\"high\"}", "`(() => { try { const v = validateTask({ title: \"  বাজার করা \", priority: \"high\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()` → আশা ছিল \"error হয়নি: {\\\"title\\\":\\\"বাজার করা\\\",\\\"priority\\\":\\\"high\\\"}\"");
});
test("[l18/13-validation-error] ফল: validateTask({ title: \"   \", priority: \"high\" }): name | field | messa", () => {
  assert.strictEqual(evalIn(F("validate.js"), "(() => { try { const v = validateTask({ title: \"   \", priority: \"high\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()").value, "ValidationError | title | task-এর নাম খালি রাখা যাবে না | true | true", "`(() => { try { const v = validateTask({ title: \"   \", priority: \"high\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()` → আশা ছিল \"ValidationError | title | task-এর নাম খালি রাখা যাবে না | true | true\"");
});
test("[l18/13-validation-error] ফল: validateTask({ priority: \"low\" }): name | field | message | instanceof", () => {
  assert.strictEqual(evalIn(F("validate.js"), "(() => { try { const v = validateTask({ priority: \"low\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()").value, "ValidationError | title | task-এর নাম খালি রাখা যাবে না | true | true", "`(() => { try { const v = validateTask({ priority: \"low\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()` → আশা ছিল \"ValidationError | title | task-এর নাম খালি রাখা যাবে না | true | true\"");
});
test("[l18/13-validation-error] ফল: validateTask({ title: \"রান্না\", priority: \"urgent\" }): name | field | ", () => {
  assert.strictEqual(evalIn(F("validate.js"), "(() => { try { const v = validateTask({ title: \"রান্না\", priority: \"urgent\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()").value, "ValidationError | priority | priority হতে হবে low, medium বা high, পেলাম urgent | true | true", "`(() => { try { const v = validateTask({ title: \"রান্না\", priority: \"urgent\" }); return \"error হয়নি: \" + JSON.stringify(v); } catch (e) { return [e.name, e.field, e.message, e instanceof ValidationError, e instanceof Error].join(\" | \"); } })()` → আশা ছিল \"ValidationError | priority | priority হতে হবে low, medium বা high, পেলাম urgent | true | true\"");
});
test("[l18/13-validation-error] ফল: stack-এর প্রথম লাইনে নিজের নাম", () => {
  assert.strictEqual(evalIn(F("validate.js"), "new ValidationError(\"x\", \"y\").stack.startsWith(\"ValidationError: y\")").value, true, "`new ValidationError(\"x\", \"y\").stack.startsWith(\"ValidationError: y\")` → আশা ছিল true");
});
test("[l18/13-validation-error] code-এর নিয়ম: ValidationError, Error থেকে extends।", () => {
  assert.match(source(F("validate.js")), /extends\s+Error/, "ValidationError, Error থেকে extends।");
});
