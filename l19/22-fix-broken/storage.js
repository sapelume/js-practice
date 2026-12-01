/* ── Sapelume · l19/22-fix-broken ────────────────────────
   কাজ: ভাঙা খাতা চুপচাপ মুছে যায়
   কী করবে: দুটো ভুল। 1. save-এর পরে file-এ লেখা থাকে [object Object],…। 2.
   load যেকোনো error-এ [] দেয়, তাই ভাঙা JSON-এ পরের save সব task মুছে ফেলে।
   কীভাবে: এই file-এর code-এ ভুল আছে। আগে চালিয়ে দেখো, error বা ভুল output
   মন দিয়ে পড়ো, তারপর ঠিক করো। পুরো file নতুন করে লিখবে না।
   সূত্র (আটকালে পড়ো):
     - writeFile কী লিখতে পারে: object না লেখা?
     - পড়ার ভুল (ENOENT) আর parse-এর ভুল আলাদা try-এ ধরো।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
const { readFile, writeFile } = require("node:fs/promises");
const path = require("node:path");

async function saveTasks(file, tasks) {
  await writeFile(file, String(tasks));
}

async function loadTasks(file) {
  try {
    const text = await readFile(file, "utf8");
    return JSON.parse(text);
  } catch (error) {
    return [];
  }
}

module.exports = { saveTasks, loadTasks };
