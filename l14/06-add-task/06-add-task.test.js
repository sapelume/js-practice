const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l14/06-add-task] ফল: addTask(a, \"  রান্না  \"), যেখানে a = [\"বাজার\"]", () => {
  assert.strictEqual(evalIn(F("addtask.js"), "(() => { const a = [\"বাজার\"]; const r = addTask(a, \"  রান্না  \"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[null,[\"বাজার\",\"রান্না\"]]", "`(() => { const a = [\"বাজার\"]; const r = addTask(a, \"  রান্না  \"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[null,[\\\"বাজার\\\",\\\"রান্না\\\"]]\"");
});
test("[l14/06-add-task] ফল: addTask(a, \" অ\"), যেখানে a = [\"বাজার\"]", () => {
  assert.strictEqual(evalIn(F("addtask.js"), "(() => { const a = [\"বাজার\"]; const r = addTask(a, \" অ\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"title অন্তত 3 অক্ষরের হতে হবে\",[\"বাজার\"]]", "`(() => { const a = [\"বাজার\"]; const r = addTask(a, \" অ\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"title অন্তত 3 অক্ষরের হতে হবে\\\",[\\\"বাজার\\\"]]\"");
});
test("[l14/06-add-task] ফল: addTask(a, \"নতুন কাজ\"), যেখানে a = [\"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\",", () => {
  assert.strictEqual(evalIn(F("addtask.js"), "(() => { const a = [\"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\"]; const r = addTask(a, \"নতুন কাজ\"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"আজ আর কাজ যোগ করা যাবে না\",[\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\",\"t\"]]", "`(() => { const a = [\"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\", \"t\"]; const r = addTask(a, \"নতুন কাজ\"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"আজ আর কাজ যোগ করা যাবে না\\\",[\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\",\\\"t\\\"]]\"");
});
test("[l14/06-add-task] ফল: addTask(a, \"   \"), যেখানে a = []", () => {
  assert.strictEqual(evalIn(F("addtask.js"), "(() => { const a = []; const r = addTask(a, \"   \"); return JSON.stringify([r === undefined ? null : r, a]); })()").value, "[\"title খালি রাখা যাবে না\",[]]", "`(() => { const a = []; const r = addTask(a, \"   \"); return JSON.stringify([r === undefined ? null : r, a]); })()` → আশা ছিল \"[\\\"title খালি রাখা যাবে না\\\",[]]\"");
});
