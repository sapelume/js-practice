const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, fresh, tempDir } = require("../../tools/check.js");
const fs = require("node:fs");
const realFetch = globalThis.fetch;
const F = (n) => path.join(__dirname, n);

test("[l19/mc3-todo] ফল: `await todoLine(1)`", async () => {
  const m = fresh(F("todo.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/todos/1": { id: 1, title: "delectus aut autem", completed: false }, "https://jsonplaceholder.typicode.com/todos/4": { id: 4, title: "et porro tempora", completed: true } }); return m.todoLine(1) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "#1 [ ] delectus aut autem", "`await todoLine(1)` → আশা ছিল \"#1 [ ] delectus aut autem\"");
});
test("[l19/mc3-todo] ফল: `await todoLine(4)`", async () => {
  const m = fresh(F("todo.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/todos/1": { id: 1, title: "delectus aut autem", completed: false }, "https://jsonplaceholder.typicode.com/todos/4": { id: 4, title: "et porro tempora", completed: true } }); return m.todoLine(4) })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "#4 [✓] et porro tempora", "`await todoLine(4)` → আশা ছিল \"#4 [✓] et porro tempora\"");
});
test("[l19/mc3-todo] ফল: `await todoLine(300)`", async () => {
  const m = fresh(F("todo.js"));
  let v;
  try {
    v = await (async () => { globalThis.fetch = fakeFetch({ "https://jsonplaceholder.typicode.com/todos/1": { id: 1, title: "delectus aut autem", completed: false }, "https://jsonplaceholder.typicode.com/todos/4": { id: 4, title: "et porro tempora", completed: true } }); try { return await m.todoLine(300); } catch (e) { return e.name + ": " + e.message; } })();
  } catch (e) {
    assert.fail(`চালাতে গিয়ে সমস্যা: ${e.name}: ${e.message}\n(function বানিয়ে module.exports-এ দিয়েছ? async কাজে await দিয়েছ?)`);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), "Error: todo 300 পাওয়া যায়নি", "`await todoLine(300)` → আশা ছিল \"Error: todo 300 পাওয়া যায়নি\"");
});
