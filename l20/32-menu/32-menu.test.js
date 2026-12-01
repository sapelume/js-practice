const test = require("node:test");
const assert = require("node:assert");
const path = require("node:path");
const { run, runArgs, runsClean, expectLines, expectError, source, answers, expectCall, evalIn, expectLogs, fakeFetch, reply, openPage } = require("../../tools/check.js");
const F = (n) => path.join(__dirname, n);

test("[l20/32-menu] page: খোলার পরে [aria-expanded, hidden, focus]", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { return ([p.$("#menu-toggle").getAttribute("aria-expanded"), p.$("#menu").hidden, p.document.activeElement.id || p.document.activeElement.textContent || null]); })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["false", true, "\n  \n    ☰ Menu\n    \n      আমার কথা\n      Project\n      যোগাযোগ\n    \n  \n  \n\n\n"], "খোলার পরে [aria-expanded, hidden, focus] → আশা ছিল [\"false\", true, \"\\n  \\n    ☰ Menu\\n    \\n      আমার কথা\\n      Project\\n      যোগাযোগ\\n    \\n  \\n  \\n\\n\\n\"]");
});
test("[l20/32-menu] page: click করলে", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#menu-toggle"); return [p.$("#menu-toggle").getAttribute("aria-expanded"), p.$("#menu").hidden, p.document.activeElement.id || p.document.activeElement.textContent || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["true", false, "আমার কথা"], "click করলে → আশা ছিল [\"true\", false, \"আমার কথা\"]");
});
test("[l20/32-menu] page: খুলে Escape", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#menu-toggle"); p.document.dispatchEvent(new p.window.KeyboardEvent("keydown", { key: "Escape" })); return [p.$("#menu-toggle").getAttribute("aria-expanded"), p.$("#menu").hidden, p.document.activeElement.id || p.document.activeElement.textContent || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["false", true, "menu-toggle"], "খুলে Escape → আশা ছিল [\"false\", true, \"menu-toggle\"]");
});
test("[l20/32-menu] page: দুবার click", async () => {
  const p = await openPage(__dirname, {});
  let v;
  try {
    v = await (async () => { p.click("#menu-toggle"); p.click("#menu-toggle"); return [p.$("#menu-toggle").getAttribute("aria-expanded"), p.$("#menu").hidden, p.document.activeElement.id || p.document.activeElement.textContent || null] })();
  } catch (e) {
    assert.fail(`page-এ পরীক্ষা চালাতে সমস্যা: ${e.name}: ${e.message}`);
  }
  assert.deepStrictEqual(JSON.parse(JSON.stringify(v === undefined ? null : v)), ["false", true, "আমার কথা"], "দুবার click → আশা ছিল [\"false\", true, \"আমার কথা\"]");
});
