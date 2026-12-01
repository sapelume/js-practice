/* ── Sapelume · l19/21-storage ───────────────────────────
   কাজ: খাতায় লেখা, খাতা থেকে পড়া
   কী করবে: saveTasks(file, tasks): JSON.stringify(tasks, null, 2) লিখে রাখো।
   ধাপ:
     1. const { readFile, writeFile } = require("node:fs/promises");
     2. await writeFile(file, …)
     3. await readFile(file, "utf8"), তারপর JSON.parse।
     4. catch-এ error.code === "ENOENT"।
     5. module.exports = { … } দিয়ে function বাইরে দাও (test সেটা require
     করে)।
     6. npm run test:l19।
   কোথায় লিখবে: নিচে ✏️ চিহ্ন দেওয়া জায়গা থেকে।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l19
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
// ✏️ এখান থেকে তোমার code লেখো
// saveTasks(file, tasks), loadTasks(file)

module.exports = {};
